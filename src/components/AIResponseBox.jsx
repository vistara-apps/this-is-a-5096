import React from 'react'
import { Sparkles, MessageSquare, Lightbulb } from 'lucide-react'

const AIResponseBox = ({ 
  children, 
  variant = 'suggestion',
  title,
  loading = false,
  className = ''
}) => {
  const icons = {
    suggestion: Sparkles,
    feedback: MessageSquare,
    brainstorm: Lightbulb
  }
  
  const colors = {
    suggestion: 'border-accent bg-green-50',
    feedback: 'border-primary bg-blue-50',
    brainstorm: 'border-coral-500 bg-orange-50'
  }
  
  const Icon = icons[variant]
  
  return (
    <div className={`rounded-lg border-2 p-4 ${colors[variant]} ${className}`}>
      <div className="flex items-start space-x-3">
        <Icon className="h-5 w-5 text-textSecondary mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          {title && (
            <h4 className="font-medium text-textPrimary mb-2">{title}</h4>
          )}
          {loading ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin h-4 w-4 border-2 border-textSecondary border-t-transparent rounded-full"></div>
              <span className="text-textSecondary">AI is thinking...</span>
            </div>
          ) : (
            <div className="text-textPrimary leading-relaxed">
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIResponseBox