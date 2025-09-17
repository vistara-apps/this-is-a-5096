import React from 'react'

const Card = ({ 
  children, 
  variant = 'default',
  className = '',
  ...props 
}) => {
  const baseClasses = 'rounded-lg border border-border bg-surface'
  
  const variants = {
    default: `${baseClasses} p-6`,
    elevated: `${baseClasses} p-6 shadow-card`
  }
  
  const classes = `${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card