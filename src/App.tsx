import React, { useState } from 'react';
import { Star, Phone, Mail, MapPin, CheckCircle, TrendingUp, Users, Award, Shield } from 'lucide-react';

interface FormData {
  EMAIL: string;
  FNAME: string;
  PHONEPREFIX: string;
  PHONE: string;
  WHAT_CITY_ARE_YOU_IN: string[];
  PROFESSIONAL_STATUS: 'Employee' | 'Employer' | '';
  INVESTMENT_INTEREST_AREAS: string[];
  AVAILABLE_INVESTMENT_CAPITAL: string;
  MENTORSHIP_FOCUS: string;
}

const CITIES = [
  'Toronto',
  'Montreal', 
  'Vancouver',
  'Calgary',
  'Edmonton (Alberta)',
  'Ottawa-Gatineau',
  'Winnipeg',
  'Quebec City'
];

const INVESTMENT_CAPITAL_OPTIONS = [
  '$10,000 - $25,000',
  '$25,000 - $50,000', 
  '$50,000 - $100,000',
  '$100,000+'
];

const INVESTMENT_INTERESTS = [
  'Real Estate',
  'Cryptocurrency',
  'Retirement Planning',
  'Alternative Investments',
  'Stocks & Securities',
  'Business Ventures',
  'International Markets',
  'Others'
];

const PHONE_PREFIXES = [
  { value: '1USA', label: 'USA (+1)' },
  { value: '1CANADA', label: 'Canada (+1)' },
  { value: '44UNITEDKINGDOM', label: 'United Kingdom (+44)' },
  { value: '234NIGERIA', label: 'Nigeria (+234)' },
  { value: '27SOUTHAFRICA', label: 'South Africa (+27)' },
  { value: '33FRANCE', label: 'France (+33)' },
  { value: '49GERMANY', label: 'Germany (+49)' },
  { value: '91INDIA', label: 'India (+91)' },
  { value: '61AUSTRALIA', label: 'Australia (+61)' },
  { value: '55BRAZIL', label: 'Brazil (+55)' }
];

