import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEssay } from '../contexts/EssayContext'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import { Plus, FileText, Calendar, Edit, Trash2, Award } from 'lucide-react'
import { format } from 'date-fns'

const Dashboard = () => {
  const { essays, createEssay, deleteEssay } = useEssay()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newEssayTitle, setNewEssayTitle] = useState('')
  const [newEssayType, setNewEssayType] = useState('argumentative')

  const handleCreateEssay = (e) => {
    e.preventDefault()
    if (!newEssayTitle.trim()) return

    const essay = createEssay(newEssayTitle, newEssayType)
    if (essay) {
      navigate(`/essay/${essay.essayId}`)
    }
  }

  const handleDeleteEssay = (essayId, e) => {
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this essay?')) {
      deleteEssay(essayId)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft': return 'text-yellow-600 bg-yellow-100'
      case 'review': return 'text-blue-600 bg-blue-100'
      case 'completed': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const essayTypes = [
    { value: 'argumentative', label: 'Argumentative' },
    { value: 'narrative', label: 'Narrative' },
    { value: 'descriptive', label: 'Descriptive' },
    { value: 'expository', label: 'Expository' },
    { value: 'research', label: 'Research' },
    { value: 'general', label: 'General' }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-textPrimary">
            Welcome back, {user?.displayName}!
          </h1>
          <p className="text-textSecondary mt-2">
            Continue working on your essays or start a new one
          </p>
        </div>
        
        <Button 
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Essay</span>
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card variant="elevated">
          <div className="flex items-center space-x-3">
            <FileText className="h-8 w-8 text-coral-500" />
            <div>
              <p className="text-2xl font-semibold text-textPrimary">{essays.length}</p>
              <p className="text-textSecondary">Total Essays</p>
            </div>
          </div>
        </Card>
        
        <Card variant="elevated">
          <div className="flex items-center space-x-3">
            <Edit className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-semibold text-textPrimary">
                {essays.filter(e => e.status === 'draft').length}
              </p>
              <p className="text-textSecondary">In Progress</p>
            </div>
          </div>
        </Card>
        
        <Card variant="elevated">
          <div className="flex items-center space-x-3">
            <Award className="h-8 w-8 text-accent" />
            <div>
              <p className="text-2xl font-semibold text-textPrimary">
                {essays.filter(e => e.status === 'completed').length}
              </p>
              <p className="text-textSecondary">Completed</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Create Essay Form */}
      {showCreateForm && (
        <Card variant="elevated" className="animate-fade-in">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Create New Essay</h3>
          <form onSubmit={handleCreateEssay} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1">
                Essay Title
              </label>
              <Input
                type="text"
                placeholder="Enter your essay title..."
                value={newEssayTitle}
                onChange={(e) => setNewEssayTitle(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1">
                Essay Type
              </label>
              <select
                value={newEssayType}
                onChange={(e) => setNewEssayType(e.target.value)}
                className="block w-full rounded-md border border-border bg-surface px-3 py-2 text-textPrimary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {essayTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex space-x-3">
              <Button type="submit">Create Essay</Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Essays List */}
      <div>
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Your Essays</h2>
        
        {essays.length === 0 ? (
          <Card variant="elevated" className="text-center py-12">
            <FileText className="h-16 w-16 text-textSecondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-textPrimary mb-2">No essays yet</h3>
            <p className="text-textSecondary mb-6">
              Create your first essay to get started with AI-powered writing assistance
            </p>
            <Button onClick={() => setShowCreateForm(true)}>
              Create Your First Essay
            </Button>
          </Card>
        ) : (
          <div className="grid gap-4">
            {essays.map((essay) => (
              <Card 
                key={essay.essayId}
                variant="elevated"
                className="cursor-pointer hover:shadow-modal transition-shadow"
                onClick={() => navigate(`/essay/${essay.essayId}`)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-textPrimary">
                        {essay.title}
                      </h3>
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(essay.status)}`}>
                        {essay.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-textSecondary">
                      <span className="capitalize">{essay.type} Essay</span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{format(new Date(essay.updatedAt), 'MMM d, yyyy')}</span>
                      </span>
                      {essay.reviews.length > 0 && (
                        <span>{essay.reviews.length} review{essay.reviews.length !== 1 ? 's' : ''}</span>
                      )}
                    </div>
                    
                    {essay.content && (
                      <p className="text-textSecondary mt-2 line-clamp-2">
                        {essay.content.slice(0, 150)}...
                      </p>
                    )}
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleDeleteEssay(essay.essayId, e)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard