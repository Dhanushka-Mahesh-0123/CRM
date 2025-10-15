import React, { useState,useRef, useEffect } from 'react';
import { Mail, Lock, User, ArrowRight, RefreshCw, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { VerificationService } from '../../services/verificationService';

export default function SignUp() {
  const [formData, setFormData] = useState({
    cus_first_name: '',
    cus_last_name: '',
    cus_phone_number: '',
    cus_nic: '',
    cus_email: '',
    cus_password: '',
    cus_confirm_password: '',
    cus_company_name: ''
  });
  const navigate = useNavigate();
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [focusedField, setFocusedField] = useState('');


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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
  if (formData.cus_password !== formData.cus_confirm_password) {
    alert('Passwords do not match!');
    return;
  }

  if (!agreeTerms) {
    alert('Please agree to the Terms and Conditions');
    return;
  }

  // Generate 8-digit OTP
  const otp = Math.floor(10000000 + Math.random() * 90000000).toString();
  const fromEmployee = 3; // Indicate customer signup
  // Save OTP and customer data temporarily in localStorage
  localStorage.setItem('pendingCustomerData', JSON.stringify(formData));
  alert(formData.cus_email, fromEmployee, otp);
  await sendOTPEmail(formData.cus_email, fromEmployee, otp);

  // Navigate to OTP verification page, pass email and type
  navigate('/otp', { 
    state: { 
      email: formData.cus_email, 
      expectedOtp: otp, 
      fromEmployee: fromEmployee,
      type: 'signup'  // so OTP page knows it's signup
    } 
  });
};


  // const handleSubmit = () => {
  //   if (formData.cus_password !== formData.cus_confirm_password) {
  //     alert('Passwords do not match!');
  //     return;
  //   }
  //   if (!agreeTerms) {
  //     alert('Please agree to the Terms and Conditions');
  //     return;
  //   }
  //   // Generate OTP
  //   const otp = Math.floor(10000000 + Math.random() * 90000000).toString();
  //   localStorage.setItem('sentOTP', otp);
  //   localStorage.setItem('pendingCustomerData', JSON.stringify(formData));
    
  //   console.log('OTP sent to', formData.cus_email, ':', otp);
  //   console.log('Customer data saved temporarily:', formData);
    
  //   // Navigate to OTP verification
  //   navigate('/otp', { state: { email: formData.cus_email } });
  //   // console.log('Form submitted:', formData);
  //   // alert('Account created successfully!');
  // };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 overflow-hidden p-2 sm:p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch h-auto lg:h-[95vh] gap-0">
        
        {/* Left side - Hero section */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center text-white px-8 py-8">
          <div className="max-w-lg text-center space-y-6">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500/30 to-yellow-500/30 rounded-full border border-orange-400/50 animate-pulse shadow-lg shadow-orange-500/20">
              <span className="text-orange-300 font-semibold text-xs">🎉 25% Discount first annual purchase</span>
            </div>
            
            <div className="space-y-3">
              <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
                Grow Your Business to the Next Level
              </h1>
              <p className="text-lg text-gray-300">
                with software solutions
              </p>
            </div>
            
            <p className="text-sm text-gray-300 leading-relaxed">
              To become the dependable, long-term partner of our clients, we go extra mile. Our first priority is becoming a true technology partner.
            </p>
            
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 justify-center transform hover:scale-105 transition-transform cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500/30 to-orange-600/30 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-orange-500/50 transition-all">
                  <span className="text-2xl">🚀</span>
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold group-hover:text-orange-300 transition-colors">Fast & Reliable</p>
                  <p className="text-gray-400 text-xs">Lightning fast performance</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 justify-center transform hover:scale-105 transition-transform cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500/30 to-amber-600/30 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-yellow-500/50 transition-all">
                  <span className="text-2xl">🔒</span>
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold group-hover:text-yellow-300 transition-colors">Secure & Safe</p>
                  <p className="text-gray-400 text-xs">Enterprise-grade security</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Hero Banner */}
        <div className="lg:hidden w-full text-center py-6 px-4">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500/30 to-yellow-500/30 rounded-full border border-orange-400/50 mb-4 animate-pulse shadow-lg shadow-orange-500/20">
            <span className="text-orange-300 font-semibold text-xs">🎉 25% Discount first annual purchase</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent mb-2">
            Grow Your Business
          </h1>
          <p className="text-sm text-gray-400">Join Tritcal - Your Software Partner</p>
        </div>

        {/* Right side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center py-4 lg:py-8">
          <div className="w-full max-w-2xl backdrop-blur-xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl shadow-2xl border border-orange-500/20 p-4 sm:p-6 lg:p-8 hover:border-orange-500/40 transition-all duration-300">
            <div className="mb-4 lg:mb-6 text-center lg:text-left">
              <h2 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent mb-1">
                Create Account
              </h2>
              <p className="text-gray-400 text-xs font-medium hidden lg:block">
                Join Tritcal - Your Preferred Software Partner
              </p>
            </div>

            <div className="space-y-3 lg:space-y-4">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="cus_first_name"
                    value={formData.cus_first_name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('first_name')}
                    onBlur={() => setFocusedField('')}
                    placeholder="John"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'first_name' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="cus_last_name"
                    value={formData.cus_last_name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('last_name')}
                    onBlur={() => setFocusedField('')}
                    placeholder="Doe"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'last_name' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
              </div>

              {/* Email & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    name="cus_email"
                    value={formData.cus_email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                    placeholder="your@email.com"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'email' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="cus_phone_number"
                    value={formData.cus_phone_number}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                    placeholder="0777 959 789"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'phone' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
              </div>

              {/* NIC & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    NIC Number
                  </label>
                  <input
                    type="text"
                    name="cus_nic"
                    value={formData.cus_nic}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('nic')}
                    onBlur={() => setFocusedField('')}
                    placeholder="123456789V"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'nic' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="cus_company_name"
                    value={formData.cus_company_name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('company')}
                    onBlur={() => setFocusedField('')}
                    placeholder="Your Company"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'company' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    name="cus_password"
                    value={formData.cus_password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField('')}
                    placeholder="Min. 8 characters"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'password' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-medium mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="cus_confirm_password"
                    value={formData.cus_confirm_password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('confirm')}
                    onBlur={() => setFocusedField('')}
                    placeholder="Confirm password"
                    className={`w-full h-10 lg:h-11 px-3 rounded-lg bg-slate-700/50 border text-white placeholder-gray-500 focus:outline-none transition-all text-sm ${
                      focusedField === 'confirm' ? 'border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]' : 'border-slate-600/50'
                    }`}
                  />
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-center pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-600 bg-slate-700/50 text-orange-500 focus:ring-2 focus:ring-orange-500/20 cursor-pointer"
                />
                <label htmlFor="terms" className="ml-2 text-white text-xs font-normal cursor-pointer">
                  I agree to the Terms and Conditions
                </label>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full h-11 lg:h-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-sm tracking-wide rounded-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] mt-1"
              >
                GET STARTED NOW
              </button>

              {/* Sign In Link */}
              <div className="text-center pt-2">
                <p className="text-gray-400 text-xs">
                  Already have an account?{' '}
                  <span 
                  onClick={() => navigate("/customer-login")}
                  className="text-orange-500 font-bold cursor-pointer hover:text-orange-400 transition-colors">
                    Sign In
                  </span>
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-3 lg:mt-4 text-center">
              <p className="text-gray-500 text-xs">
                © 2025 Tritcal International. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
