import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, FileText, Briefcase, MapPin, Users, Calendar } from 'lucide-react'

function AddRole() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    description: '',
    requirements: '',
    jobDescriptionFile: null
  })
  const [dragActive, setDragActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    if (file.type === 'application/pdf' || file.type === 'text/plain' || file.name.endsWith('.docx')) {
      setFormData(prev => ({
        ...prev,
        jobDescriptionFile: file
      }))
    } else {
      alert('Please upload a PDF, TXT, or DOCX file')
    }
  }

  const processJobDescription = async (file) => {
    if (!file) return

    setLoading(true)
    setUploadProgress(20)

    try {
      // Convert file to base64 for API
      const reader = new FileReader()
      reader.onload = async (e) => {
        const fileContent = e.target.result
        
        setUploadProgress(40)

        // Upload job description to API for processing
        const response = await fetch('https://builder.empromptu.ai/api_tools/input_data', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer 897a772d8fe05b1fb114fddc98b0b434',
            'X-Generated-App-ID': '83f0a6f4-4a0c-4482-9fc5-22d5f150b07c',
            'X-Usage-Key': 'a64a3fc930927d9d93319eb82d587de0'
          },
          body: JSON.stringify({
            created_object_name: 'job_description',
            data_type: 'files',
            input_data: [fileContent]
          })
        })

        setUploadProgress(60)

        if (response.ok) {
          // Extract key information from job description
          const extractResponse = await fetch('https://builder.empromptu.ai/api_tools/apply_prompt', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer 897a772d8fe05b1fb114fddc98b0b434',
              'X-Generated-App-ID': '83f0a6f4-4a0c-4482-9fc5-22d5f150b07c',
              'X-Usage-Key': 'a64a3fc930927d9d93319eb82d587de0'
            },
            body: JSON.stringify({
              created_object_names: ['extracted_job_info'],
              prompt_string: 'Extract the job title, department, location, key requirements, and job description from this job posting: {job_description}. Format as JSON with fields: title, department, location, requirements, description.',
              inputs: [
                {
                  input_object_name: 'job_description',
                  mode: 'combine_events'
                }
              ]
            })
          })

          setUploadProgress(80)

          if (extractResponse.ok) {
            // Get the extracted information
            const dataResponse = await fetch('https://builder.empromptu.ai/api_tools/return_data', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer 897a772d8fe05b1fb114fddc98b0b434',
                'X-Generated-App-ID': '83f0a6f4-4a0c-4482-9fc5-22d5f150b07c',
                'X-Usage-Key': 'a64a3fc930927d9d93319eb82d587de0'
              },
              body: JSON.stringify({
                object_name: 'extracted_job_info',
                return_type: 'pretty_text'
              })
            })

            if (dataResponse.ok) {
              const result = await dataResponse.json()
              try {
                const jobInfo = JSON.parse(result.value)
                setFormData(prev => ({
                  ...prev,
                  title: jobInfo.title || prev.title,
                  department: jobInfo.department || prev.department,
                  location: jobInfo.location || prev.location,
                  requirements: jobInfo.requirements || prev.requirements,
                  description: jobInfo.description || prev.description
                }))
              } catch (parseError) {
                console.error('Error parsing extracted job info:', parseError)
              }
            }
          }
        }

        setUploadProgress(100)
        setTimeout(() => {
          setUploadProgress(0)
          setLoading(false)
        }, 500)
      }
      
      reader.readAsDataURL(file)
    } catch (error) {
      console.error('Error processing job description:', error)
      setLoading(false)
      setUploadProgress(0)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Process job description file if uploaded
      if (formData.jobDescriptionFile) {
        await processJobDescription(formData.jobDescriptionFile)
      }

      // In a real app, this would save to your backend
      console.log('Creating role:', formData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Navigate back to roles list
      navigate('/roles')
    } catch (error) {
      console.error('Error creating role:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Role</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Create a new job opening and start receiving AI-analyzed candidates
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: File Upload */}
        <div className="card p-6">
          <div className="flex items-center mb-4">
            <div className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-full mr-3">
              <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">1</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Upload Job Description (Optional)</h2>
          </div>
          
          <div
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              dragActive
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
                : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 dark:hover:border-primary-500'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".pdf,.txt,.docx"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="space-y-4">
              <div className="flex justify-center">
                <Upload className="h-12 w-12 text-gray-400" />
              </div>
              
              {formData.jobDescriptionFile ? (
                <div className="flex items-center justify-center space-x-2">
                  <FileText className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formData.jobDescriptionFile.name}
                  </span>
                </div>
              ) : (
                <>
                  <div>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      Drop your job description here
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      or click to browse files
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Supports PDF, TXT, and DOCX files
                  </p>
                </>
              )}
            </div>
            
            {loading && uploadProgress > 0 && (
              <div className="mt-4">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Processing job description... {uploadProgress}%
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Step 2: Basic Information */}
        <div className="card p-6">
          <div className="flex items-center mb-6">
            <div className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-full mr-3">
              <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">2</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Basic Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Briefcase className="h-4 w-4 inline mr-2" />
                Job Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="input-field"
                placeholder="e.g., Senior React Developer"
                value={formData.title}
                onChange={handleInputChange}
              />
            </div>
            
            <div>
              <label htmlFor="department" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Users className="h-4 w-4 inline mr-2" />
                Department *
              </label>
              <select
                id="department"
                name="department"
                required
                className="input-field"
                value={formData.department}
                onChange={handleInputChange}
              >
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="Product">Product</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Analytics">Analytics</option>
                <option value="Operations">Operations</option>
                <option value="HR">Human Resources</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <MapPin className="h-4 w-4 inline mr-2" />
                Location *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                required
                className="input-field"
                placeholder="e.g., San Francisco, CA or Remote"
                value={formData.location}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Step 3: Job Details */}
        <div className="card p-6">
          <div className="flex items-center mb-6">
            <div className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-full mr-3">
              <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">3</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Job Details</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Job Description *
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={6}
                className="input-field"
                placeholder="Describe the role, responsibilities, and what the candidate will be working on..."
                value={formData.description}
                onChange={handleInputChange}
              />
            </div>
            
            <div>
              <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Requirements & Qualifications *
              </label>
              <textarea
                id="requirements"
                name="requirements"
                required
                rows={6}
                className="input-field"
                placeholder="List the required skills, experience, and qualifications..."
                value={formData.requirements}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/roles')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Creating Role...</span>
              </>
            ) : (
              <>
                <Calendar className="h-5 w-5" />
                <span>Create Role</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddRole
