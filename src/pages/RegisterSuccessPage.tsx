import { useLocation, Link } from "react-router-dom";

export default function RegisterSuccessPage() {
  const location = useLocation();
  const message = location.state?.message || "Registration successful! Please check your email for verification.";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4 text-green-600">Success!</h1>
        <p className="text-gray-700 mb-6">{message}</p>
        <Link to="/login" className="text-blue-600 hover:underline">
          Go to Login
        </Link>
      </div>
    </div>
  );
}