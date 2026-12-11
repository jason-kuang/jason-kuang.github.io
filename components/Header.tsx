import { useTheme } from 'next-themes';
import React, { useEffect, useState } from 'react';
import { HiOutlineCamera } from 'react-icons/hi';
import { filmSims } from './filmSims';

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [shutterKey, setShutterKey] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Unknown or legacy values (e.g. an old 'dark' in localStorage) count as the first sim
  const currentIndex = Math.max(0, filmSims.findIndex((sim) => sim.id === theme));
  const current = filmSims[currentIndex];
  const next = filmSims[(currentIndex + 1) % filmSims.length];

  return (
    <header className='flex justify-end py-8'>
        {/* Fixed height so the page doesn't shift once the label mounts */}
        <button
          className='flex h-7 cursor-pointer items-center gap-2 text-sm lowercase tracking-wider transition-colors hover:text-accent'
          aria-label={`film simulation: ${current.label}. switch to ${next.label}`}
          title='switch film simulation'
          onClick={() => {
            setTheme(next.id);
            setShutterKey((key) => key + 1);
          }}
        >
          {mounted && (
            <>
              <span>{current.label}</span>
              <HiOutlineCamera className='text-xl' />
            </>
          )}
        </button>

        {/* Camera shutter flash on each switch */}
        {shutterKey > 0 && (
          <div
            key={shutterKey}
            aria-hidden
            className='pointer-events-none fixed inset-0 z-50 bg-white animate-shutter motion-reduce:hidden'
          />
        )}
    </header>
  );
}
