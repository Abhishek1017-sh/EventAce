import React from "react";

/**
 * Enhanced Modern Badge Component
 * @param {string} variant - primary | secondary | success | warning | danger | info | gradient
 * @param {string} size - sm | md | lg
 * @param {boolean} pill - Fully rounded pill style
 * @param {string} color - Legacy prop for backward compatibility
 */
const Badge = ({ 
  children, 
  color = "blue", 
  variant,
  size = 'md',
  pill = false,
  className = "" 
}) => {
  // Legacy color mapping for backward compatibility
  const legacyColorMap = {
    blue: 'primary',
    green: 'success',
    red: 'danger',
    yellow: 'warning',
    gray: 'secondary',
  };
  
  // Use variant if provided, otherwise map from legacy color prop
  const activeVariant = variant || legacyColorMap[color] || 'primary';
  
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-200';
  
  const variants = {
    primary: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    secondary: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    danger: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    info: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
    gradient: 'bg-gradient-primary text-white shadow-sm',
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-4 py-1.5 text-sm',
  };
  
  const roundedStyle = pill ? 'rounded-full' : 'rounded-lg';
  
  return (
    <span
      className={`${baseStyles} ${variants[activeVariant]} ${sizes[size]} ${roundedStyle} mr-2 ${className}`}
    >
      {children}
    </span>
  );
};

export { Badge };
