import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, CheckCircle, ShieldCheck } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';
import {VerificationService} from '../../services/verificationService';
import { useAuth } from '../../contexts/useAuth';
import { customerService } from '../../services/CustomerService';
// Utility to generate the mock 8-digit OTP
const generateOtp = () => Math.floor(10000000 + Math.random() * 90000000).toString();


export const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { initAuth, user } = useAuth();
  
  // Get data from navigation state
  const email = location.state?.email;// || 'user@example.com';
  const initialOtp = location.state?.expectedOtp;// || generateOtp();
  const type = location.state?.type;// || 'password reset';
  let fromEmployee = location.state?.fromEmployee || false;
  
  const [otp, setOtp] = useState(['', '', '', '', '', '', '', '']);
  const [expectedOtp, setExpectedOtp] = useState(initialOtp);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [timer, setTimer] = useState(300); // 5 minutes = 300 seconds
  const inputRefs = useRef([]);

  // Timer logic - 5 minutes countdown
  useEffect(() => {
    if (timer > 0 && !success) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer, success]);

  // Auto-verify when all 8 digits are entered
  useEffect(() => {
    if (otp.every(digit => digit !== '')) {
      verifyOTP(otp.join(''));
    }
  }, [otp]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 7) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 8);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split('').forEach((char, i) => {
      if (i < 8) newOtp[i] = char;
    });
    setOtp(newOtp);
  };

  const verifyOTP = async (otpValue) => {
    setIsVerifying(true);
    setError('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // if (otpValue === expectedOtp) {
    //   setSuccess(true);
    //   console.log('✅ OTP verified successfully!' + email + " type is "+fromEmployee);
    // } else {
    //   setError('Invalid OTP. Please try again.');
    //   setIsVerifying(false);
    // }
    if (otpValue === expectedOtp) {
    setSuccess(true);
    const pendingCustomerData=localStorage.getItem("pendingCustomerData") || null;
      
    if(pendingCustomerData && fromEmployee===3){
      const customerData=JSON.parse(pendingCustomerData);
      try{
        const result = await customerService.createNewCustomer(customerData);
        alert('Account created successfully! Please log in.'+result.message);
        localStorage.removeItem('pendingCustomerData');
        fromEmployee=2; // switch to customer login
      }catch (error) {
        console.error("Error creating new customer:", error);
      }
    }
  
    try {
      // Call backend API when OTP is correct
      const result = await VerificationService.userForgetPassword(email, fromEmployee);
      
      
      console.log('Backend response:', result);

      if (!result.error) {
        localStorage.setItem("access_token", result.token);
        const success = await initAuth();
        if (success) {
          navigate("/customer", { replace: true });
        } else {
          setError("Authentication initialization failed");
        }
      } else {
        setError(result.message || "Login failed");
        // handleBackToLogin();
      }
      // Do something with the response, e.g., navigate to reset password page
      // navigate("/reset-password"); // if using React Router
    } catch (err) {
      console.error('Error verifying OTP with backend:', err.message);
      setError(err.message || 'Something went wrong on server');
      handleBackToLogin();
    }

  } else {
    setError('Invalid OTP. Please try again.');
    setIsVerifying(false);
  }
  };

  // MOCK: Function to simulate sending an email
const sendOTPEmail = async (email, type, otp) => {
  // console.log(`📧 MOCK: Sending ${type} OTP to ${email}: ${otp}`);
  // return new Promise((resolve) => setTimeout(resolve, 1000));
  try {
    const result = await VerificationService.sendOTP(email, type, otp);
    console.log(result.message); // "OTP sent successfully (mock)"
    localStorage.setItem("sentOTP", otp);
  } catch (err) {
    console.error("Error sending OTP:", err.message);
  }

};

  const handleResend = async () => {
    if (timer > 0) return;
    setIsResending(true);
    setError('');
    setOtp(['', '', '', '', '', '', '', '']);
    
    // Generate new OTP
    const newOtp = generateOtp();
    await sendOTPEmail(email, newOtp, fromEmployee);
    setExpectedOtp(newOtp);
    
    setIsResending(false);
    setTimer(300); // Reset timer to 5 minutes
    inputRefs.current[0]?.focus();
  };

  const handleBackToLogin = () => {
    if (fromEmployee === 1) {
      navigate('/employee-login');
    } else if(fromEmployee === 2){
      navigate('/customer-login');
    }else if(fromEmployee===3){
      navigate('/register');
    }else{
      navigate('/');
    }
  };

  useEffect(() => {
      if (user) {
        handleContinue();
      }
    }, [user, navigate]);

  const handleContinue = () => {
    if (fromEmployee === 1) {
      navigate('/employee');
    } else if(fromEmployee === 2 || fromEmployee===3){
      navigate('/customer');
    }
  };

  // Format timer display (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
            <ShieldCheck className="w-8 h-8 text-orange-400" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent mb-2">
            Verify OTP
          </h2>
          <p className="text-gray-300 text-sm">
            We sent a code for <span className="font-semibold">{type}</span> to
          </p>
          <p className="text-orange-400 font-medium mt-1">{email}</p>
          {/* <p className="mt-3 text-xs text-gray-400 bg-slate-700/50 rounded-lg px-3 py-2 inline-block">
            Mock OTP: <span className="font-mono text-orange-300">{expectedOtp}</span>
          </p> */}
        </div>

        {/* {success ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
            <p className="text-green-400 font-medium text-lg mb-2">Verification Successful!</p>
            <p className="text-gray-400 text-sm mb-6">Redirecting to your dashboard...</p>
            <button 
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-green-500/30"
            >
              Continue to Dashboard
            </button>
          </div>
        ) : ( */}
          <>
            <div className="flex gap-2 justify-center mb-6" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={el => inputRefs.current[index] = el}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={`w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold border rounded-lg focus:outline-none focus:ring-2 transition-all shadow-inner 
                    ${error 
                      ? 'border-red-500/50 bg-slate-700/50 focus:border-red-500 focus:ring-red-500/30 text-red-400' 
                      : 'border-slate-600/50 bg-slate-700/50 focus:border-orange-500 focus:ring-orange-500/50 text-white'
                    }`}
                  disabled={isVerifying}
                  autoFocus={index === 0}
                />
              ))}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm text-center font-medium">
                {error}
              </div>
            )}

            <div className="mb-6 p-3 bg-slate-700/30 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">
                  {timer > 0 ? `Time remaining: ${formatTime(timer)}` : 'OTP Expired'}
                </span>
                <button
                  onClick={handleResend}
                  disabled={timer > 0 || isResending || isVerifying}
                  className="flex items-center gap-1 text-orange-400 font-medium hover:text-orange-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
                >
                  <RefreshCw className={`w-4 h-4 ${isResending ? 'animate-spin' : ''}`} />
                  Resend OTP
                </button>
              </div>
            </div>

            <button
              onClick={handleBackToLogin}
              disabled={isVerifying}
              className="w-full text-sm text-gray-400 hover:text-white transition-colors py-2 rounded-lg hover:bg-slate-700/30"
            >
              ← Cancel and go back to Login
            </button>
          </>
        {/* )} */}

        <div className="mt-6 text-center">
          <p className="text-gray-500 text-xs">
            © 2025 Tritcal International. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};