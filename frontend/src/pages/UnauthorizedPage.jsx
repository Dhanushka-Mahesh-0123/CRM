import React from "react";
import { Link } from "react-router";
import { ShieldX, Home, AlertTriangle } from "lucide-react";

const UnauthorizedPage = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        <div className="max-w-md mx-auto text-center">
          {/* Animated Icon */}
          <div className="mb-8 animate-bounce">
            <div className="inline-flex items-center justify-center w-24 h-24 mx-auto bg-red-500/20 rounded-full backdrop-blur-sm border border-red-500/30">
              <ShieldX className="w-12 h-12 text-red-400" strokeWidth={1.5} />
            </div>
          </div>

          {/* Error Code */}
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 text-xs font-medium text-red-300 bg-red-500/20 rounded-full border border-red-500/30 backdrop-blur-sm">
              <AlertTriangle className="w-3 h-3 mr-1" />
              Error 401
            </span>
          </div>

          {/* Main Title */}
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400">
              Access
            </span>
            <span className="block mt-2 text-white">
              Denied
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mb-8 text-lg text-gray-300 sm:text-xl">
            You don't have permission to access this resource. Please contact your administrator or return to the home page.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/"
              className="group inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg hover:from-blue-700 hover:to-blue-800 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
            >
              <Home className="w-4 h-4 mr-2 transition-transform group-hover:scale-110" />
              Back to Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="group inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-gray-300 bg-white/10 rounded-lg border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:text-white hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
            >
              Go Back
            </button>
          </div>

          {/* Help Text */}
          <div className="mt-12 p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
            <p className="text-sm text-gray-400">
              Need help? Contact our support team or check your permissions.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} - Tritcal International (pvt) Ltd. All rights reserved.
        </p>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default UnauthorizedPage;