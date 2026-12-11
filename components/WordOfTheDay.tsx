import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { IoClose, IoRefresh } from 'react-icons/io5';

// Everyday HSK 1–3 vocabulary, one shown per day
const words = [
  { hanzi: '练习', pinyin: 'liànxí', meaning: 'to practice' },
  { hanzi: '努力', pinyin: 'nǔlì', meaning: 'to work hard' },
  { hanzi: '游戏', pinyin: 'yóuxì', meaning: 'game' },
  { hanzi: '照相机', pinyin: 'zhàoxiàngjī', meaning: 'camera' },
  { hanzi: '照片', pinyin: 'zhàopiàn', meaning: 'photo' },
  { hanzi: '音乐', pinyin: 'yīnyuè', meaning: 'music' },
  { hanzi: '锻炼', pinyin: 'duànliàn', meaning: 'to work out' },
  { hanzi: '周末', pinyin: 'zhōumò', meaning: 'weekend' },
  { hanzi: '终于', pinyin: 'zhōngyú', meaning: 'finally' },
  { hanzi: '复习', pinyin: 'fùxí', meaning: 'to review' },
  { hanzi: '水平', pinyin: 'shuǐpíng', meaning: 'level' },
  { hanzi: '提高', pinyin: 'tígāo', meaning: 'to improve' },
  { hanzi: '聪明', pinyin: 'cōngming', meaning: 'smart' },
  { hanzi: '认真', pinyin: 'rènzhēn', meaning: 'serious, earnest' },
  { hanzi: '习惯', pinyin: 'xíguàn', meaning: 'habit' },
  { hanzi: '熊猫', pinyin: 'xióngmāo', meaning: 'panda' },
  { hanzi: '蛋糕', pinyin: 'dàngāo', meaning: 'cake' },
  { hanzi: '可爱', pinyin: 'kě\'ài', meaning: 'cute' },
  { hanzi: '迟到', pinyin: 'chídào', meaning: 'to be late' },
  { hanzi: '担心', pinyin: 'dānxīn', meaning: 'to worry' },
  { hanzi: '着急', pinyin: 'zháojí', meaning: 'anxious' },
  { hanzi: '放心', pinyin: 'fàngxīn', meaning: 'to relax, not worry' },
  { hanzi: '相信', pinyin: 'xiāngxìn', meaning: 'to believe' },
  { hanzi: '选择', pinyin: 'xuǎnzé', meaning: 'to choose' },
  { hanzi: '决定', pinyin: 'juédìng', meaning: 'to decide' },
  { hanzi: '解决', pinyin: 'jiějué', meaning: 'to solve' },
  { hanzi: '完成', pinyin: 'wánchéng', meaning: 'to finish' },
  { hanzi: '机会', pinyin: 'jīhuì', meaning: 'chance' },
  { hanzi: '比赛', pinyin: 'bǐsài', meaning: 'match, competition' },
  { hanzi: '世界', pinyin: 'shìjiè', meaning: 'world' },
  { hanzi: '上网', pinyin: 'shàngwǎng', meaning: 'to go online' },
  { hanzi: '地铁', pinyin: 'dìtiě', meaning: 'subway' },
  { hanzi: '城市', pinyin: 'chéngshì', meaning: 'city' },
  { hanzi: '词典', pinyin: 'cídiǎn', meaning: 'dictionary' },
  { hanzi: '简单', pinyin: 'jiǎndān', meaning: 'simple' },
  { hanzi: '容易', pinyin: 'róngyì', meaning: 'easy' },
  { hanzi: '奇怪', pinyin: 'qíguài', meaning: 'strange' },
  { hanzi: '突然', pinyin: 'tūrán', meaning: 'suddenly' },
  { hanzi: '其实', pinyin: 'qíshí', meaning: 'actually' },
  { hanzi: '当然', pinyin: 'dāngrán', meaning: 'of course' },
  { hanzi: '马上', pinyin: 'mǎshàng', meaning: 'right away' },
  { hanzi: '一直', pinyin: 'yìzhí', meaning: 'all along' },
  { hanzi: '最近', pinyin: 'zuìjìn', meaning: 'lately' },
  { hanzi: '舒服', pinyin: 'shūfu', meaning: 'comfortable' },
  { hanzi: '健康', pinyin: 'jiànkāng', meaning: 'healthy' },
  { hanzi: '新鲜', pinyin: 'xīnxiān', meaning: 'fresh' },
  { hanzi: '满意', pinyin: 'mǎnyì', meaning: 'satisfied' },
  { hanzi: '害怕', pinyin: 'hàipà', meaning: 'to be scared' },
  { hanzi: '生气', pinyin: 'shēngqì', meaning: 'angry' },
  { hanzi: '难过', pinyin: 'nánguò', meaning: 'sad' },
  { hanzi: '礼物', pinyin: 'lǐwù', meaning: 'gift' },
  { hanzi: '节日', pinyin: 'jiérì', meaning: 'holiday' },
  { hanzi: '月亮', pinyin: 'yuèliang', meaning: 'moon' },
  { hanzi: '关心', pinyin: 'guānxīn', meaning: 'to care about' },
  { hanzi: '同事', pinyin: 'tóngshì', meaning: 'coworker' },
  { hanzi: '会议', pinyin: 'huìyì', meaning: 'meeting' },
  { hanzi: '请假', pinyin: 'qǐngjià', meaning: 'to take time off' },
  { hanzi: '打算', pinyin: 'dǎsuàn', meaning: 'to plan' },
  { hanzi: '发现', pinyin: 'fāxiàn', meaning: 'to discover' },
  { hanzi: '明白', pinyin: 'míngbai', meaning: 'to understand' },
  { hanzi: '记得', pinyin: 'jìde', meaning: 'to remember' },
  { hanzi: '忘记', pinyin: 'wàngjì', meaning: 'to forget' },
  { hanzi: '饿', pinyin: 'è', meaning: 'hungry' },
  { hanzi: '甜', pinyin: 'tián', meaning: 'sweet' },
  { hanzi: '故事', pinyin: 'gùshi', meaning: 'story' },
  { hanzi: '文化', pinyin: 'wénhuà', meaning: 'culture' },
  { hanzi: '热情', pinyin: 'rèqíng', meaning: 'warm, enthusiastic' },
  { hanzi: '一定', pinyin: 'yídìng', meaning: 'definitely' },
  { hanzi: '需要', pinyin: 'xūyào', meaning: 'to need' },
  { hanzi: '重要', pinyin: 'zhòngyào', meaning: 'important' },
  { hanzi: '注意', pinyin: 'zhùyì', meaning: 'to pay attention' },
];

