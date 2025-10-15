import React, { useEffect, useState } from 'react';
import { Mail, Lock, ArrowRight, RefreshCw } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/useAuth';
import { VerificationService } from '../../services/verificationService';

// Utility to generate the mock 8-digit OTP
const generateOtp = () => Math.floor(10000000 + Math.random() * 90000000).toString();

// // MOCK: Function to simulate sending an email
// const sendOTPEmail = (email, otp, type) => {
//   console.log(`📧 MOCK: Sending ${type} OTP to ${email}: ${otp}`);
//   return new Promise((resolve) => setTimeout(resolve, 1000));
// };

export const ForgetPasswordOTP = () => {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [isSending, setIsSending] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const {  user } = useAuth();
  // Determine if user came from employee or customer login
  const fromEmployee = location.state?.fromEmployee || false;
  
  // Simulating a registered email for user hint
  const storedEmail = 'user@example.com';
  
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setIsSending(true);

    const otp = generateOtp();
    await sendOTPEmail(emailOrUsername, fromEmployee, otp);
    setIsSending(false);
    
    // Navigate to the OTP verification page, passing necessary state
    navigate('/otp', { 
      state: {
        email: emailOrUsername, 
        expectedOtp: otp,
        type: 'password reset',
        fromEmployee: fromEmployee
      }
    });
  };

  useEffect(() => {
        if (user) {
          if (fromEmployee === 1) {
      navigate('/employee');
    } else if(fromEmployee === 2 || fromEmployee===3){
      navigate('/customer');
    }
        }
      }, [user, navigate]);

  const handleBackToLogin = () => {
    if (fromEmployee === 1) {
      navigate('/employee-login');
    } else if(fromEmployee === 2){
      navigate('/customer-login');
    }else{
        navigate('/');
    }
  };

  const sendOTPEmail = async (email, type, otp) => {
    // console.log(`📧 MOCK: Sending ${type} OTP to ${email}: ${otp}`);
    // return new Promise((resolve) => setTimeout(resolve, 1000));
    try {
      const result = await VerificationService.sendOTP(email, type, otp);
    //   console.log(result.message); // "OTP sent successfully (mock)"
      localStorage.setItem("sentOTP", otp); 
    } catch (err) {
      console.error("Error sending OTP:", err.message);
    }
  
  };
 
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 overflow-hidden p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: '0.5s' }}
        ></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 backdrop-blur-xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl shadow-2xl border border-orange-500/20 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500/30 to-orange-600/30 rounded-full mb-4 shadow-lg shadow-orange-500/30">
            <Lock className="w-8 h-8 text-orange-400" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent mb-2">
            Forgot Password?
          </h2>
          <p className="text-gray-300 text-sm">Enter your email to reset your password</p>
        </div>

        <form onSubmit={handleSendOTP} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 outline-none transition-all text-white placeholder-gray-500"
                placeholder="your@email.com"
                required
              />
            </div>
            {storedEmail && (
              <p className="mt-2 text-sm text-gray-400">
                Hint: Try {storedEmail}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSending || emailOrUsername.length === 0}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-orange-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSending ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Sending OTP...
              </>
            ) : (
              <>
                Send OTP
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={handleBackToLogin} 
            className="text-sm text-orange-400 hover:text-orange-300 font-medium transition-colors"
          >
            ← Back to Login
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-500 text-xs">
            © 2025 Tritcal International. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};