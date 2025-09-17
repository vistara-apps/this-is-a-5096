import React from 'react'
import { useEssay } from '../contexts/EssayContext'
import Card from '../components/Card'
import ReviewComment from '../components/ReviewComment'
import { MessageSquare, FileText } from 'lucide-react'

const ReviewsPage = () => {
  const { essays } = useEssay()

  // Get all reviews from all essays
  const allReviews = essays.flatMap(essay => 
    essay.reviews.map(review => ({
      ...review,
      essayTitle: essay.title,
      essayId: essay.essayId
    }))
  )

  // Sort reviews by timestamp (newest first)
  const sortedReviews = allReviews.sort((a, b) => 
    new Date(b.timestamp) - new Date(a.timestamp)
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-textPrimary">Reviews & Feedback</h1>
        <p className="text-textSecondary mt-2">
          View all feedback and reviews for your essays
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card variant="elevated">
          <div className="flex items-center space-x-3">
            <MessageSquare className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-semibold text-textPrimary">{allReviews.length}</p>
              <p className="text-textSecondary">Total Reviews</p>
            </div>
          </div>
        </Card>
        
        <Card variant="elevated">
          <div className="flex items-center space-x-3">
            <FileText className="h-8 w-8 text-accent" />
            <div>
              <p className="text-2xl font-semibold text-textPrimary">
                {allReviews.filter(r => r.type === 'ai').length}
              </p>
              <p className="text-textSecondary">AI Reviews</p>
            </div>
          </div>
        </Card>
        
        <Card variant="elevated">
          <div className="flex items-center space-x-3">
            <MessageSquare className="h-8 w-8 text-coral-500" />
            <div>
              <p className="text-2xl font-semibold text-textPrimary">
                {allReviews.filter(r => r.type === 'peer').length}
              </p>
              <p className="text-textSecondary">Peer Reviews</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Reviews List */}
      <div>
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Recent Reviews</h2>
        
        {sortedReviews.length === 0 ? (
          <Card variant="elevated" className="text-center py-12">
            <MessageSquare className="h-16 w-16 text-textSecondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-textPrimary mb-2">No reviews yet</h3>
            <p className="text-textSecondary">
              Start writing essays and request feedback to see reviews here
            </p>
          </Card>
        ) : (
          <div className="space-y-6">
            {sortedReviews.map((review) => (
              <div key={review.reviewId} className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-textSecondary">
                  <FileText className="h-4 w-4" />
                  <span>Review for: <strong>{review.essayTitle}</strong></span>
                </div>
                <ReviewComment review={review} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ReviewsPage