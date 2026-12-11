import type { NextPage } from 'next'
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import Section from '../components/Section';

const NotFound: NextPage = () => {
  // Read on the client: the static 404.html is served for every missing path
  const [path, setPath] = useState('');

  useEffect(() => {
    setPath(window.location.pathname);
  }, []);

  return (
    <Layout
    title='404 · Jason Kuang'
    description='this page does not exist.'
    >
      <Section header='404.'>
        <div className='flex flex-col gap-4 lowercase'>
          <p className='min-h-8 text-xs opacity-70'>
            $ cd {path}<br></br>
            {path && <>cd: no such file or directory: {path}</>}
          </p>
          <p>
            <span lang='zh-CN' className='text-accent'>找不到</span>
            <span className='opacity-80'> zhǎo bu dào · can&apos;t find it.</span>
          </p>
          <p>
            this page doesn&apos;t exist. maybe it&apos;s one of my future side project(s).
          </p>
          <p>
            <Link href='/' className='text-accent underline-offset-4 hover:underline'>
              ← back home
            </Link>
          </p>
        </div>
      </Section>
    </Layout>
  );
}

export default NotFound
