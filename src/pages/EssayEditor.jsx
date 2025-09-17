import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useEssay } from '../contexts/EssayContext'
import { aiService } from '../services/aiService'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import AIResponseBox from '../components/AIResponseBox'
import ReviewComment from '../components/ReviewComment'
import { 
  Save, 
  Lightbulb, 
  FileText, 
  MessageSquare, 
  CheckCircle, 
  AlertTriangle,
  RefreshCw,
  Sparkles
} from 'lucide-react'

const EssayEditor = () => {
  const { id } = useParams()
  const { getEssay, updateEssay, addReview, currentEssay, setCurrentEssay } = useEssay()
  const [essay, setEssay] = useState(null)
  const [content, setContent] = useState('')
  const [outline, setOutline] = useState('')
  const [loading, setLoading] = useState({
    outline: false,
    ideas: false,
    feedback: false,
    plagiarism: false,
    improvement: false
  })
  const [aiResponse, setAiResponse] = useState({
    outline: '',
    ideas: '',
    feedback: '',
    improvement: ''
  })
  const [plagiarismResult, setPlagiarismResult] = useState(null)
  const [selectedText, setSelectedText] = useState('')
  const [activeTab, setActiveTab] = useState('write')

  useEffect(() => {
    const foundEssay = getEssay(id)
    if (foundEssay) {
      setEssay(foundEssay)
      setCurrentEssay(foundEssay)
      setContent(foundEssay.content || '')
      setOutline(foundEssay.outline || '')
    }
  }, [id, getEssay, setCurrentEssay])

  const handleSave = () => {
    if (essay) {
      updateEssay(essay.essayId, { content, outline })
      // Show success message
    }
  }

  const generateOutline = async () => {
    if (!essay) return
    
    setLoading(prev => ({ ...prev, outline: true }))
    try {
      const outlineText = await aiService.generateOutline(essay.title, essay.type)
      setAiResponse(prev => ({ ...prev, outline: outlineText }))
    } catch (error) {
      console.error('Error generating outline:', error)
    } finally {
      setLoading(prev => ({ ...prev, outline: false }))
    }
  }

  const generateIdeas = async () => {
    if (!essay) return
    
    setLoading(prev => ({ ...prev, ideas: true }))
    try {
      const ideas = await aiService.generateIdeas(essay.title, essay.type)
      setAiResponse(prev => ({ ...prev, ideas }))
    } catch (error) {
      console.error('Error generating ideas:', error)
    } finally {
      setLoading(prev => ({ ...prev, ideas: false }))
    }
  }

  const getFeedback = async () => {
    if (!content.trim()) return
    
    setLoading(prev => ({ ...prev, feedback: true }))
    try {
      const feedback = await aiService.generateFeedback(content, essay?.type)
      setAiResponse(prev => ({ ...prev, feedback }))
      
      // Add feedback as a review
      addReview(essay.essayId, {
        feedback,
        type: 'ai',
        reviewerId: 'ai_reviewer'
      })
    } catch (error) {
      console.error('Error getting feedback:', error)
    } finally {
      setLoading(prev => ({ ...prev, feedback: false }))
    }
  }

  const checkPlagiarism = async () => {
    if (!content.trim()) return
    
    setLoading(prev => ({ ...prev, plagiarism: true }))
    try {
      const result = await aiService.checkPlagiarism(content)
      setPlagiarismResult(result)
    } catch (error) {
      console.error('Error checking plagiarism:', error)
    } finally {
      setLoading(prev => ({ ...prev, plagiarism: false }))
    }
  }

  const improveText = async () => {
    if (!selectedText.trim()) return
    
    setLoading(prev => ({ ...prev, improvement: true }))
    try {
      const improvement = await aiService.improveParagraph(selectedText)
      setAiResponse(prev => ({ ...prev, improvement }))
    } catch (error) {
      console.error('Error improving text:', error)
    } finally {
      setLoading(prev => ({ ...prev, improvement: false }))
    }
  }

  const handleTextSelection = () => {
    const selection = window.getSelection()
    if (selection.toString().trim()) {
      setSelectedText(selection.toString())
    }
  }

  const applyOutline = () => {
    if (aiResponse.outline) {
      setOutline(aiResponse.outline)
      updateEssay(essay.essayId, { outline: aiResponse.outline })
    }
  }

  const tabs = [
    { id: 'write', label: 'Write', icon: FileText },
    { id: 'brainstorm', label: 'Brainstorm', icon: Lightbulb },
    { id: 'review', label: 'Review', icon: MessageSquare },
  ]

  if (!essay) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-textPrimary">Essay not found</h2>
          <p className="text-textSecondary mt-2">The essay you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-textPrimary">{essay.title}</h1>
          <p className="text-textSecondary capitalize">{essay.type} Essay</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button onClick={handleSave} className="flex items-center space-x-2">
            <Save className="h-4 w-4" />
            <span>Save</span>
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-coral-500 text-coral-600'
                  : 'border-transparent text-textSecondary hover:text-textPrimary'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content Based on Active Tab */}
      {activeTab === 'write' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Writing Area */}
          <div className="space-y-4">
            <Card variant="elevated">
              <h3 className="font-medium text-textPrimary mb-3">Essay Content</h3>
              <Input
                variant="textarea"
                placeholder="Start writing your essay here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onMouseUp={handleTextSelection}
                className="min-h-[400px]"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={getFeedback}
                  disabled={loading.feedback || !content.trim()}
                >
                  {loading.feedback ? <RefreshCw className="h-3 w-3 animate-spin" /> : <MessageSquare className="h-3 w-3" />}
                  Get AI Feedback
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={checkPlagiarism}
                  disabled={loading.plagiarism || !content.trim()}
                >
                  {loading.plagiarism ? <RefreshCw className="h-3 w-3 animate-spin" /> : <CheckCircle className="h-3 w-3" />}
                  Check Plagiarism
                </Button>
                {selectedText && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={improveText}
                    disabled={loading.improvement}
                  >
                    {loading.improvement ? <RefreshCw className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                    Improve Selected
                  </Button>
                )}
              </div>
            </Card>

            {/* Plagiarism Results */}
            {plagiarismResult && (
              <Card variant="elevated">
                <h4 className="font-medium text-textPrimary mb-3">Plagiarism Check Results</h4>
                <div className={`flex items-center space-x-2 mb-2 ${
                  plagiarismResult.status === 'warning' ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {plagiarismResult.status === 'warning' ? 
                    <AlertTriangle className="h-5 w-5" /> : 
                    <CheckCircle className="h-5 w-5" />
                  }
                  <span className="font-medium">
                    {plagiarismResult.similarity}% similarity detected
                  </span>
                </div>
                <p className="text-textSecondary text-sm">{plagiarismResult.details}</p>
              </Card>
            )}
          </div>

          {/* AI Assistance Panel */}
          <div className="space-y-4">
            {/* Outline */}
            <Card variant="elevated">
              <h3 className="font-medium text-textPrimary mb-3">Essay Outline</h3>
              <Input
                variant="textarea"
                placeholder="Your essay outline will appear here..."
                value={outline}
                onChange={(e) => setOutline(e.target.value)}
                className="min-h-[200px]"
              />
            </Card>

            {/* AI Responses */}
            {aiResponse.feedback && (
              <AIResponseBox variant="feedback" title="AI Feedback">
                <div className="whitespace-pre-wrap">{aiResponse.feedback}</div>
              </AIResponseBox>
            )}

            {aiResponse.improvement && (
              <AIResponseBox variant="suggestion" title="Text Improvement">
                <div className="whitespace-pre-wrap">{aiResponse.improvement}</div>
              </AIResponseBox>
            )}
          </div>
        </div>
      )}

      {activeTab === 'brainstorm' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Card variant="elevated">
              <h3 className="font-medium text-textPrimary mb-4">AI Brainstorming Tools</h3>
              <div className="space-y-3">
                <Button 
                  onClick={generateOutline}
                  disabled={loading.outline}
                  className="w-full flex items-center justify-center space-x-2"
                >
                  {loading.outline ? <RefreshCw className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
                  <span>Generate Essay Outline</span>
                </Button>
                
                <Button 
                  onClick={generateIdeas}
                  disabled={loading.ideas}
                  variant="outline"
                  className="w-full flex items-center justify-center space-x-2"
                >
                  {loading.ideas ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Lightbulb className="h-4 w-4" />}
                  <span>Generate Topic Ideas</span>
                </Button>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            {aiResponse.outline && (
              <AIResponseBox variant="brainstorm" title="Generated Outline" loading={loading.outline}>
                <div className="whitespace-pre-wrap">{aiResponse.outline}</div>
                <div className="mt-4">
                  <Button size="sm" onClick={applyOutline}>
                    Apply This Outline
                  </Button>
                </div>
              </AIResponseBox>
            )}

            {aiResponse.ideas && (
              <AIResponseBox variant="brainstorm" title="Topic Ideas" loading={loading.ideas}>
                <div className="whitespace-pre-wrap">{aiResponse.ideas}</div>
              </AIResponseBox>
            )}
          </div>
        </div>
      )}

      {activeTab === 'review' && (
        <div className="space-y-6">
          <Card variant="elevated">
            <h3 className="font-medium text-textPrimary mb-4">Reviews & Feedback</h3>
            
            {essay.reviews && essay.reviews.length > 0 ? (
              <div className="space-y-4">
                {essay.reviews.map((review) => (
                  <ReviewComment key={review.reviewId} review={review} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-textSecondary mx-auto mb-3" />
                <p className="text-textSecondary">No reviews yet</p>
                <p className="text-sm text-textSecondary mt-1">
                  Get AI feedback or share your essay for peer review
                </p>
              </div>
            )}
          </Card>

          {essay.revisions && essay.revisions.length > 0 && (
            <Card variant="elevated">
              <h3 className="font-medium text-textPrimary mb-4">Revision History</h3>
              <div className="space-y-2">
                {essay.revisions.map((revision) => (
                  <div key={revision.revisionId} className="flex items-center justify-between p-3 bg-bg rounded-md">
                    <span className="text-textPrimary">Version {revision.version}</span>
                    <span className="text-sm text-textSecondary">
                      {new Date(revision.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}

export default EssayEditor