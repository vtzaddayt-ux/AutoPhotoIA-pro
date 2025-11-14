import React, { ReactNode } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'pro';
  className?: string;
  glow?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', glow = false, ...props }) => {
  const baseClasses = 'px-6 py-3 font-bold text-center uppercase tracking-wider rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-4';
  
  const variantClasses = {
    primary: 'bg-transparent border-2 border-[#0A74FF] text-[#0A74FF] hover:bg-[#0A74FF] hover:text-black focus:ring-[#0A74FF]/50',
    secondary: 'bg-gray-800/50 border-2 border-gray-700 text-gray-300 hover:bg-gray-700/70 hover:border-[#1E90FF] focus:ring-gray-600/50',
    pro: 'bg-gradient-to-r from-[#0A74FF] to-[#1E90FF] border-2 border-[#1E90FF] text-white focus:ring-[#0A74FF]/50',
  };

  const glowClasses = glow ? 'shadow-[0_0_15px_rgba(10,116,255,0.7)] hover:shadow-[0_0_25px_rgba(10,116,255,1)]' : '';

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${glowClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;