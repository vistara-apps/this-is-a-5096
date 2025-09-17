import React from 'react'
import { format } from 'date-fns'
import { User, Bot } from 'lucide-react'

const ReviewComment = ({ 
  review,
  variant = 'summary',
  className = ''
}) => {
  const isAI = review.type === 'ai' || review.reviewerId === 'ai_reviewer'
  
  return (
    <div className={`border border-border rounded-lg p-4 bg-surface ${className}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {isAI ? (
            <Bot className="h-5 w-5 text-primary" />
          ) : (
            <User className="h-5 w-5 text-textSecondary" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-textPrimary">
              {isAI ? 'AI Assistant' : 'Peer Reviewer'}
            </span>
            <span className="text-sm text-textSecondary">
              {format(new Date(review.timestamp), 'MMM d, yyyy')}
            </span>
          </div>
          
          {review.score && (
            <div className="mb-2">
              <span className="text-sm font-medium text-textSecondary">
                Score: {review.score}/100
              </span>
            </div>
          )}
          
          <div className="text-textPrimary leading-relaxed">
            {review.feedback}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewComment