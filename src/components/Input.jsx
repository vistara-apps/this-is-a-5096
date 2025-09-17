import React from 'react'

const Input = ({ 
  variant = 'default',
  className = '',
  ...props 
}) => {
  const baseClasses = 'block w-full rounded-md border border-border bg-surface px-3 py-2 text-textPrimary placeholder-textSecondary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'
  
  const variants = {
    default: baseClasses,
    textarea: `${baseClasses} min-h-[100px] resize-vertical`
  }
  
  const classes = `${variants[variant]} ${className}`
  
  if (variant === 'textarea') {
    return <textarea className={classes} {...props} />
  }
  
  return <input className={classes} {...props} />
}

export default Input