function App() {
  const [formData, setFormData] = useState<FormData>({
    EMAIL: '',
    FNAME: '',
    PHONEPREFIX: '1USA',
    PHONE: '',
    WHAT_CITY_ARE_YOU_IN: [],
    PROFESSIONAL_STATUS: '',
    INVESTMENT_INTEREST_AREAS: [],
    AVAILABLE_INVESTMENT_CAPITAL: '',
    MENTORSHIP_FOCUS: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusWordCount, setFocusWordCount] = useState(0);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.FNAME.trim()) newErrors.FNAME = 'Full name is required';
    if (!formData.EMAIL.trim()) newErrors.EMAIL = 'Email address is required';
    else if (!validateEmail(formData.EMAIL)) newErrors.EMAIL = 'Please enter a valid email address';
    if (!formData.PHONE.trim()) newErrors.PHONE = 'Phone number is required';
    if (formData.WHAT_CITY_ARE_YOU_IN.length === 0) newErrors.WHAT_CITY_ARE_YOU_IN = 'Please select at least one city';
    if (!formData.PROFESSIONAL_STATUS) newErrors.PROFESSIONAL_STATUS = 'Professional status is required';
    if (!formData.AVAILABLE_INVESTMENT_CAPITAL) newErrors.AVAILABLE_INVESTMENT_CAPITAL = 'Investment capital range is required';
    if (formData.INVESTMENT_INTEREST_AREAS.length === 0) newErrors.INVESTMENT_INTEREST_AREAS = 'Please select at least one investment interest';
    if (!formData.MENTORSHIP_FOCUS.trim()) newErrors.MENTORSHIP_FOCUS = 'Please describe your mentorship focus';
    else if (focusWordCount > 150) newErrors.MENTORSHIP_FOCUS = 'Please limit to 150 words or less';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleCheckboxChange = (field: 'WHAT_CITY_ARE_YOU_IN' | 'INVESTMENT_INTEREST_AREAS', value: string, checked: boolean) => {
    const currentValues = formData[field] as string[];
    const newValues = checked 
      ? [...currentValues, value]
      : currentValues.filter(v => v !== value);
    handleInputChange(field, newValues);
  };

  const handleFocusChange = (value: string) => {
    const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
    setFocusWordCount(wordCount);
    handleInputChange('MENTORSHIP_FOCUS', value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    // Let the form submit naturally to MailingBoss
    (e.target as HTMLFormElement).submit();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Dr. Stephen Akintayo</span>
          </div>
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span>+234 (811) 018 0000</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <span>products@stephenakintayo.com</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Your Financial Future with
            <span className="text-blue-700 block mt-2">Personalized Investment Mentorship</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
            Join Dr. Stephen Akintayo's exclusive mentorship program and receive one-on-one guidance 
            to build lasting wealth through strategic investments. From real estate to securities, 
            unlock your potential with proven strategies tailored to your goals.
          </p>
          <div className="flex items-center justify-center space-x-8 mb-8">
            <div className="flex items-center space-x-2">
              <Users className="w-6 h-6 text-green-500" />
              <span className="text-gray-800 font-medium">5,000+ Students Mentored</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-6 h-6 text-yellow-500" />
              <span className="text-gray-800 font-medium">20+ Years Experience</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-blue-500" />
              <span className="text-gray-800 font-medium">$50M+ Portfolio Managed</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-xl p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">Start Your Investment Journey</h2>
              <p className="text-gray-700 text-lg leading-relaxed">Fill out the form below to begin your personalized mentorship experience</p>
            </div>

            <form 
              action="https://app.mailingboss.com/lists/689c9dc39cc18/subscribe" 
              method="post"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Full Name */}
              <div>
                <label htmlFor="FNAME" className="block text-base font-semibold text-gray-800 mb-3">Full Name *</label>
                <input
                  type="text"
                  id="FNAME"
                  name="FNAME"
                  value={formData.FNAME}
                  onChange={(e) => handleInputChange('FNAME', e.target.value)}
                  className={`w-full px-4 py-4 text-lg rounded-lg border-2 ${errors.FNAME ? 'border-red-400' : 'border-gray-300'} focus:ring-3 focus:ring-blue-400 focus:border-blue-500 transition-all duration-200`}
                  placeholder="Enter your full name"
                  required
                />
                {errors.FNAME && <p className="text-red-600 text-base font-medium mt-2" role="alert">{errors.FNAME}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="EMAIL" className="block text-base font-semibold text-gray-800 mb-3">Email Address *</label>
                <input
                  type="email"
                  id="EMAIL"
                  name="EMAIL"
                  value={formData.EMAIL}
                  onChange={(e) => handleInputChange('EMAIL', e.target.value)}
                  className={`w-full px-4 py-4 text-lg rounded-lg border-2 ${errors.EMAIL ? 'border-red-400' : 'border-gray-300'} focus:ring-3 focus:ring-blue-400 focus:border-blue-500 transition-all duration-200`}
                  placeholder="Enter your email address"
                  required
                />
                {errors.EMAIL && <p className="text-red-600 text-base font-medium mt-2" role="alert">{errors.EMAIL}</p>}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-3">Phone Number *</label>
                <div className="flex space-x-2">
                  <select
                    id="PHONEPREFIX"
                    name="PHONEPREFIX"
                    value={formData.PHONEPREFIX}
                    onChange={(e) => handleInputChange('PHONEPREFIX', e.target.value)}
                    className="px-3 py-4 text-lg rounded-lg border-2 border-gray-300 focus:ring-3 focus:ring-blue-400 focus:border-blue-500 transition-all duration-200"
                    required
                  >
                    {PHONE_PREFIXES.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    id="PHONE"
                    name="PHONE"
                    value={formData.PHONE}
                    onChange={(e) => handleInputChange('PHONE', e.target.value)}
                    className={`flex-1 px-4 py-4 text-lg rounded-lg border-2 ${errors.PHONE ? 'border-red-400' : 'border-gray-300'} focus:ring-3 focus:ring-blue-400 focus:border-blue-500 transition-all duration-200`}
                    placeholder="Phone number"
                    required
                  />
                </div>
                {errors.PHONE && <p className="text-red-600 text-base font-medium mt-2" role="alert">{errors.PHONE}</p>}
              </div>

              {/* City of Residence */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-4">City of Residence *</label>
                <div className="grid grid-cols-2 gap-3">
                  {CITIES.map((city) => (
                    <label key={city} className="flex items-center py-2">
                      <input
                        type="checkbox"
                        name="WHAT_CITY_ARE_YOU_IN[]"
                        value={city}
                        checked={formData.WHAT_CITY_ARE_YOU_IN.includes(city)}
                        onChange={(e) => handleCheckboxChange('WHAT_CITY_ARE_YOU_IN', city, e.target.checked)}
                        className="w-5 h-5 text-blue-600 focus:ring-3 focus:ring-blue-400 rounded border-2 border-gray-300"
                      />
                      <span className="ml-3 text-base text-gray-800 font-medium">{city}</span>
                    </label>
                  ))}
                </div>
                {errors.WHAT_CITY_ARE_YOU_IN && <p className="text-red-600 text-base font-medium mt-2" role="alert">{errors.WHAT_CITY_ARE_YOU_IN}</p>}
              </div>

              {/* Professional Status */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-4">Professional Status *</label>
                <div className="space-y-2">
                  {['Employee', 'Employer'].map((status) => (
                    <label key={status} className="flex items-center py-2">
                      <input
                        type="radio"
                        name="PROFESSIONAL_STATUS"
                        value={status}
                        checked={formData.PROFESSIONAL_STATUS === status}
                        onChange={(e) => handleInputChange('PROFESSIONAL_STATUS', e.target.value as 'Employee' | 'Employer')}
                        className="w-5 h-5 text-blue-600 focus:ring-3 focus:ring-blue-400 border-2 border-gray-300"
                      />
                      <span className="ml-3 text-base text-gray-800 font-medium">{status}</span>
                    </label>
                  ))}
                </div>
                {errors.PROFESSIONAL_STATUS && <p className="text-red-600 text-base font-medium mt-2" role="alert">{errors.PROFESSIONAL_STATUS}</p>}
              </div>

              {/* Investment Capital */}
              <div>
                <label htmlFor="AVAILABLE_INVESTMENT_CAPITAL" className="block text-base font-semibold text-gray-800 mb-3">Available Investment Capital *</label>
                <select
                  id="AVAILABLE_INVESTMENT_CAPITAL"
                  name="AVAILABLE_INVESTMENT_CAPITAL"
                  value={formData.AVAILABLE_INVESTMENT_CAPITAL}
                  onChange={(e) => handleInputChange('AVAILABLE_INVESTMENT_CAPITAL', e.target.value)}
                  className={`w-full px-4 py-4 text-lg rounded-lg border-2 ${errors.AVAILABLE_INVESTMENT_CAPITAL ? 'border-red-400' : 'border-gray-300'} focus:ring-3 focus:ring-blue-400 focus:border-blue-500 transition-all duration-200`}
                  required
                >
                  <option value="">Select investment capital range</option>
                  {INVESTMENT_CAPITAL_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                {errors.AVAILABLE_INVESTMENT_CAPITAL && <p className="text-red-600 text-base font-medium mt-2" role="alert">{errors.AVAILABLE_INVESTMENT_CAPITAL}</p>}
              </div>

              {/* Investment Interests */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-4">Investment Interest Areas *</label>
                <div className="grid grid-cols-2 gap-3">
                  {INVESTMENT_INTERESTS.map((interest) => (
                    <label key={interest} className="flex items-center py-2">
                      <input
                        type="checkbox"
                        name="INVESTMENT_INTEREST_AREAS[]"
                        value={interest}
                        checked={formData.INVESTMENT_INTEREST_AREAS.includes(interest)}
                        onChange={(e) => handleCheckboxChange('INVESTMENT_INTEREST_AREAS', interest, e.target.checked)}
                        className="w-5 h-5 text-blue-600 focus:ring-3 focus:ring-blue-400 rounded border-2 border-gray-300"
                      />
                      <span className="ml-3 text-base text-gray-800 font-medium">{interest}</span>
                    </label>
                  ))}
                </div>
                {errors.INVESTMENT_INTEREST_AREAS && <p className="text-red-600 text-base font-medium mt-2" role="alert">{errors.INVESTMENT_INTEREST_AREAS}</p>}
              </div>

              {/* Mentorship Focus */}
              <div>
                <label htmlFor="MENTORSHIP_FOCUS" className="block text-base font-semibold text-gray-800 mb-3">
                  Mentorship Focus *
                </label>
                <p className="text-base text-gray-700 mb-3 leading-relaxed">
                  What specific aspects of investing would you like your one-on-one mentorship with Dr. Akintayo to focus on?
                </p>
                <textarea
                  id="MENTORSHIP_FOCUS"
                  name="MENTORSHIP_FOCUS"
                  value={formData.MENTORSHIP_FOCUS}
                  onChange={(e) => handleFocusChange(e.target.value)}
                  rows={4}
                  className={`w-full px-4 py-4 text-lg leading-relaxed rounded-lg border-2 ${errors.MENTORSHIP_FOCUS ? 'border-red-400' : 'border-gray-300'} focus:ring-3 focus:ring-blue-400 focus:border-blue-500 transition-all duration-200 resize-none`}
                  placeholder="Describe your specific investment goals and areas where you'd like personalized guidance..."
                  required
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.MENTORSHIP_FOCUS && <p className="text-red-600 text-base font-medium" role="alert">{errors.MENTORSHIP_FOCUS}</p>}
                  <p className={`text-base ml-auto font-medium ${focusWordCount > 150 ? 'text-red-600' : 'text-gray-600'}`}>
                    {focusWordCount}/150 words
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-5 px-6 rounded-lg font-bold text-xl hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 focus:outline-none transition-all duration-200 transform hover:scale-105"
              >
                Start My Investment Journey
              </button>
            </form>
          </div>

          {/* Trust Signals & Info Section */}
          <div className="space-y-8">
            {/* About Dr. Akintayo */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 leading-tight">About Dr. Stephen Akintayo</h3>
              <div className="space-y-4">
                <p className="text-gray-700 text-lg leading-relaxed">
                  Dr. Stephen Akintayo is a renowned investment strategist, real estate mogul, and financial mentor 
                  with over two decades of experience building wealth across multiple asset classes.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">20+</div>
                    <div className="text-base text-gray-700 font-medium">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">5,000+</div>
                    <div className="text-base text-gray-700 font-medium">Students Mentored</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">$50M+</div>
                    <div className="text-base text-gray-700 font-medium">Portfolio Value</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">15+</div>
                    <div className="text-base text-gray-700 font-medium">Countries Invested</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 leading-tight">What Our Students Say</h3>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed italic mb-3">
                    "Dr. Akintayo's mentorship transformed my approach to real estate investing. 
                    I went from having zero properties to owning a portfolio worth $2.5M in just 3 years."
                  </p>
                  <p className="text-base font-bold text-gray-800">- Sarah M., Real Estate Investor</p>
                </div>
                
                <div className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed italic mb-3">
                    "The personalized guidance I received helped me diversify my portfolio strategically. 
                    My ROI increased by 200% within the first year of mentorship."
                  </p>
                  <p className="text-base font-bold text-gray-800">- Michael R., Portfolio Manager</p>
                </div>

                <div className="border-l-4 border-purple-500 pl-4">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed italic mb-3">
                    "As a complete beginner, Dr. Akintayo's mentorship gave me the confidence and knowledge 
                    to make my first investment. Now I'm building generational wealth for my family."
                  </p>
                  <p className="text-base font-bold text-gray-800">- Jennifer L., Entrepreneur</p>
                </div>
              </div>
            </div>

            {/* Mentorship Benefits */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 leading-tight">What You'll Gain</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Personalized Investment Strategy</h4>
                    <p className="text-blue-100 text-base leading-relaxed">Tailored approach based on your goals, risk tolerance, and capital</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Direct Access to Dr. Akintayo</h4>
                    <p className="text-blue-100 text-base leading-relaxed">One-on-one sessions and ongoing support throughout your journey</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Proven Investment Frameworks</h4>
                    <p className="text-blue-100 text-base leading-relaxed">Time-tested strategies used to build multi-million dollar portfolios</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Risk Management Expertise</h4>
                    <p className="text-blue-100 text-base leading-relaxed">Learn to protect and grow your wealth while minimizing downside risk</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="w-6 h-6 text-blue-400" />
                <span className="text-xl font-bold">Dr. Stephen Akintayo</span>
              </div>
              <p className="text-gray-400 mb-4">
                Empowering individuals to achieve financial freedom through strategic investment mentorship.
              </p>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-400">Licensed & Insured</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Contact Information</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-base">+234 (816) 790 1719</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-base">products@stephenakintayo.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-base">New York, NY | Lagos, Nigeria</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Legal</h4>
              <div className="space-y-2">
                <a href="#" className="text-gray-300 hover:text-white transition-colors block text-base py-1">Privacy Policy</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors block text-base py-1">Terms of Service</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors block text-base py-1">Investment Disclaimer</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors block text-base py-1">Cookie Policy</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
            <p className="text-base">&copy; 2025 Dr. Stephen Akintayo Investment Mentorship. All rights reserved.</p>
            <p className="text-base mt-3 leading-relaxed">Investment advice is provided for educational purposes. Past performance does not guarantee future results.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;