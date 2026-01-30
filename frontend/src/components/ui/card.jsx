import React from "react";

/**
 * Enhanced Modern Card Component with variants and hover effects
 * @param {string} variant - default | gradient | glass | elevated
 * @param {boolean} hoverable - Enable hover lift effect
 * @param {string} className - Additional classes
 */
const Card = ({ 
  children, 
  className = "",
  variant = 'default',
  hoverable = true,
  ...props 
}) => {
  const baseStyles = 'rounded-2xl transition-all duration-300';
  
  const variants = {
    default: 'bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700',
    gradient: 'bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 border border-purple-200 dark:border-gray-700',
    glass: 'glass-effect backdrop-blur-xl',
    elevated: 'bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700',
  };
  
  const hoverStyles = hoverable ? 'hover:shadow-2xl hover:-translate-y-2 cursor-pointer' : '';
  
  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} p-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Card Header Component
 */
export const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`px-6 py-5 border-b border-gray-200 dark:border-gray-700 ${className}`} {...props}>
    {children}
  </div>
);

/**
 * Card Body Component
 */
export const CardBody = ({ children, className = '', ...props }) => (
  <div className={`px-6 py-5 ${className}`} {...props}>
    {children}
  </div>
);

/**
 * Card Footer Component
 */
export const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 rounded-b-2xl ${className}`} {...props}>
    {children}
  </div>
);

export { Card };
