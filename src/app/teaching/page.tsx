'use client'

import { useState, useEffect } from 'react'
import SectionHeader from '@/components/ui/section-header'
import Card, { CardBody } from '@/components/ui/card'

interface Question {
  id: string
  type: 'multiple-choice' | 'free-response'
  question: string
  options?: string[]
  correct?: number
}

interface Unit {
  id: string
  title: string
  questions: Question[]
}

interface UnitsData {
  units: Unit[]
}

export default function TeachingPage() {
  const [units, setUnits] = useState<Unit[]>([])
  const [currentUnit, setCurrentUnit] = useState<Unit | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{[key: string]: any}>({})
  const [progress, setProgress] = useState<{[key: string]: boolean}>({})
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    // Load units data
    fetch('/newportfolio/content/tests/units.json')
      .then(res => res.json())
      .then((data: UnitsData) => setUnits(data.units))
      .catch(() => {
        // Fallback data if file doesn't exist
        setUnits([
          {
            id: "unit-1",
            title: "Pattern Basics",
            questions: [
              { 
                id: "q1", 
                type: "multiple-choice", 
                question: "Which seam is strongest for denim?", 
                options: ["Plain", "Felled", "Butted", "Zigzag"], 
                correct: 1 
              },
              { 
                id: "q2", 
                type: "free-response", 
                question: "Describe why laser nesting reduces fabric waste." 
              }
            ]
          }
        ])
      })

    // Load progress from localStorage
    const savedProgress = localStorage.getItem('teaching-progress')
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress))
    }
  }, [])

  useEffect(() => {
    // Save progress to localStorage
    localStorage.setItem('teaching-progress', JSON.stringify(progress))
  }, [progress])

  const startUnit = (unit: Unit) => {
    setCurrentUnit(unit)
    setCurrentQuestionIndex(0)
    setShowResults(false)
    setAnswers({})
  }

  const answerQuestion = (questionId: string, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const nextQuestion = () => {
    if (currentUnit && currentQuestionIndex < currentUnit.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    } else {
      // Finished unit
      setShowResults(true)
      if (currentUnit) {
        setProgress(prev => ({ ...prev, [currentUnit.id]: true }))
      }
    }
  }

  const resetUnit = () => {
    setCurrentUnit(null)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setShowResults(false)
  }

  const calculateScore = () => {
    if (!currentUnit) return 0
    let correct = 0
    let total = 0
    
    currentUnit.questions.forEach(question => {
      if (question.type === 'multiple-choice' && question.correct !== undefined) {
        total++
        if (answers[question.id] === question.correct) {
          correct++
        }
      }
    })
    
    return total > 0 ? Math.round((correct / total) * 100) : 0
  }

  const getProgressPercentage = () => {
    const completedUnits = Object.values(progress).filter(Boolean).length
    return units.length > 0 ? Math.round((completedUnits / units.length) * 100) : 0
  }

  if (currentUnit && !showResults) {
    const question = currentUnit.questions[currentQuestionIndex]
    const progressPercent = Math.round(((currentQuestionIndex + 1) / currentUnit.questions.length) * 100)

    return (
      <div className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <button 
              onClick={resetUnit}
              className="text-brand-yellow-600 hover:text-brand-yellow-700 font-medium mb-4"
            >
              ← Back to Units
            </button>
            <h1 className="text-3xl font-bold mb-2 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
              {currentUnit.title}
            </h1>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div 
                className="bg-brand-yellow h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          <Card>
            <CardBody className="p-8">
              <h2 className="text-xl font-semibold mb-6 text-gray-900">
                Question {currentQuestionIndex + 1} of {currentUnit.questions.length}
              </h2>
              
              <p className="text-lg text-gray-700 mb-6">{question.question}</p>
              
              {question.type === 'multiple-choice' && question.options && (
                <div className="space-y-3 mb-8">
                  {question.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => answerQuestion(question.id, index)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        answers[question.id] === index
                          ? 'border-brand-yellow-600 bg-brand-yellow-50'
                          : 'border-gray-300 hover:border-brand-yellow-300 hover:bg-brand-yellow-50'
                      } focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
              
              {question.type === 'free-response' && (
                <div className="mb-8">
                  <textarea
                    value={answers[question.id] || ''}
                    onChange={(e) => answerQuestion(question.id, e.target.value)}
                    placeholder="Type your answer here..."
                    className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:border-brand-yellow-600"
                    rows={4}
                  />
                </div>
              )}
              
              <button
                onClick={nextQuestion}
                disabled={answers[question.id] === undefined || answers[question.id] === ''}
                className="bg-brand-yellow text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-brand-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
              >
                {currentQuestionIndex < currentUnit.questions.length - 1 ? 'Next Question' : 'Finish Unit'}
              </button>
            </CardBody>
          </Card>
        </div>
      </div>
    )
  }

  if (showResults && currentUnit) {
    const score = calculateScore()
    
    return (
      <div className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card>
            <CardBody className="p-8 text-center">
              <h1 className="text-3xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Unit Complete!
              </h1>
              <div className="text-6xl font-bold text-brand-yellow-600 mb-4">
                {score}%
              </div>
              <p className="text-lg text-gray-600 mb-8">
                You've completed {currentUnit.title}
              </p>
              <div className="space-x-4">
                <button
                  onClick={resetUnit}
                  className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
                >
                  Back to Units
                </button>
                <button
                  onClick={() => startUnit(currentUnit)}
                  className="bg-brand-yellow text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
                >
                  Try Again
                </button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="Pattern Making Lessons"
          subtitle="Interactive practice exercises for digital pattern drafting. Learn at your own pace."
        />
        
        <div className="max-w-4xl mx-auto">
          {/* Overall Progress */}
          <div className="mb-12">
            <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Progress</h3>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div 
                  className="bg-brand-yellow h-3 rounded-full transition-all duration-300"
                  style={{ width: `${getProgressPercentage()}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600">
                {Object.values(progress).filter(Boolean).length} of {units.length} units completed ({getProgressPercentage()}%)
              </p>
            </div>
          </div>
          
          {/* Units */}
          <div className="grid md:grid-cols-2 gap-6">
            {units.map((unit) => (
              <Card key={unit.id}>
                <CardBody>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{unit.title}</h3>
                    {progress[unit.id] && (
                      <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">
                        ✓ Complete
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">
                    {unit.questions.length} questions
                  </p>
                  <button
                    onClick={() => startUnit(unit)}
                    className="bg-brand-yellow text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
                  >
                    {progress[unit.id] ? 'Review' : 'Start'} Unit
                  </button>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}