import type { NextPage } from 'next'
import { Fragment, useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Section from '../components/Section';
import WordOfTheDay from '../components/WordOfTheDay';
import { links, email } from '../components/Contacts';
import Image from 'next/image';

const projects = [
  {
    name: 'hanziglance',
    href: 'https://apps.apple.com/us/app/hanzi-glance/id6787355453',
    icon: '/hanziglance-icon.png',
    description: 'ios app that puts chinese on your lock screen, and my own personal chinese study app. hsk-level widgets, graded stories, a 120,000-word offline dictionary, and flashcards.',
    extra: <WordOfTheDay />,
  },
];

// Cycled after the timezone fact. Keep them true and lowercase (caps only on purpose). Any length works:
// the space under the greeting is sized to the longest one
const funFactPrefix = 'fun fact: ';
const funFacts = [
  'the themes are fujifilm film simulations. try the camera up top.',
  'i almost put hsk 4 down there. i rounded down.',
  "i've been at meta since 2022.",
  'that photo up there is from 2020.',
  "i've been dancing since 2024 but unfortunately, every class looks like my first.",
  "i've played prot warrior since 2008. i was literally 8 years old then btw.",
  'i listened to RUDE! by hearts2hearts 103 times in 2026.',
  "i am an intj. i place no faith in mbti. unfortunately, i was told intj's do this all the time. ugh.",
  "i bought a ddj-flx4 after trying it once. as of writing, it's gathering dust.",
  "the best christmas song is santa tell me by ariana grande. do not dm me about this, you're likely wrong.",
];
const lastFunFact = "i didn't write THAT many facts, what could you possibly still be on my site for?";

// Wall-clock time in a timezone (local if omitted), expressed as a UTC timestamp so two zones can be subtracted.
// Uses formatToParts instead of parsing toLocaleString() output, which some browsers can't parse back reliably
const wallClock = (date: Date, timeZone?: string) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, Number(value)]),
  );
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
};

const chineseGreetings: Record<string, string> = {
  morning: '早上好',
  afternoon: '下午好',
  evening: '晚上好',
};

const currently = [
  { label: 'learning', value: 'programming w ai. mandarin (hsk 3). dancing. fujifilm colors. poker.' },
  { label: 'listening', value: 'c-rnb. k-rnb. k-pop. edm.' },
  { label: 'playing', value: 'gta6. wow forever. valorant. league of legends (#blgwin). wuwa.' },
];

// Blinking terminal cursor that follows whichever line is being typed
const Cursor = () => (
  <span
    aria-hidden
    className='ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-accent animate-blink motion-reduce:animate-none'
  />
);

