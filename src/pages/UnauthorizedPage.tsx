import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function UnauthorizedPage() {
  const { user } = useAuthStore();
  const redirectToDashboard = user?.role ? `/${user.role.toLowerCase()}/dashboard` : "/login";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-4 text-red-600">Access Denied</h1>
        <p className="text-gray-700 mb-6">
          You do not have the necessary permissions to view this page.
        </p>
        <Link
          to={redirectToDashboard}
          className="text-blue-600 hover:underline font-medium"
        >
          Go to your Dashboard or Login
        </Link>
      </div>
    </div>
  );
}