import { useState } from "react";

export default function LoginForm({  usernameTitle, onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password }); // send values to parent page
  };

  return (
    
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-blue-900 mb-1"
              >
                {usernameTitle || "Email Address"}
              </label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="Enter your username"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-base text-blue-950 placeholder:text-blue-300 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-blue-900 mb-1"
                >
                  Password
                </label>
                <a
                  href="/forget-password"
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-600 transition"
                >
                  Forgot password?
                </a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="********"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-base text-blue-950 placeholder:text-blue-300 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              />
            </div>
            
            <button
              type="submit"
              //   disabled={loading}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold text-lg shadow-md hover:from-indigo-600 hover:to-blue-600 transition disabled:opacity-60 "
            >
              Sign in
              {/* {loading ? 'Signing in...' : 'Sign in'} */}
            </button>
          </form>
          
  );
}
