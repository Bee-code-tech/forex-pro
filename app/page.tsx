'use client'
import React, { useState } from 'react';
import { TrendingUp, Shield, Clock, Users, Star, ArrowRight, CheckCircle, MessageCircle } from 'lucide-react';

export default function ForexLandingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.experience) {
      alert('Please fill in all required fields');
      return;
    }
    setSubmitted(true);

    console.log('Form submitted:', formData);
  };

  interface FormData {
    name: string;
    email: string;
    phone: string;
    experience: string;
  }

  interface InputChangeEvent extends React.ChangeEvent<HTMLInputElement | HTMLSelectElement> {}

  const handleInputChange = (e: InputChangeEvent) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Thank You!</h2>
          <p className="text-gray-600 mb-6">
            Your information has been received. I'll be reaching out to you shortly with exclusive trading opportunities and step-by-step instructions.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center mb-2">
              <MessageCircle className="w-5 h-5 text-blue-600 mr-2" />
              <span className="font-semibold text-blue-900">Next Steps</span>
            </div>
            <p className="text-blue-800 text-sm">
              Watch for my DM with your personalized trading strategy and account setup instructions.
            </p>
          </div>
          <button 
            onClick={() => {setSubmitted(false); setFormData({name: '', email: '', phone: '', experience: ''});}}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          {/* Header */}
          <div className="flex justify-between items-center mb-16">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold text-white">ForexPro</span>
            </div>
            <div className="flex items-center space-x-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Markets Open</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-sm font-medium">
                  <Star className="w-4 h-4 mr-2" />
                  Trusted by 50,000+ Active Traders
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Turn $500 Into
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                    $5,000+
                  </span>
                  <span className="block text-3xl lg:text-4xl text-gray-300">
                    Trading Forex
                  </span>
                </h1>
                
                <p className="text-xl text-gray-300 leading-relaxed">
                  Join thousands of successful traders who are already generating consistent profits. 
                  Get personalized guidance and proven strategies that actually work.
                </p>
              </div>

              {/* Benefits */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: Shield, text: "Regulated & Secure Platform" },
                  { icon: Clock, text: "24/5 Market Access" },
                  { icon: Users, text: "Personal Trading Coach" },
                  { icon: TrendingUp, text: "Proven Profit Strategies" }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3 text-gray-300">
                    <benefit.icon className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>

              {/* Social Proof */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 border-2 border-white flex items-center justify-center text-white text-sm font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-gray-300">
                  <div className="flex items-center space-x-1 mb-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm">4.9/5 from 2,847 reviews</p>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:pl-8">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Get Your FREE Trading Setup
                  </h2>
                  <p className="text-gray-300">
                    Limited spots available - Claim yours now!
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name *"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    >
                      <option value="" className="text-gray-900">Trading Experience *</option>
                      <option value="beginner" className="text-gray-900">Complete Beginner</option>
                      <option value="some" className="text-gray-900">Some Experience</option>
                      <option value="intermediate" className="text-gray-900">Intermediate</option>
                      <option value="advanced" className="text-gray-900">Advanced</option>
                    </select>
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 group"
                  >
                    <span>Get My Free Trading Setup</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-400">
                    🔒 Your information is 100% secure and will never be shared
                  </p>
                </div>
              </div>

              {/* Urgency Element */}
              <div className="mt-6 bg-red-500/20 border border-red-400/30 rounded-lg p-4 text-center">
                <p className="text-red-300 font-medium">
                  ⚡ Only 7 spots left this week!
                </p>
                <p className="text-red-200 text-sm mt-1">
                  Join now before registration closes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-16 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            What Our Traders Are Saying
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                profit: "+$12,450",
                text: "Made my first $10k in just 6 weeks! The personal guidance made all the difference."
              },
              {
                name: "Mike R.",
                profit: "+$8,900",
                text: "Finally found a strategy that works. Consistent profits every month now."
              },
              {
                name: "Lisa K.",
                profit: "+$15,200",
                text: "Started with $1000, now I'm making more than my day job. Life changing!"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div className="ml-3">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-green-400 font-bold">{testimonial.profit}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
                <div className="flex mt-3">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="py-8 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">
            Risk Warning: Trading forex involves significant risk and may not be suitable for all investors. 
            Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </div>
  );
}