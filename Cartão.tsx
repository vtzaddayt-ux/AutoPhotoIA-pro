import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-black/50 backdrop-blur-sm border border-[#0A74FF]/30 rounded-xl p-6 shadow-lg shadow-[#0A74FF]/10 transition-all duration-300 hover:border-[#0A74FF]/60 hover:shadow-2xl hover:shadow-[#0A74FF]/20 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;