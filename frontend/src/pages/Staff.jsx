import React, { useEffect, useState } from 'react';
import { Users, Search, Filter, Mail, Phone } from 'lucide-react';
import StaffCard from '../components/StaffCard';
import { staffService } from '../services/staffService';
import useStaffStore from '../store/staffStore';

const Staff = () => {
  const { staff, loading, error, setStaff, setLoading, setError } = useStaffStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const data = await staffService.getStaff();
      setStaff(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch staff members');
    } finally {
      setLoading(false);
    }
  };

  // Get unique departments for filter
  const departments = ['all', ...new Set(staff.map(member => member.department).filter(Boolean))];

  // Filter staff based on search and department
  const filteredStaff = staff.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (member.department && member.department.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDepartment = filterDepartment === 'all' || member.department === filterDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading staff members...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-4">Error loading staff</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchStaff}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Staff</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Meet our dedicated team of educators and professionals who are committed 
            to providing the best learning experience for our students.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search staff members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-600" />
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Staff List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredStaff.length === 0 ? (
            <div className="text-center py-16">
              <Users size={64} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {searchTerm || filterDepartment !== 'all' ? 'No matching staff members' : 'No staff members yet'}
              </h3>
              <p className="text-gray-500">
                {searchTerm || filterDepartment !== 'all' 
                  ? 'Try adjusting your search or filter criteria.'
                  : 'Check back later to meet our team members.'
                }
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  {filteredStaff.length} Staff Member{filteredStaff.length !== 1 ? 's' : ''}
                </h2>
                <p className="text-gray-600">
                  Showing {filteredStaff.length} staff member{filteredStaff.length !== 1 ? 's' : ''}
                  {searchTerm && ` matching "${searchTerm}"`}
                  {filterDepartment !== 'all' && ` from ${filterDepartment}`}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredStaff.map((member) => (
                  <StaffCard
                    key={member._id}
                    staff={member}
                    isAdmin={false}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Get in Touch
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Have questions or need to reach a specific staff member? 
            Our team is here to help and support you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Mail size={16} className="text-blue-500" />
              <span>info@school.edu.rw</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone size={16} className="text-blue-500" />
              <span>+250 788 123 456</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Staff; 