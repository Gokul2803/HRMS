import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Clock,
  FileText,
  DollarSign,
  Building2,
  Settings,
  ChevronLeft,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Mark Attendance", href: "/mark-attendance", icon: Clock },
    { name: "Daily Reports", href: "/daily-reports", icon: FileText },
    { name: "Allowance", href: "/allowance", icon: DollarSign },
    { name: "Add School", href: "/add-school", icon: Building2 },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(href);
  };

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-0"
      } bg-white shadow-lg transition-all duration-300 ease-in-out overflow-hidden`}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-800">AMS</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive(item.href)
                    ? "bg-primary-50 text-primary-600 border-r-2 border-primary-500"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center">
            © 2024 Attendance Management System
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
