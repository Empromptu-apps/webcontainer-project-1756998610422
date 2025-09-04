import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Plus, MapPin, Calendar, Users } from 'lucide-react'

function RolesList() {
  const [roles, setRoles] = useState([])
  const [filteredRoles, setFilteredRoles] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to fetch all roles
    const fetchRoles = async () => {
      try {
        const mockRoles = [
          {
            id: 1,
            title: 'Senior React Developer',
            department: 'Engineering',
            location: 'San Francisco, CA',
            candidates: 15,
            dateOpened: '2024-01-15',
            status: 'active'
          },
          {
            id: 2,
            title: 'Product Manager',
            department: 'Product',
            location: 'New York, NY',
            candidates: 8,
            dateOpened: '2024-01-14',
            status: 'active'
          },
          {
            id: 3,
            title: 'UX Designer',
            department: 'Design',
            location: 'Remote',
            candidates: 12,
            dateOpened: '2024-01-13',
            status: 'active'
          },
          {
            id: 4,
            title: 'DevOps Engineer',
            department: 'Engineering',
            location: 'Austin, TX',
            candidates: 6,
            dateOpened: '2024-01-12',
            status: 'active'
          },
          {
            id: 5,
            title: 'Data Scientist',
            department: 'Analytics',
            location: 'Seattle, WA',
            candidates: 9,
            dateOpened: '2024-01-11',
            status: 'active'
          },
          {
            id: 6,
            title: 'Frontend Developer',
            department: 'Engineering',
            location: 'Los Angeles, CA',
            candidates: 11,
            dateOpened: '2024-01-10',
            status: 'active'
          },
          {
            id: 7,
            title: 'Marketing Manager',
            department: 'Marketing',
            location: 'Chicago, IL',
            candidates: 7,
            dateOpened: '2024-01-09',
            status: 'active'
          },
          {
            id: 8,
            title: 'Sales Representative',
            department: 'Sales',
            location: 'Miami, FL',
            candidates: 13,
            dateOpened: '2024-01-08',
            status: 'active'
          }
        ]
        setRoles(mockRoles)
        setFilteredRoles(mockRoles)
      } catch (error) {
        console.error('Error fetching roles:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRoles()
  }, [])

  useEffect(() => {
    let filtered = roles

    if (searchTerm) {
      filtered = filtered.filter(role =>
        role.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.location.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (departmentFilter) {
      filtered = filtered.filter(role => role.department === departmentFilter)
    }

    setFilteredRoles(filtered)
  }, [searchTerm, departmentFilter, roles])

  const departments = [...new Set(roles.map(role => role.department))]

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="card p-6">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">All Roles</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage all your open positions and track candidate progress
          </p>
        </div>
        <Link
          to="/add-role"
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="h-5 w-5" />
          <span>Add New Role</span>
        </Link>
      </div>

      {/* Search and Filter */}
      <div className="card p-6 mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search roles by title, department, or location..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              className="input-field pl-10 pr-8"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredRoles.length} of {roles.length} roles
        </p>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRoles.map((role) => (
          <div key={role.id} className="card p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                {role.title}
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                {role.status}
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <Filter className="h-4 w-4 mr-2" />
                {role.department}
              </div>
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <MapPin className="h-4 w-4 mr-2" />
                {role.location}
              </div>
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <Users className="h-4 w-4 mr-2" />
                {role.candidates} candidates
              </div>
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <Calendar className="h-4 w-4 mr-2" />
                Opened {new Date(role.dateOpened).toLocaleDateString()}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Link
                to={`/roles/${role.id}/candidates`}
                className="flex-1 btn-primary text-center text-sm py-2"
              >
                View Candidates
              </Link>
              <button className="btn-secondary text-sm py-2 px-4">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredRoles.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-600 mb-4">
            <Briefcase className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No roles found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {searchTerm || departmentFilter
              ? 'Try adjusting your search or filter criteria.'
              : 'Get started by creating your first role.'}
          </p>
          <Link to="/add-role" className="btn-primary">
            Add New Role
          </Link>
        </div>
      )}
    </div>
  )
}

export default RolesList
