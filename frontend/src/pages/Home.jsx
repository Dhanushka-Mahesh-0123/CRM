import React from "react";
import { Link } from "react-router";
import { Users, Building2, ArrowRight, Zap, Shield, Globe } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Tritcal International(Pvt) Ltd.</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/dm" className="text-gray-300 hover:text-white transition-colors">404 Page Not Found</a>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <main className="px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Welcome Badge */}
            <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-medium text-blue-300 bg-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <Zap className="w-4 h-4 mr-2" />
              Welcome to Tritcal International(PVT) Ltd.
            </div>

            {/* Main Heading */}
            {/* <h1 className="mb-6 text-5xl font-bold text-white sm:text-6xl lg:text-7xl">
              <span className="block">Your Gateway to</span>
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400">
                Digital Excellence
              </span>
            </h1> */}

            {/* Subtitle */}
            {/* <p className="mb-12 text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Experience seamless access to our comprehensive platform designed for both customers and employees. 
              Choose your path and unlock powerful tools tailored to your needs.
            </p> */}

            {/* Login Cards */}
            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto mb-16">
              {/* Customer Login Card */}
              <Link
                to="/customer-login"
                className="group relative p-8 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-white">Customer</h3>
                  <p className="mb-6 text-gray-300 leading-relaxed">
                    Access your account, manage profile, create project, and create features(Customer-0).
                  </p>
                  <div className="flex items-center justify-center text-blue-400 group-hover:text-blue-300 transition-colors">
                    <span className="mr-2 font-medium">Continue as Customer</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>

              {/* Employee Login Card */}
              <Link
                to="/employee-login"
                className="group relative p-8 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-white">Employee</h3>
                  <p className="mb-6 text-gray-300 leading-relaxed">
                    Access internal tools, manage projects, profile, assign tasks, and manage staff users(Admin-1, Developer-2,Manager-3,HR-4).
                  </p>
                  <div className="flex items-center justify-center text-purple-400 group-hover:text-purple-300 transition-colors">
                    <span className="mr-2 font-medium">Continue as Employee</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </div>

            {/* Features Section */}
            {/* <div id="features" className="mt-24">
              <h2 className="mb-12 text-3xl font-bold text-white">Why Choose Tritcal?</h2>
              <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
                <div className="p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <Shield className="w-12 h-12 mx-auto mb-4 text-green-400" />
                  <h3 className="mb-3 text-xl font-semibold text-white">Secure & Reliable</h3>
                  <p className="text-gray-400">Enterprise-grade security with 99.9% uptime guarantee.</p>
                </div>
                <div className="p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <Zap className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
                  <h3 className="mb-3 text-xl font-semibold text-white">Fast & Efficient</h3>
                  <p className="text-gray-400">Lightning-fast performance optimized for productivity.</p>
                </div>
                <div className="p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <Globe className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                  <h3 className="mb-3 text-xl font-semibold text-white">Global Access</h3>
                  <p className="text-gray-400">Access your data from anywhere, anytime, on any device.</p>
                </div>
              </div>
            </div> */}
          </div>
        </main>

        {/* Footer */}
        <footer className="px-6 py-12 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="grid gap-8 md:grid-cols-4">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">Tritcal International</span>
                </div>
                <p className="text-gray-400 max-w-md">
                  Leading the way in digital transformation with innovative solutions for businesses worldwide.
                </p>
              </div>
              <div>
                <h4 className="mb-4 text-lg font-semibold text-white">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/employee-login" className="hover:text-white transition-colors">Employee Login</a></li>
                  <li><a href="/customer-login" className="hover:text-white transition-colors">Customer Login</a></li>
                  <li><a href="/DM" className="hover:text-white transition-colors">Page Not Found</a></li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 text-lg font-semibold text-white">Contact</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>info@tritcal.com</li>
                  <li>+94 xx xxx xxxx</li>
                  <li>Kandy, Sri Lanka</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} Tritcal International (pvt) Ltd. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style> */}
    </div>
  );
};

export default Home;