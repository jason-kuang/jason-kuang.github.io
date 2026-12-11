import React from 'react';

const Section = ({ header, children }: HomeSectionProps) => {
  return (
    <section className='flex flex-col gap-3'>
      <h2 className='text-xl text-accent lowercase tracking-wider'>
        {header}
      </h2>
      {children}
    </section>
  );
};

interface HomeSectionProps {
  header: React.ReactNode;
  children: React.ReactNode;
}

export default Section;
