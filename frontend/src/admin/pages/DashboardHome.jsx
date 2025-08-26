import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Megaphone, 
  FileText, 
  TrendingUp, 
  Calendar, 
  Clock,
  Plus,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import useAnnouncementsStore from '../../store/announcementsStore';
import useStaffStore from '../../store/staffStore';
import useFoodApplicationsStore from '../../store/foodApplicationsStore';

const DashboardHome = () => {
  const { announcements } = useAnnouncementsStore();
  const { staff } = useStaffStore();
  const { applications } = useFoodApplicationsStore();
  
  const [recentAnnouncements, setRecentAnnouncements] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [stats, setStats] = useState({
    totalAnnouncements: 0,
    activeAnnouncements: 0,
    totalStaff: 0,
    totalApplications: 0,
    pendingApplications: 0
  });

  useEffect(() => {
    // Calculate statistics
    const currentDate = new Date();
    const activeAnnouncements = announcements.filter(
      announcement => new Date(announcement.expiryDate) > currentDate
    );
    
    const pendingApplications = applications.filter(
      app => app.status === 'pending'
    );

    setStats({
      totalAnnouncements: announcements.length,
      activeAnnouncements: activeAnnouncements.length,
      totalStaff: staff.length,
      totalApplications: applications.length,
      pendingApplications: pendingApplications.length
    });

    // Get recent announcements (last 5)
    setRecentAnnouncements(announcements.slice(0, 5));
    
    // Get recent applications (last 5)
    setRecentApplications(applications.slice(0, 5));
  }, [announcements, staff, applications]);

  const StatCard = ({ title, value, icon: Icon, color, change }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-2 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  const QuickActionCard = ({ title, description, icon: Icon, color, onClick }) => (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer hover:scale-105"
      onClick={onClick}
    >
      <div className={`p-3 rounded-full ${color} w-fit mb-4`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your school management system.</p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Announcements"
            value={stats.totalAnnouncements}
            icon={Megaphone}
            color="bg-blue-500"
            change={12}
          />
          <StatCard
            title="Active Announcements"
            value={stats.activeAnnouncements}
            icon={Clock}
            color="bg-green-500"
            change={8}
          />
          <StatCard
            title="Staff Members"
            value={stats.totalStaff}
            icon={Users}
            color="bg-purple-500"
            change={5}
          />
          <StatCard
            title="Pending Applications"
            value={stats.pendingApplications}
            icon={FileText}
            color="bg-orange-500"
            change={-3}
          />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <QuickActionCard
              title="Add Announcement"
              description="Create a new announcement for students and parents"
              icon={Plus}
              color="bg-blue-500"
              onClick={() => window.location.href = '/admin/announcements'}
            />
            <QuickActionCard
              title="Add Staff Member"
              description="Add a new staff member to the directory"
              icon={Users}
              color="bg-purple-500"
              onClick={() => window.location.href = '/admin/staff'}
            />
            <QuickActionCard
              title="View Applications"
              description="Review food delivery applications"
              icon={FileText}
              color="bg-orange-500"
              onClick={() => window.location.href = '/admin/food-applications'}
            />
            <QuickActionCard
              title="System Settings"
              description="Configure system preferences and settings"
              icon={Edit}
              color="bg-gray-500"
              onClick={() => window.location.href = '/admin/settings'}
            />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Announcements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Announcements</h3>
            </div>
            <div className="p-6">
              {recentAnnouncements.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No announcements yet</p>
              ) : (
                <div className="space-y-4">
                  {recentAnnouncements.map((announcement) => (
                    <div key={announcement._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 line-clamp-1">{announcement.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Expires: {new Date(announcement.expiryDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-6">
                <button 
                  onClick={() => window.location.href = '/admin/announcements'}
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  View All Announcements
                </button>
              </div>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Applications</h3>
            </div>
            <div className="p-6">
              {recentApplications.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No applications yet</p>
              ) : (
                <div className="space-y-4">
                  {recentApplications.map((application) => (
                    <div key={application._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{application.studentName}</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Status: <span className={`font-medium ${application.status === 'pending' ? 'text-orange-600' : 'text-green-600'}`}>
                            {application.status}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-6">
                <button 
                  onClick={() => window.location.href = '/admin/food-applications'}
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  View All Applications
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">System Health</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-medium text-gray-900">System Status</h4>
                <p className="text-green-600 text-sm mt-1">All Systems Operational</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900">Last Backup</h4>
                <p className="text-gray-600 text-sm mt-1">2 hours ago</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-medium text-gray-900">Uptime</h4>
                <p className="text-gray-600 text-sm mt-1">99.9%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome; 