// '#rrggbb' -> 'rgba(r, g, b, alpha)' (hanzi-writer only understands hex/rgb colors)
const hexToRgba = (hex: string, alpha: number) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const WordOfTheDay = () => {
  const [word, setWord] = useState<(typeof words)[number] | null>(null);
  const [showStrokes, setShowStrokes] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const strokesRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  // Picked on the client from the visitor's local date, so it flips at their midnight
  useEffect(() => {
    const now = new Date();
    const day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
    setWord(words[day % words.length]);
  }, []);

  // Draw each character stroke by stroke, one after another. Redraws on replay or theme change
  useEffect(() => {
    const container = strokesRef.current;
    if (!showStrokes || !word || !container) return;

    let cancelled = false;
    container.replaceChildren();

    (async () => {
      const { default: HanziWriter } = await import('hanzi-writer');
      // Wait a frame so a theme switch has landed on <html> before reading its colors
      await new Promise(requestAnimationFrame);
      if (cancelled) return;

      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue('--color-accent').trim();
      const outline = hexToRgba(styles.getPropertyValue('--color-fg').trim(), 0.15);

      const writers = [...word.hanzi].map((char) => {
        const box = document.createElement('div');
        box.className = 'tianzige rounded-sm';
        container.appendChild(box);
        return HanziWriter.create(box, char, {
          width: 72,
          height: 72,
          padding: 6,
          showCharacter: false,
          strokeColor: accent,
          outlineColor: outline,
          strokeAnimationSpeed: 1.2,
          delayBetweenStrokes: 120,
        });
      });

      for (const writer of writers) {
        if (cancelled) return;
        await writer.animateCharacter();
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [showStrokes, word, theme, replayKey]);

  return (
    <div className='mt-2 text-sm'>
      <p className='min-h-5'>
        {word && (
          <>
            <span className='opacity-60'>today&apos;s word: </span>
            <button
              lang='zh-CN'
              title='watch it get written'
              className='cursor-pointer text-accent underline decoration-dotted underline-offset-4'
              onClick={() => {
                setShowStrokes(true);
                setReplayKey((key) => key + 1);
              }}
            >
              {word.hanzi}
            </button>
            <span className='opacity-80'> {word.pinyin} · {word.meaning}</span>
          </>
        )}
      </p>
      {showStrokes && (
        <div className='mt-3 flex items-center gap-3'>
          <div
            ref={strokesRef}
            aria-hidden
            title='replay'
            className='flex w-fit cursor-pointer gap-2'
            onClick={() => setReplayKey((key) => key + 1)}
          />
          <div className='flex flex-col gap-2 text-lg'>
            <button
              aria-label='replay'
              title='replay'
              className='cursor-pointer opacity-60 transition hover:text-accent hover:opacity-100'
              onClick={() => setReplayKey((key) => key + 1)}
            >
              <IoRefresh />
            </button>
            <button
              aria-label='close'
              title='close'
              className='cursor-pointer opacity-60 transition hover:text-accent hover:opacity-100'
              onClick={() => setShowStrokes(false)}
            >
              <IoClose />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WordOfTheDay;
