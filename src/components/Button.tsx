import React from 'react';

const Button: React.FC<{children: React.ReactNode, variant?: 'primary' | 'secondary', className?: string}> = ({children, variant = 'primary', className = ''}) => {
  const base = "px-6 py-3 rounded-lg text-lg font-semibold transition";
  const styles = variant === 'primary' ? "bg-red-500 hover:bg-red-600 text-white" : "bg-white text-red-600 hover:bg-gray-100 border border-red-600";
  return <button className={`${base} ${styles} ${className}`}>{children}</button>;
};

export default Button;