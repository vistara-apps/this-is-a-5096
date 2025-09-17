import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import { PenTool, CheckCircle, Sparkles, Users, FileText, Award } from 'lucide-react'

const LandingPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      if (isLogin) {
        await login(email, password)
      } else {
        await register(email, password, displayName)
      }
      navigate('/dashboard')
    } catch (error) {
      console.error('Auth error:', error)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      icon: Sparkles,
      title: 'AI Brainstorming & Outlining',
      description: 'Generate personalized prompts, topic ideas, and structured outlines based on your essay type and requirements.'
    },
    {
      icon: PenTool,
      title: 'AI Drafting Assistance',
      description: 'Get help writing paragraphs and improving sentence clarity, grammar, and style as you write.'
    },
    {
      icon: Award,
      title: 'Automated Feedback & Plagiarism Check',
      description: 'Receive instant feedback aligned with grading rubrics and check for potential plagiarism issues.'
    },
    {
      icon: Users,
      title: 'Peer & Teacher Review Workflow',
      description: 'Share essays for structured feedback from peers and instructors with revision tracking.'
    },
    {
      icon: FileText,
      title: 'Citation & Bibliography Support',
      description: 'Generate correct citations and bibliographies in APA, MLA, Chicago, and other formats.'
    }
  ]

  const benefits = [
    'Introduction essays & prompts',
    'Conclusion & style paragraphs for body paragraphs',
    'Real-time grammar and style assistance',
    'AI-powered outline and planning processes',
    'Upload the common app planning processes'
  ]

  const moreFeatures = [
    'Upload like a planner, a style organizer, and classifying content',
    'Real-time grammar style checker',
    'Upload your class section or writing feedback',
    'Upload new grammatically constructs and arguments and supported language',
    'Library of example essays & writing guides',
    'Join studies around library example essays and registration please discuss provided essays to advise all the critical writing flows',
    'Complex sample device all we\'re critical writing flows'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-coral-400 to-coral-600">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 py-20">
          <div className="text-center text-white mb-16">
            <div className="flex items-center justify-center mb-6">
              <PenTool className="h-12 w-12 mr-4" />
              <h1 className="text-5xl font-bold">EssayCraft AI</h1>
            </div>
            <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
              Write your essay for academic at home. Learn your collegiate writing level, 
              easy essay statement over your graduation academic essays.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Your AI and Auto Intro Essay Planner */}
            <Card variant="elevated" className="bg-white/95 backdrop-blur">
              <h3 className="text-xl font-semibold text-textPrimary mb-4">
                Your AI and auto intro essay planner
              </h3>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-textPrimary">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2">
                <Button className="w-full sm:w-auto">
                  Upgrade More
                </Button>
                <Button variant="outline" className="w-full sm:w-auto ml-0 sm:ml-2 mt-2 sm:mt-0">
                  Custom library
                </Button>
              </div>
            </Card>

            {/* Don't AI essay or dark mood */}
            <Card variant="elevated" className="bg-white/95 backdrop-blur">
              <h3 className="text-xl font-semibold text-textPrimary mb-4">
                Don't AI essay or dark mood
              </h3>
              <div className="space-y-3">
                {moreFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-textPrimary text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Auth Form */}
          <Card variant="elevated" className="max-w-md mx-auto bg-white/95 backdrop-blur">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-textPrimary">
                {isLogin ? 'Sign In' : 'Create Account'}
              </h2>
              <p className="text-textSecondary mt-2">
                {isLogin ? 'Welcome back!' : 'Start your writing journey'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              {!isLogin && (
                <div>
                  <Input
                    type="text"
                    placeholder="Display name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    required
                  />
                </div>
              )}
              
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary hover:underline"
              >
                {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-surface py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-textPrimary mb-4">
              Elevate Your Essays with AI-Powered Writing Assistance
            </h2>
            <p className="text-textSecondary max-w-2xl mx-auto">
              From brainstorming to final draft, our AI-powered tools guide you through every step of the writing process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} variant="elevated" className="text-center">
                <feature.icon className="h-12 w-12 text-coral-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-textPrimary mb-3">
                  {feature.title}
                </h3>
                <p className="text-textSecondary">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage