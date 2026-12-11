import '@fontsource/jetbrains-mono';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from 'next-themes';
import type { AppProps } from 'next/app';
import Script from 'next/script';
import '../styles/globals.css';
import Header from '../components/Header';
import { filmSims, defaultFilmSim } from '../components/filmSims';

function MyApp({ Component, pageProps, router }: AppProps) {
  return (
    <>
      <Script
        data-goatcounter="https://kuang316.goatcounter.com/count"
        async
        src="https://gc.zgo.at/count.js"
        strategy="afterInteractive"
      />
      <ThemeProvider
        attribute='data-theme'
        themes={filmSims.map((sim) => sim.id)}
        defaultTheme={defaultFilmSim}
        enableSystem={false}
        enableColorScheme={false}
      >
        <div className='mx-auto flex min-h-screen w-full max-w-(--breakpoint-sm) flex-col px-6 sm:px-0'>
          <Header />

          <AnimatePresence mode='wait'>
            <motion.div
              key={router.route}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Component {...pageProps} />
            </motion.div>
          </AnimatePresence>
        </div>
      </ThemeProvider>
    </>
  );
}

export default MyApp;