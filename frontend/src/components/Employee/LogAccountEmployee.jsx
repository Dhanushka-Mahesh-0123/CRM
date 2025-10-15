import { useEffect, useState } from "react";
import { Mail, Lock, ArrowRight, Briefcase } from "lucide-react";
import { useAuth } from "../../contexts/useAuth";
import { authService } from "../../services/authService";
import { Link, useNavigate } from "react-router-dom";

export default function EmployeeLogin() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const { initAuth, user, isAuthenticated } = useAuth();

  // Using the mocked hook and service
  // const { initAuth, user } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      // If the mock user is set (simulating successful login), navigate
      navigate("/employee", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      // *** EMPLOYEE LOGIN SERVICE CALL ***
      const data = await authService.employeeLogin(
        formData.email,
        formData.password
      );

      if (!data.error && data.token) {
        // NOTE: localStorage is fine for demo, but use secure cookies/storage in production.
        localStorage.setItem("access_token", data.token);
        const success = await initAuth();

        if (success) {
          navigate("/employee", { replace: true }); // Redirect to employee dashboard
        } else {
          setError("Authentication initialization failed.");
        }
      } else {
        setError(data.message || "Employee login failed. Check credentials.");
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred during login.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleSubmit();
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 overflow-hidden p-2 sm:p-4 font-inter">
      {/* Animated background elements (same as customer) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: "0.5s" }}
        ></div>
        <div
          className="absolute top-20 right-1/4 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "1.5s" }}
        ></div>
      </div>

      {/* Main content - Swapped columns for desktop */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch h-auto lg:h-[95vh] gap-0 rounded-xl">
        {/* Mobile Hero Banner (Unchanged position for mobile layout) */}
        <div className="lg:hidden w-full text-center py-6 px-4">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500/30 to-yellow-500/30 rounded-full border border-orange-400/50 mb-4 animate-pulse shadow-lg shadow-orange-500/20">
            <span className="text-orange-300 font-semibold text-xs">
              🛠️ Employee Access
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent mb-2">
            Employee Portal Login
          </h1>
          <p className="text-sm text-gray-400">
            Access your internal tools and dashboard.
          </p>
        </div>

        {/* LEFT side - Login Form (lg:w-1/2) - Position swapped */}
        <div className="w-full lg:w-1/2 flex items-center justify-center py-4 lg:py-8">
          <div className="w-full max-w-md backdrop-blur-xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl shadow-2xl border border-orange-500/20 p-6 sm:p-8 lg:p-10 hover:border-orange-500/40 transition-all duration-300">
            <div className="mb-6 lg:mb-8 text-center lg:text-left">
              <div className="flex justify-center lg:justify-start mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/30 to-orange-600/30 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <Briefcase className="w-8 h-8 text-orange-400" />{" "}
                  {/* Employee icon */}
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent mb-2">
                Staff Sign In
              </h2>
              <p className="text-gray-400 text-sm font-medium">
                Log in to the internal management portal
              </p>
            </div>

            <div className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Employee Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField("")}
                    onKeyPress={handleKeyPress}
                    placeholder="your.name@company.com"
                    className={`w-full h-12 pl-11 pr-4 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                      focusedField === "email"
                        ? "border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]"
                        : "border-slate-600/50"
                    }`}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-white text-sm font-medium">
                    Password
                  </label>
                  {/* <Link
                    to="/forget-password"
                    className="text-xs text-orange-400 hover:text-orange-300 transition-colors font-medium"
                  >
                    Forgot password?
                  </Link> */}
                  <Link
                    to="/forget-password"
                    state={{ fromEmployee: 1 }}
                    className="text-xs text-orange-400 hover:text-orange-300 transition-colors font-medium"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField("")}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter your security password"
                    className={`w-full h-12 pl-11 pr-4 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                      focusedField === "password"
                        ? "border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]"
                        : "border-slate-600/50"
                    }`}
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm text-center">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full h-12 lg:h-13 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-base tracking-wide rounded-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>SECURE LOGIN</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Note about credentials */}
              <div className="text-center pt-2">
                <p className="text-gray-500 text-xs">
                  For internal use only. Use `test@company.com` and `password`
                  to mock a successful login.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 text-center">
              <p className="text-gray-500 text-xs">
                © 2025 Tritcal International. Employee Portal.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT side - Hero section (lg:w-1/2) - Position swapped */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center text-white px-8 py-8">
          <div className="max-w-lg text-center space-y-6">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500/30 to-yellow-500/30 rounded-full border border-orange-400/50 animate-pulse shadow-lg shadow-orange-500/20">
              <span className="text-orange-300 font-semibold text-xs">
                🚀 Employee Dashboard
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
                Welcome to the Internal Portal
              </h1>
              <p className="text-lg text-gray-300">
                Access your projects, team tools, and company resources.
              </p>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed">
              Your hub for productivity and collaboration. Please use your
              official credentials to maintain system security.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 justify-center transform hover:scale-105 transition-transform cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500/30 to-orange-600/30 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-orange-500/50 transition-all">
                  <span className="text-2xl">📊</span>
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold group-hover:text-orange-300 transition-colors">
                    Project Management
                  </p>
                  <p className="text-gray-400 text-xs">
                    View all assigned tasks
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center transform hover:scale-105 transition-transform cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500/30 to-amber-600/30 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-yellow-500/50 transition-all">
                  <span className="text-2xl">💡</span>
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold group-hover:text-yellow-300 transition-colors">
                    Team Collaboration
                  </p>
                  <p className="text-gray-400 text-xs">
                    Communicate with colleagues
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
