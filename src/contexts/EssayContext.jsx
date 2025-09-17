import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useAuth } from './AuthContext'

const EssayContext = createContext()

export const useEssay = () => {
  const context = useContext(EssayContext)
  if (!context) {
    throw new Error('useEssay must be used within an EssayProvider')
  }
  return context
}

export const EssayProvider = ({ children }) => {
  const { user } = useAuth()
  const [essays, setEssays] = useState([])
  const [currentEssay, setCurrentEssay] = useState(null)

  useEffect(() => {
    if (user) {
      // Load user's essays from localStorage
      const storedEssays = localStorage.getItem(`essays_${user.userId}`)
      if (storedEssays) {
        setEssays(JSON.parse(storedEssays))
      }
    } else {
      setEssays([])
      setCurrentEssay(null)
    }
  }, [user])

  const saveEssays = (updatedEssays) => {
    if (user) {
      localStorage.setItem(`essays_${user.userId}`, JSON.stringify(updatedEssays))
    }
  }

  const createEssay = (title, type = 'general') => {
    if (!user) return null

    const newEssay = {
      essayId: uuidv4(),
      userId: user.userId,
      title,
      type,
      content: '',
      outline: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'draft',
      grade: null,
      rubricUsed: null,
      revisions: [],
      reviews: []
    }

    const updatedEssays = [...essays, newEssay]
    setEssays(updatedEssays)
    saveEssays(updatedEssays)
    return newEssay
  }

  const updateEssay = (essayId, updates) => {
    const updatedEssays = essays.map(essay => 
      essay.essayId === essayId 
        ? { ...essay, ...updates, updatedAt: new Date().toISOString() }
        : essay
    )
    setEssays(updatedEssays)
    saveEssays(updatedEssays)
    
    // Update current essay if it's the one being modified
    if (currentEssay && currentEssay.essayId === essayId) {
      setCurrentEssay({ ...currentEssay, ...updates, updatedAt: new Date().toISOString() })
    }
  }

  const deleteEssay = (essayId) => {
    const updatedEssays = essays.filter(essay => essay.essayId !== essayId)
    setEssays(updatedEssays)
    saveEssays(updatedEssays)
    
    if (currentEssay && currentEssay.essayId === essayId) {
      setCurrentEssay(null)
    }
  }

  const getEssay = (essayId) => {
    return essays.find(essay => essay.essayId === essayId)
  }

  const addRevision = (essayId, content) => {
    const essay = getEssay(essayId)
    if (!essay) return

    const revision = {
      revisionId: uuidv4(),
      essayId,
      version: essay.revisions.length + 1,
      contentSnapshot: content,
      timestamp: new Date().toISOString()
    }

    const updatedRevisions = [...essay.revisions, revision]
    updateEssay(essayId, { revisions: updatedRevisions })
  }

  const addReview = (essayId, reviewData) => {
    const review = {
      reviewId: uuidv4(),
      essayId,
      reviewerId: reviewData.reviewerId || 'ai_reviewer',
      feedback: reviewData.feedback,
      score: reviewData.score || null,
      timestamp: new Date().toISOString(),
      type: reviewData.type || 'ai'
    }

    const essay = getEssay(essayId)
    if (!essay) return

    const updatedReviews = [...essay.reviews, review]
    updateEssay(essayId, { reviews: updatedReviews })
  }

  const value = {
    essays,
    currentEssay,
    setCurrentEssay,
    createEssay,
    updateEssay,
    deleteEssay,
    getEssay,
    addRevision,
    addReview
  }

  return (
    <EssayContext.Provider value={value}>
      {children}
    </EssayContext.Provider>
  )
}