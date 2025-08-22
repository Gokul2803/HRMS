import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Clock,
  FileText,
  DollarSign,
  Building2,
  TrendingUp,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const Home: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalSchools: 0,
    totalAttendance: 0,
    totalDistance: 0,
    totalAllowance: 0,
  });

  useEffect(() => {
    // Mock data - replace with actual API calls
    setStats({
      totalSchools: 25,
      totalAttendance: 156,
      totalDistance: 1250,
      totalAllowance: 8500,
    });
  }, []);

  const quickActions = [
    {
      title: "Mark Attendance",
      description: "Record your daily attendance",
      icon: Clock,
      href: "/mark-attendance",
      color: "bg-blue-500",
      textColor: "text-blue-500",
    },
    {
      title: "View Reports",
      description: "Check your daily reports",
      icon: FileText,
      href: "/daily-reports",
      color: "bg-green-500",
      textColor: "text-green-500",
    },
    {
      title: "Claim Allowance",
      description: "Submit DA claims",
      icon: DollarSign,
      href: "/allowance",
      color: "bg-yellow-500",
      textColor: "text-yellow-500",
    },
    {
      title: "Add School",
      description: "Register new schools",
      icon: Building2,
      href: "/add-school",
      color: "bg-purple-500",
      textColor: "text-purple-500",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "attendance",
      message: "Marked attendance at ABC School",
      time: "2 hours ago",
      icon: Clock,
    },
    {
      id: 2,
      type: "allowance",
      message: "Submitted DA claim for ₹500",
      time: "1 day ago",
      icon: DollarSign,
    },
    {
      id: 3,
      type: "school",
      message: "Added new school: XYZ Academy",
      time: "2 days ago",
      icon: Building2,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-white/80 text-lg">
              Here's what's happening with your attendance today
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">
              {new Date().toLocaleDateString()}
            </p>
            <p className="text-white/80">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Schools</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalSchools}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Attendance Days
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalAttendance}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <MapPin className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Total Distance
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalDistance} km
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Total Allowance
              </p>
              <p className="text-2xl font-bold text-gray-900">
                ₹{stats.totalAllowance}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              to={action.href}
              className="card hover:shadow-xl transition-all duration-200 hover:-translate-y-1 cursor-pointer group"
            >
              <div className={`p-3 ${action.color} rounded-lg w-fit mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">
                {action.title}
              </h3>
              <p className="text-gray-600 text-sm">{action.description}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 text-primary-500 mr-2" />
            Recent Activities
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Icon className="w-4 h-4 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Calendar className="w-5 h-5 text-primary-500 mr-2" />
            Today's Schedule
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-800">
                  ABC School
                </span>
              </div>
              <span className="text-xs text-gray-500">9:00 AM</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-800">
                  XYZ Academy
                </span>
              </div>
              <span className="text-xs text-gray-500">2:00 PM</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-800">
                  Submit DA Claim
                </span>
              </div>
              <span className="text-xs text-gray-500">5:00 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