const Home: NextPage = () => {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [greetingTime, setGreetingTime] = useState('');
  const [timeMessage, setTimeMessage] = useState('');
  const [displayedGreeting, setDisplayedGreeting] = useState('');
  const [greetingDone, setGreetingDone] = useState(false);
  const [displayedTimeMessage, setDisplayedTimeMessage] = useState('');

  useEffect(() => {
    const updateGreeting = () => {
      const now = new Date();
      const hour = now.getHours();

      // Determine greeting based on local time
      let timeOfDay = '';
      if (hour >= 5 && hour < 12) {
        timeOfDay = 'morning';
      } else if (hour >= 12 && hour < 17) {
        timeOfDay = 'afternoon';
      } else if (hour >= 17 && hour < 24) {
        timeOfDay = 'evening';
      } else {
        timeOfDay = 'evening'; // late night/early morning
      }

      // Compare NYC wall-clock time to local wall-clock time (handles DST and midnight)
      const diff = Math.round((wallClock(now, 'America/New_York') - wallClock(now)) / 1800000) / 2; // nearest half hour, + means nyc is ahead
      const hours = Math.abs(diff);

      // Create time message
      let message = '';
      if (diff === 0) {
        message = "we're in the same timezone!";
      } else {
        const laterOrEarlier = diff > 0 ? 'later' : 'earlier';
        const aheadOrBehind = diff > 0 ? 'ahead of' : 'behind';
        message = `it's even ${laterOrEarlier} in nyc though, i'm ${hours} hour${hours !== 1 ? 's' : ''} ${aheadOrBehind} you!`;
      }

      setGreetingTime(timeOfDay);
      setTimeMessage(message);
    };

    updateGreeting();
    // Update every minute
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, []);

  // Typing animation effect for greeting: "good evening... 晚上好"
  useEffect(() => {
    if (!greetingTime) return;

    const en = `good ${greetingTime}`;
    const full = `${en}... ${chineseGreetings[greetingTime]}`;

    // Each frame is [text to show, ms to wait before showing it]: slow on the dots, then the hanzi
    const frames: [string, number][] = [...full].map((char, i) => [
      full.slice(0, i + 1),
      i === 0 ? 300 : char === '.' ? 350 : i > en.length + 3 ? 250 : 110,
    ]);

    setDisplayedGreeting('');
    setDisplayedTimeMessage('');
    setGreetingDone(false);

    let elapsed = 600; // let the page fade in first
    const timeouts = frames.map(([text, delay], index) => {
      elapsed += delay;
      return setTimeout(() => {
        setDisplayedGreeting(text);
        if (index === frames.length - 1) setGreetingDone(true);
      }, elapsed);
    });

    return () => timeouts.forEach(timeout => clearTimeout(timeout));
  }, [greetingTime]);

  // Typing animation for the fun facts, once the greeting is done: type one, hold, backspace it, type the next.
  // "fun fact: " stays put, and the last fact stays on screen
  useEffect(() => {
    if (!timeMessage || !greetingDone) return;

    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const sleep = (ms: number) => new Promise<void>((resolve) => { timeout = setTimeout(resolve, ms); });

    const prefix = funFactPrefix;
    const facts = [timeMessage, ...funFacts, lastFunFact];

    (async () => {
      setDisplayedTimeMessage('');
      await sleep(400); // short pause after the greeting finishes

      for (let i = 1; i <= prefix.length; i++) {
        if (cancelled) return;
        setDisplayedTimeMessage(prefix.slice(0, i));
        await sleep(100);
      }

      for (const [index, fact] of facts.entries()) {
        for (let i = 1; i <= fact.length; i++) {
          if (cancelled) return;
          setDisplayedTimeMessage(prefix + fact.slice(0, i));
          await sleep(index === 0 ? 100 : 45);
        }
        if (index === facts.length - 1) return;

        await sleep(2000 + fact.length * 40); // longer facts stay up longer
        for (let i = fact.length - 1; i >= 0; i--) {
          if (cancelled) return;
          setDisplayedTimeMessage(prefix + fact.slice(0, i));
          await sleep(15);
        }
        await sleep(400);
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [timeMessage, greetingDone]);

  return (
    <Layout
    title='Jason Kuang'
    description='jason kuang. software engineer at meta in nyc, working on applied ai and post-training data for llms.'
    >
      <div className='flex items-center justify-between gap-6'>
        <ul className='flex flex-col gap-4 text-lg sm:text-xl'>
          {links.map((link) => (
            <li key={link.title}>
              <a
                className='flex w-fit items-center gap-2 lowercase tracking-wider transition-colors hover:text-accent'
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel='noreferrer'
                onMouseEnter={() => setHoveredLink(link.title)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link.icon}
                <span className={link.title === 'Email' ? `inline-block sm:w-[150px] ${hoveredLink === 'Email' ? 'text-[0.85rem]' : ''}` : ''}>
                  {link.title === 'Email' && hoveredLink === 'Email' ? email : link.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Image
          sizes="176px"
          priority
          src='/profile.jpg'
          alt="2020 photo of me"
          height={704}
          width={528}
          className="w-28 sm:w-44 rounded-xl transition-[filter] duration-500 [filter:var(--photo-filter)]"
        />
      </div>

      <Section
        header={
          // Same trick as the fun facts: the finished greeting sits invisibly underneath so the heading never changes height.
          // break-keep stops 晚上好 from splitting across lines
          <span className='grid break-keep'>
            <span aria-hidden className='invisible col-start-1 row-start-1'>
              {greetingTime && `good ${greetingTime}... ${chineseGreetings[greetingTime]}`}<Cursor />
            </span>
            <span className='col-start-1 row-start-1'>
              {displayedGreeting}
              {!displayedTimeMessage && <Cursor />}
            </span>
          </span>
        }
      >
        <div className='flex flex-col gap-4 lowercase'>
          {/* Every fact is also laid out invisibly in the same grid cell, so the space always fits the longest one
              at the current width and the bio never jumps. normal-case so "THAT" and "RUDE!" keep their caps */}
          <p className='-mt-2 grid text-xs normal-case opacity-70'>
            {[timeMessage, ...funFacts, lastFunFact].map((fact) => (
              <span key={fact} aria-hidden className='invisible col-start-1 row-start-1'>
                {funFactPrefix}{fact}<Cursor />
              </span>
            ))}
            <span className='col-start-1 row-start-1'>
              {displayedTimeMessage}
              {displayedTimeMessage && <Cursor />}
            </span>
          </p>
          <p>
            my name is jason kuang <span className='whitespace-nowrap'>(<span lang='zh-CN' title='kuàng jiǒnghuī'>邝炯辉</span>).</span><br></br>
            i am a software engineer at <span className='text-meta transition-colors'>meta</span> in nyc.
          </p>
          <p>
            i work on applied ai, specifically post-training data for llms.<br></br>
            before that, i worked on business messaging, first on in-thread experiences and then on click to whatsapp ads.
          </p>
          <p>
            check out my resume and more from the above.
          </p>
        </div>
      </Section>

      <Section header='side project(s).'>
        <ul className='flex flex-col gap-4 lowercase'>
          {projects.map((project) => (
            <li key={project.name}>
              <a
                href={project.href}
                target='_blank'
                rel='noreferrer'
                className='group flex w-fit items-center gap-3 text-accent'
              >
                <Image src={project.icon} alt='' width={128} height={128} className='size-8 rounded-[22%] transition-[filter] duration-500 [filter:var(--photo-filter)]' />
                <span className='underline-offset-4 group-hover:underline'>
                  {project.name} <span aria-hidden>↗</span>
                </span>
              </a>
              <p className='mt-2 opacity-80'>{project.description}</p>
              {project.extra}
            </li>
          ))}
        </ul>
      </Section>

      <Section header='currently.'>
        <dl className='grid gap-x-4 gap-y-1 text-sm lowercase sm:grid-cols-[auto_1fr] sm:gap-y-2'>
          {currently.map(({ label, value }) => (
            <Fragment key={label}>
              <dt className='text-accent'>{label}:</dt>
              <dd className='mb-2 opacity-80 sm:mb-0'>{value}</dd>
            </Fragment>
          ))}
        </dl>
      </Section>

    </Layout>
  );
}

export default Home
