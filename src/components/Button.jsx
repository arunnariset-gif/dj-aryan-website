import React from 'react';

export default function Button({ children, className, ...props }) {
  return (
    <button className={`bg-pink-600 hover:bg-pink-500 transition text-white font-semibold ${className}`} {...props}>
      {children}
    </button>
  );
}