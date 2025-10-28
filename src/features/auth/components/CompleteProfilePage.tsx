import { CompleteProfileForm } from "../../../components/CompleteProfileForm";

export default function CompleteProfilePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg flex flex-col md:flex-row max-w-4xl w-full">
        {/* Left Side: Image */}
        <div className="md:w-1/2 bg-blue-500 p-8 rounded-t-lg md:rounded-l-lg md:rounded-tr-none flex items-center justify-center relative overflow-hidden">
          <img
            src="https://via.placeholder.com/600x400?text=Telemedicine+Rwanda" // Replace with actual asset
            alt="Telemedicine Rwanda"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="relative z-10 text-white text-center">
            <h2 className="text-3xl font-bold mb-2">TELEMEDICINE RWANDA</h2>
            <p className="text-lg">Connecting Care, Anywhere.</p>
          </div>
        </div>

        {/* Right Side: Complete Profile Form */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-center mb-2">
            Complete Your Profile
          </h1>
          <p className="text-center text-gray-600 mb-6">
            You've been invited! Please set up your account.
          </p>
          <CompleteProfileForm />
          <p className="text-center text-xs text-gray-500 mt-6">
            Powered by HealthTech Africa
          </p>
        </div>
      </div>
    </div>
  );
}