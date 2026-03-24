import React from 'react';

const SectionTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">{children}</h2>
);

export default SectionTitle;