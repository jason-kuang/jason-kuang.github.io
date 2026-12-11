import Head from 'next/head';
import React from 'react';

const siteUrl = 'https://www.jasonkuang.me';

const Layout = ({ title, description, children }: LayoutProps) => {
  return (
    <>
      <Head>
        <title>{title}</title>

        <meta name='description' content={description} />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />

        {/* Link previews (iMessage, LinkedIn, Slack, etc.) */}
        <meta property='og:type' content='website' />
        <meta property='og:url' content={siteUrl} />
        <meta property='og:title' content={title} />
        <meta property='og:description' content={description} />
        <meta property='og:image' content={`${siteUrl}/profile.jpg`} />
        <meta name='twitter:card' content='summary' />
      </Head>

      <main className='flex flex-col gap-12 pb-24 sm:pt-8'>
        <h1 className='sr-only'>{title}</h1>
        {children}
      </main>
    </>
  );
};

interface LayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default Layout;
