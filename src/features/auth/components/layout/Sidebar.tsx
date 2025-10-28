import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../../../../store/authStore";
import { cn } from "../../../../lib/utils";

interface SidebarLink {
  name: string;
  href: string;
  icon: React.ReactNode; // Placeholder for actual icons
  roles: string[]; // Roles that can see this link
}

const navLinks: SidebarLink[] = [
  {
    name: "Dashboard",
    href: "/doctor/dashboard",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
      </svg>
    ),
    roles: ["PATIENT", "DOCTOR", "RECEPTIONIST", "HOSPITAL_ADMIN", "ADMIN"],
  },
  {
    name: "Profile",
    href: "/profile",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
      </svg>
    ),
    roles: ["PATIENT", "DOCTOR", "RECEPTIONIST", "HOSPITAL_ADMIN", "ADMIN"],
  },
  {
    name: "Appointments",
    href: "/doctor/appointments",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>
    ),
    roles: ["PATIENT", "DOCTOR", "RECEPTIONIST"],
  },
  {
    name: "Consultations",
    href: "/consultations",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
      </svg>
    ),
    roles: ["PATIENT", "DOCTOR"],
  },
  {
    name: "Patients",
    href: "/doctor/patients",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm-6-9a4 4 11-8 0 4 4 0 018 0z"></path>
      </svg>
    ),
    roles: ["DOCTOR", "RECEPTIONIST", "HOSPITAL_ADMIN"],
  },
  {
    name: "prescriptions",
    href: "/doctor/prescriptions",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm-6-9a4 4 11-8 0 4 4 0 018 0z"></path>
      </svg>
    ),
    roles: ["DOCTOR", "RECEPTIONIST", "HOSPITAL_ADMIN"],
  },
  {
    name: "messages",
    href: "/doctor/messages",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm-6-9a4 4 11-8 0 4 4 0 018 0z"></path>
      </svg>
    ),
    roles: ["DOCTOR", "RECEPTIONIST", "HOSPITAL_ADMIN"],
  },
  {
    name: "consultations",
    href: "/doctor/consultations",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm-6-9a4 4 11-8 0 4 4 0 018 0z"></path>
      </svg>
    ),
    roles: ["DOCTOR", "RECEPTIONIST", "HOSPITAL_ADMIN"],
  },
  {
    name: "Analytics",
    href: "/doctor/analytics",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path>
      </svg>
    ),
    roles: ["DOCTOR", "HOSPITAL_ADMIN", "ADMIN"],
  },
  {
    name: "drugs",
    href: "/doctor/drugs",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path>
      </svg>
    ),
    roles: ["DOCTOR", "HOSPITAL_ADMIN", "ADMIN"],
  },
  {
    name: "Payments",
    href: "/payments",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
      </svg>
    ),
    roles: ["RECEPTIONIST", "HOSPITAL_ADMIN", "ADMIN"],
  },
  {
    name: "Collaboration",
    href: "/collaboration",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
      </svg>
    ),
    roles: ["DOCTOR", "HOSPITAL_ADMIN"],
  },
  {
    name: "Hospital Mgmt",
    href: "/hospital-management",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
      </svg>
    ),
    roles: ["ADMIN"],
  },
  {
    name: "Staff Management",
    href: "/staff-management",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h2a2 2 0 002-2V7a2 2 0 00-2-2h-2m-4 12V5m0 12h-2a2 2 0 01-2-2v-2m4 2a2 2 0 002-2V9a2 2 0 00-2-2H7a2 2 0 00-2 2v7a2 2 0 002 2h2m0-12V5a2 2 0 012-2h2a2 2 0 012 2v2m-6 0h6"></path>
      </svg>
    ),
    roles: ["HOSPITAL_ADMIN", "ADMIN"],
  },
  {
    name: "Settings",
    href: "/doctor/settings",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      </svg>
    ),
    roles: ["PATIENT", "DOCTOR", "RECEPTIONIST", "HOSPITAL_ADMIN", "ADMIN"],
  },
];

export function Sidebar() {
  const { user } = useAuthStore();
  const location = useLocation();

  const userRole = user?.role;

  // Filter links based on user role
  const filteredLinks = navLinks.filter((link) =>
    link.roles.includes(userRole || "")
  );

  return (
    <aside className="w-64 bg-white h-full border-r border-gray-200 p-4 flex flex-col justify-between hidden md:block">
      {/* Top Section: Navigation Links */}
      <nav className="space-y-1">
        {filteredLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className={cn(
              "flex items-center space-x-3 p-3 rounded-md text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors",
              location.pathname.startsWith(link.href) &&
                link.href !== "/" // Handle root path separately if needed
                ? "bg-blue-50 text-blue-600 font-semibold"
                : ""
            )}
          >
            {link.icon}
            <span>{link.name}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom Section: Help/Support */}
      <div className="mt-8 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-2">Need Help?</p>
        <p className="text-sm text-gray-700 mb-4">
          Contact support for assistance
        </p>
        <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
          Get Support
        </button>
      </div>
    </aside>
  );
}