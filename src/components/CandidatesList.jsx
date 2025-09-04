import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, TrendingUp, User, Award, AlertCircle } from 'lucide-react'
import CandidateModal from './CandidateModal'

function CandidatesList() {
  const { roleId } = useParams()
  const [role, setRole] = useState(null)
  const [candidates, setCandidates] = useState([])
  const [selectedCandidate, setSelectedCandidate] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to fetch role and candidates
    const fetchData = async () => {
      try {
        // Mock role data
        const mockRole = {
          id: parseInt(roleId),
          title: 'Senior React Developer',
          department: 'Engineering',
          location: 'San Francisco, CA'
        }

        // Mock candidates data sorted by Jobtize Score
        const mockCandidates = [
          {
            id: 1,
            name: 'Sarah Chen',
            jobtizeScore: 92,
            technicalScore: 95,
            culturalScore: 89,
            currentCompany: 'Google',
            currentTitle: 'Senior Frontend Engineer',
            strongPoints: [
              'Expert in React ecosystem and modern JavaScript',
              'Strong experience with distributed systems',
              'Excellent collaborative communication style',
              'Proven track record of mentoring junior developers',
              'Deep understanding of performance optimization'
            ],
            improvementPoints: [
              'Limited experience with backend technologies',
              'Could benefit from more exposure to DevOps practices'
            ]
          },
          {
            id: 2,
            name: 'Michael Rodriguez',
            jobtizeScore: 88,
            technicalScore: 90,
            culturalScore: 86,
            currentCompany: 'Meta',
            currentTitle: 'Software Engineer',
            strongPoints: [
              'Strong full-stack development skills',
              'Experience with large-scale applications',
              'Good problem-solving abilities',
              'Active in open-source community'
            ],
            improvementPoints: [
              'Could improve technical documentation skills',
              'Limited leadership experience',
              'Needs more experience with testing frameworks'
            ]
          },
          {
            id: 3,
            name: 'Emily Johnson',
            jobtizeScore: 85,
            technicalScore: 82,
            culturalScore: 88,
            currentCompany: 'Airbnb',
            currentTitle: 'Frontend Developer',
            strongPoints: [
              'Excellent UI/UX sensibilities',
              'Strong attention to detail',
              'Good cross-functional collaboration',
              'Experience with accessibility standards'
            ],
            improvementPoints: [
              'Limited experience with complex state management',
              'Could benefit from more backend exposure'
            ]
          },
          {
            id: 4,
            name: 'David Kim',
            jobtizeScore: 81,
            technicalScore: 85,
            culturalScore: 77,
            currentCompany: 'Stripe',
            currentTitle: 'Software Engineer',
            strongPoints: [
              'Strong algorithmic thinking',
              'Experience with financial systems',
              'Good code quality practices'
            ],
            improvementPoints: [
              'Could improve communication skills',
              'Limited experience with team leadership',
              'Needs more experience with modern frontend frameworks'
            ]
          },
          {
            id: 5,
            name: 'Lisa Wang',
            jobtizeScore: 78,
            technicalScore: 80,
            culturalScore: 76,
            currentCompany: 'Netflix',
            currentTitle: 'Junior Developer',
            strongPoints: [
              'Quick learner with strong fundamentals',
              'Good debugging skills',
              'Enthusiastic about new technologies'
            ],
            improvementPoints: [
              'Limited senior-level experience',
              'Could improve system design skills',
              'Needs more experience with production systems'
            ]
          }
        ]

        setRole(mockRole)
        setCandidates(mockCandidates)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [roleId])

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400'
    if (score >= 80) return 'text-blue-600 dark:text-blue-400'
    if (score >= 70) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getScoreBgColor = (score) => {
    if (score >= 90) return 'bg-green-100 dark:bg-green-900/20'
    if (score >= 80) return 'bg-blue-100 dark:bg-blue-900/20'
    if (score >= 70) return 'bg-yellow-100 dark:bg-yellow-900/20'
    return 'bg-red-100 dark:bg-red-900/20'
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-8"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="card p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                  </div>
                  <div className="h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/roles"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to All Roles
        </Link>
        
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Candidates for {role?.title}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {role?.department} • {role?.location} • {candidates.length} candidates
          </p>
        </div>
      </div>

      {/* Candidates List */}
      <div className="space-y-4">
        {candidates.map((candidate) => (
          <div
            key={candidate.id}
            className="card p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
            onClick={() => setSelectedCandidate(candidate)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {candidate.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {candidate.currentTitle} at {candidate.currentCompany}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreBgColor(candidate.jobtizeScore)}`}>
                    <Star className={`h-4 w-4 mr-1 ${getScoreColor(candidate.jobtizeScore)}`} />
                    <span className={getScoreColor(candidate.jobtizeScore)}>
                      {candidate.jobtizeScore}/100
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Jobtize Score
                  </p>
                </div>
                
                <div className="flex flex-col space-y-1">
                  <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Tech: {candidate.technicalScore}
                  </div>
                  <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                    <Award className="h-3 w-3 mr-1" />
                    Culture: {candidate.culturalScore}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Preview of strong points */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-start space-x-2">
                <Star className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                  {candidate.strongPoints[0]}
                </p>
              </div>
              <button className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium mt-2">
                Click to view full profile →
              </button>
            </div>
          </div>
        ))}
      </div>

      {candidates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-600 mb-4">
            <User className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No candidates yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Candidates will appear here once they apply for this role.
          </p>
        </div>
      )}

      {/* Candidate Detail Modal */}
      {selectedCandidate && (
        <CandidateModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  )
}

export default CandidatesList
