import React from 'react';

const Section = ({ id, children, style = {} }) => {
  return (
    <section 
      id={id} 
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        contain: 'content',
        ...style
      }}
    >
      <div style={{ width: '100%', position: 'relative', zIndex: 10, transition: 'all 0.5s' }}>
        {children}
      </div>
    </section>
  );
};

export default Section;
