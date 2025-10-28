import { Link } from "react-router-dom";
import { useAuthStore } from "../../../store/authStore";
import { Button } from "../../../components/ui/button";
// Assuming some icon components or placeholders for notifications, profile dropdown etc.

export function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-white shadow-sm h-16 flex items-center justify-between px-6 border-b border-gray-200">
      {/* Left section: Logo/App Name */}
      <div className="flex items-center">
        <Link to="/" className="text-xl font-bold text-gray-800">
          TeleMed
        </Link>
        <span className="ml-2 text-sm text-gray-500 hidden md:inline">Provider Portal</span>
      </div>

      {/* Right section: Search, Notifications, User Profile */}
      <div className="flex items-center space-x-4">
        {/* Search Bar Placeholder */}
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search patients, appointments, or records..."
            className="pl-10 pr-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>

        {/* Icons: Notifications, Messages (placeholders) */}
        <div className="relative">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
            </svg>
            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
              3
            </span>
          </button>
        </div>
        
        {/* User Profile Dropdown (simplified) */}
        <div className="flex items-center space-x-2">
          <div className="h-9 w-9 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
            {user?.email ? user.email[0].toUpperCase() : "U"}
          </div>
          <div className="hidden md:block">
            <span className="text-sm font-medium text-gray-800">
              Dr. {user?.email.split('@')[0]}
            </span>
            <span className="block text-xs text-gray-500">
              {user?.role}
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={logout}>
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
}