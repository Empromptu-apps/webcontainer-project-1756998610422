import React from 'react'
import { X, Star, TrendingUp, Award, CheckCircle, AlertCircle, User, Building } from 'lucide-react'

function CandidateModal({ candidate, onClose }) {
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

  const getProgressBarColor = (score) => {
    if (score >= 90) return 'bg-green-500'
    if (score >= 80) return 'bg-blue-500'
    if (score >= 70) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {candidate.name}
              </h2>
              <div className="flex items-center text-gray-600 dark:text-gray-400 mt-1">
                <Building className="h-4 w-4 mr-2" />
                {candidate.currentTitle} at {candidate.currentCompany}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="h-6 w-6 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Overall Score */}
          <div className="mb-8">
            <div className="text-center mb-6">
              <div className={`inline-flex items-center px-6 py-3 rounded-2xl text-2xl font-bold ${getScoreBgColor(candidate.jobtizeScore)}`}>
                <Star className={`h-6 w-6 mr-2 ${getScoreColor(candidate.jobtizeScore)}`} />
                <span className={getScoreColor(candidate.jobtizeScore)}>
                  {candidate.jobtizeScore}/100
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Overall Jobtize Score
              </p>
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Technical Score */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="font-medium text-gray-900 dark:text-white">Technical Score</span>
                  </div>
                  <span className={`text-xl font-bold ${getScoreColor(candidate.technicalScore)}`}>
                    {candidate.technicalScore}/100
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getProgressBarColor(candidate.technicalScore)}`}
                    style={{ width: `${candidate.technicalScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Cultural Fit Score */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Award className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-2" />
                    <span className="font-medium text-gray-900 dark:text-white">Cultural Fit Score</span>
                  </div>
                  <span className={`text-xl font-bold ${getScoreColor(candidate.culturalScore)}`}>
                    {candidate.culturalScore}/100
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getProgressBarColor(candidate.culturalScore)}`}
                    style={{ width: `${candidate.culturalScore}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Strong Points */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Strong Points</h3>
            </div>
            <div className="space-y-3">
              {candidate.strongPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-gray-700 dark:text-gray-300">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Points of Improvement */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Points of Improvement</h3>
            </div>
            <div className="space-y-3">
              {candidate.improvementPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                  <p className="text-gray-700 dark:text-gray-300">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button className="btn-primary flex-1">
              Shortlist Candidate
            </button>
            <button className="btn-secondary flex-1">
              Schedule Interview
            </button>
            <button className="btn-secondary">
              Share Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CandidateModal
