import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
  Calendar, Users, Trophy, Bell, Clock, MapPin, ChevronRight,
  TrendingUp, Activity, Home, Search, Filter, Star, CheckCircle,
  X, Loader, BookmarkPlus, Share2, Download, Menu
} from 'lucide-react';
import { useAuth } from '../Context/userStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Data states
  const [dashboardData, setDashboardData] = useState({
    stats: { registeredEvents: 0, upcomingEvents: 0, joinedClubs: 0, earnedPoints: 0 },
    upcomingEvents: [],
    myRegistrations: [],
    myClubs: [],
    recommendations: []
  });

  const [loading, setLoading] = useState({
    dashboard: false,
    action: false
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Check authentication
  useEffect(() => {
    if (!user || user.role !== 'student') {
      toast.error('Access denied. Student access required.');
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [user, navigate]);

  // API request helper
  const apiRequest = async (endpoint, options = {}) => {
    try {
      const response = await axios({
        url: `${API_BASE_URL}${endpoint}`,
        withCredentials: true,
        ...options,
      });
      return response.data;
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw new Error(error.response?.data?.message || `Server error: ${error.message}`);
    }
  };

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    setLoading((prev) => ({ ...prev, dashboard: true }));
    try {
      const data = await apiRequest('/student/dashboard');
      setDashboardData(data);
    } catch (error) {
      console.error('Dashboard fetch error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading((prev) => ({ ...prev, dashboard: false }));
    }
  };

  // Register for event
  const handleRegister = async (eventId) => {
    setLoading((prev) => ({ ...prev, action: true }));
    try {
      await apiRequest(`/events/${eventId}/register`, { method: 'POST' });
      toast.success('Successfully registered for event!');
      fetchDashboardData();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  };

  // Stats cards
  const stats = [
    {
      title: 'Registered Events',
      value: dashboardData.stats.registeredEvents,
      icon: Calendar,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Upcoming Events',
      value: dashboardData.stats.upcomingEvents,
      icon: Clock,
      color: 'bg-green-500',
      change: '+8%'
    },
    {
      title: 'Clubs Joined',
      value: dashboardData.stats.joinedClubs,
      icon: Users,
      color: 'bg-purple-500',
      change: '+5%'
    },
    {
      title: 'Points Earned',
      value: dashboardData.stats.earnedPoints,
      icon: Trophy,
      color: 'bg-yellow-500',
      change: '+15%'
    }
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={24} />
                </div>
                <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Upcoming Hackathons & Events */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Upcoming Hackathons & Events</h2>
            <p className="text-sm text-gray-600 mt-1">Browse and enroll in hackathons</p>
          </div>
          <Link to="/events" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
            View All <ChevronRight size={20} />
          </Link>
        </div>

        {loading.dashboard ? (
          <div className="flex justify-center py-8">
            <Loader className="animate-spin text-blue-600" size={32} />
          </div>
        ) : dashboardData.upcomingEvents.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No upcoming events</p>
        ) : (
          <div className="space-y-4">
            {dashboardData.upcomingEvents.slice(0, 5).map((event) => (
              <div
                key={event._id}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors cursor-pointer"
                onClick={() => navigate(`/events/${event._id}`)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{event.name}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        {event.venue || 'TBA'}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        {event.registeredCount || 0} registered
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRegister(event._id);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    {event.eventType === 'Hackathon' ? 'Enroll Now' : 'Register'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My Clubs */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">My Clubs</h2>
          <Link to="/clubs" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
            Explore <ChevronRight size={20} />
          </Link>
        </div>

        {dashboardData.myClubs.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No clubs joined yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dashboardData.myClubs.map((club) => (
              <div
                key={club._id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate(`/clubs/${club._id}`)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    {club.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{club.name}</h3>
                    <p className="text-sm text-gray-600">{club.memberCount || 0} members</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{club.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white shadow-lg transition-all duration-300 fixed h-screen`}>
        <div className="p-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg mb-4"
          >
            <Menu size={24} />
          </button>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Home size={20} />
              {sidebarOpen && <span>Dashboard</span>}
            </button>
            <Link
              to="/events"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700"
            >
              <Calendar size={20} />
              {sidebarOpen && <span>Events</span>}
            </Link>
            <Link
              to="/clubs"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700"
            >
              <Users size={20} />
              {sidebarOpen && <span>Clubs</span>}
            </Link>
            <Link
              to="/profile"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700"
            >
              <Activity size={20} />
              {sidebarOpen && <span>Profile</span>}
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} p-8 transition-all duration-300`}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Welcome back, {user?.name || 'Student'}!
            </h1>
            <p className="text-gray-600">Here's what's happening with your activities</p>
          </div>

          {/* Dashboard Content */}
          {renderDashboard()}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
