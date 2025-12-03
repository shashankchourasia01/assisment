import './App.css'
// import mainImage from './images/main_img1.jpg'

function App() {
  return (
    <>
      {/* ====== TOP INFO BAR ====== */}
      <div className="bg-gray-800 text-white text-sm py-2 px-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col md:flex-row md:space-x-6 text-center md:text-left mb-2 md:mb-0">
            <div className="flex items-center justify-center md:justify-start mb-1 md:mb-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+61 2032 0024</span>
            </div>
            <div className="flex items-center justify-center md:justify-start mb-1 md:mb-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>needhelp@company.com</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>2683 Smith Street, Boston - 02110</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-gray-400">Home & Conference</span>
            <div className="w-px h-4 bg-gray-600"></div>
            <span>Login</span>
          </div>
        </div>
      </div>

      {/* ====== STICKY NAVBAR ====== */}
      <nav className="sticky top-0 z-50 bg-white shadow-md transition-all duration-300">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold text-blue-600">Pratham</div>
              <div className="ml-2 text-xs text-gray-500 hidden md:block">Test Prep</div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About Us</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Pages</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Courses</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Shop</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Blog</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</a>
            </div>

            {/* Right Side Icons & Button */}
            <div className="hidden md:flex items-center space-x-6">
              <button className="text-gray-600 hover:text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="text-gray-600 hover:text-blue-600 relative">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
              </button>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">
                Apply Now
              </button>
            </div>

            {/* Mobile Hamburger Menu */}
            <div className="md:hidden flex items-center space-x-4">
              <button className="text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="text-gray-600 relative">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
              </button>
              <button className="text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu (Hidden by default) */}
          <div className="md:hidden mt-4 hidden" id="mobileMenu">
            <div className="flex flex-col space-y-3">
              <a href="#" className="text-gray-700 hover:text-blue-600 py-2">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 py-2">About Us</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 py-2">Pages</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 py-2">Courses</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 py-2">Shop</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 py-2">Blog</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 py-2">Contact</a>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium mt-4">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ====== HERO SECTION ====== */}
      <section className="relative overflow-hidden  from-blue-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center">
            {/* Left Content */}
            <div className="lg:w-1/2 mb-12 lg:mb-0 opacity-0 animate-fadeInLeft">
              <div className="mb-4">
                <span className="text-blue-600 font-semibold tracking-wider">THE PATHWAY TO EDUCATION</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                Learn New Skills Online
                <br />
                <span className="text-blue-600">With Top Instructors</span>
              </h1>
              
              <p className="text-gray-600 text-lg mb-8 max-w-lg">
                There Are Many Variations Of Passages Of Lorem Ipsum Available, But
                The Majority Have Suffered Alteration In Some.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium text-lg shadow-lg hover:shadow-xl">
                  Find Course
                </button>
                <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-md hover:bg-blue-50 transition-colors font-medium text-lg">
                  About Us
                </button>
              </div>
            </div>

            {/* Right Images */}
            <div className="lg:w-1/2 relative opacity-0 animate-fadeInRight">
              <div className="relative w-full max-w-2xl mx-auto">
                {/* Main Image */}
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="./images/main_img1.jpg" 
                    alt="Students learning online" 
                    className="w-full h-64 md:h-80 lg:h-96 object-cover"
                  />
                </div>
                
                {/* Floating Image 1 */}
                <div className="absolute -top-6 -left-6 w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-xl z-20">
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Online course" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating Image 2 */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-xl z-20">
                  <img 
                    src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Graduation" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating Image 3 */}
                <div className="absolute top-1/2 -right-10 w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden shadow-xl z-30 border-4 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Instructor" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-4 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20"></div>
                <div className="absolute top-10 -left-4 w-16 h-16 bg-blue-400 rounded-full opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ====== OUR CATEGORY SECTION ====== */}
<section className="relative py-16 md:py-24 bg-white overflow-hidden">
  {/* Background decorative elements */}
  <div className="absolute top-20 -left-20 w-64 h-64 bg-blue-50 rounded-full opacity-50"></div>
  <div className="absolute bottom-20 -right-20 w-80 h-80 bg-blue-50 rounded-full opacity-50"></div>
  
  <div className="container mx-auto px-4 relative z-10">
    {/* Section Header */}
    <div className="text-center mb-12 md:mb-16">
      <div className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-3">
        OUR CATEGORY
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
        Our Top Categories
      </h2>
      <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
    </div>

    {/* Categories Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
      {/* Category Card 1 - Business Management */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl  from-blue-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Business Management</h3>
          <p className="text-gray-600 mb-6">
            Master business strategies and leadership skills for success.
          </p>
          <div className="flex items-center text-blue-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>

      {/* Category Card 2 - Arts & Design */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-purple-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl  from-purple-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Arts & Design</h3>
          <p className="text-gray-600 mb-6">
            Unleash creativity with design principles and artistic techniques.
          </p>
          <div className="flex items-center text-purple-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>

      {/* Category Card 3 - Personal Development */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl from-green-500 to-green-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Personal Development</h3>
          <p className="text-gray-600 mb-6">
            Grow personally and professionally with life-changing skills.
          </p>
          <div className="flex items-center text-green-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>

      {/* Category Card 4 - IT & Software */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-red-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl from-red-500 to-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">IT & Software</h3>
          <p className="text-gray-600 mb-6">
            Learn cutting-edge technologies and software development.
          </p>
          <div className="flex items-center text-red-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-red-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>

      {/* Category Card 5 - Health & Fitness */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-pink-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl from-pink-500 to-pink-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Health & Fitness</h3>
          <p className="text-gray-600 mb-6">
            Achieve wellness goals with expert health and fitness guidance.
          </p>
          <div className="flex items-center text-pink-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-pink-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>

      {/* Category Card 6 - Computer Science */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-indigo-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl from-indigo-500 to-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Computer Science</h3>
          <p className="text-gray-600 mb-6">
            Dive deep into algorithms, data structures, and computing theory.
          </p>
          <div className="flex items-center text-indigo-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>

      {/* Category Card 7 - Video & Photography */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-yellow-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl from-yellow-500 to-yellow-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Video & Photography</h3>
          <p className="text-gray-600 mb-6">
            Master visual storytelling through camera techniques and editing.
          </p>
          <div className="flex items-center text-yellow-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>

      {/* Category Card 8 - Digital Marketing */}
      <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-teal-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 rounded-xl from-teal-500 to-teal-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Digital Marketing</h3>
          <p className="text-gray-600 mb-6">
            Learn online marketing strategies to grow businesses digitally.
          </p>
          <div className="flex items-center text-teal-600 font-medium">
            <span>Explore Courses</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-teal-100 transform rotate-45 translate-x-8 -translate-y-8"></div>
        </div>
      </div>
    </div>

    {/* View All Button */}
    <div className="text-center mt-12 md:mt-16">
      <button className="inline-flex items-center from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-xl transition-all duration-300 font-medium text-lg group">
        View All Categories
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  </div>

  {/* Back to Top Button */}
  <button className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl hover:bg-blue-700 transition-all duration-300 flex items-center justify-center z-50">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
  </button>
</section>
{/* ====== ABOUT US SECTION ====== */}
<section className="relative py-16 md:py-24 bg-gray-50 overflow-hidden">
  {/* Background decorative elements */}
  <div className="absolute top-0 left-0 w-40 h-40 bg-blue-100 rounded-full opacity-30 -translate-x-20 -translate-y-20"></div>
  <div className="absolute bottom-0 right-0 w-60 h-60 bg-purple-100 rounded-full opacity-30 translate-x-20 translate-y-20"></div>
  
  <div className="container mx-auto px-4">
    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
      {/* Left Side - Images */}
      <div className="lg:w-1/2 relative">
        {/* Main Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Students learning together" 
            className="w-full h-64 md:h-80 lg:h-96 object-cover"
          />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0  from-black/50 to-transparent flex items-center justify-center">
            <button className="group relative">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-white font-medium text-sm whitespace-nowrap">
                Play Video
              </span>
            </button>
          </div>
        </div>
        
        {/* Floating Small Image */}
        <div className="absolute -bottom-6 -right-6 md:-right-10 w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-10">
          <img 
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
            alt="Online class" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-lg rotate-12"></div>
        <div className="absolute -bottom-4 left-10 w-6 h-6 bg-blue-500 rounded-full"></div>
        <div className="absolute top-1/2 -right-2 w-12 h-12 bg-green-400 rounded-lg -rotate-12 opacity-70"></div>
      </div>

      {/* Right Side - Content */}
      <div className="lg:w-1/2">
        {/* Section Header */}
        <div className="mb-4">
          <div className="inline-flex items-center px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
            ABOUT US
          </div>
        </div>
        
        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
          We Are The Most Popular Online 
          <span className="text-blue-600"> Skill Development Platform</span>
        </h2>
        
        {/* Description */}
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Viverra Ipsum Nunc Aliquet Bibendum Enim Facilisis Gravida. Diam Phasellus Vestibulum 
          Lorem Sed Risus Ultricies. Magna Sit Amet Purus Gravida Quis Blandit. Arcu Cursus 
          Vitae Congue Mauris.
        </p>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 group">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Expert Trainers</h3>
                <p className="text-gray-600 text-sm">
                  Learn from industry experts with years of experience
                </p>
              </div>
            </div>
          </div>
          
          {/* Feature 2 */}
          <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 group">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 from-purple-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Online Remote Learning</h3>
                <p className="text-gray-600 text-sm">
                  Access courses from anywhere with flexible scheduling
                </p>
              </div>
            </div>
          </div>
          
          {/* Feature 3 */}
          <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 group sm:col-span-2 sm:max-w-md">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 from-green-500 to-green-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Lifetime Access</h3>
                <p className="text-gray-600 text-sm">
                  Get lifetime access to course materials and updates
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* More About Us Button */}
        <button className="group inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-xl transition-all duration-300 font-medium text-lg">
          More About Us
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
        
        {/* Stats Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-wrap gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">200K+</div>
              <div className="text-gray-600 font-medium">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">6500+</div>
              <div className="text-gray-600 font-medium">Classes Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">400+</div>
              <div className="text-gray-600 font-medium">Expert Instructors</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* ====== OUR COURSES SECTION ====== */}
<section className="relative py-16 md:py-24 bg-white overflow-hidden">
  {/* Background decorative elements */}
  <div className="absolute top-20 right-0 w-40 h-40 bg-blue-50 rounded-full opacity-50 translate-x-20"></div>
  <div className="absolute bottom-20 left-0 w-60 h-60 bg-purple-50 rounded-full opacity-50 -translate-x-20"></div>
  
  <div className="container mx-auto px-4 relative z-10">
    {/* Section Header */}
    <div className="text-center mb-12 md:mb-16">
      <div className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-3">
        OUR COURSES
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
        Our Most Popular Courses
      </h2>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Discover our top-rated courses designed to help you master new skills and advance your career
      </p>
    </div>

    {/* Courses Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-12">
      {/* Course Card 1 */}
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        {/* Course Image */}
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="UI/UX Design" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Badge */}
          <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Trending
          </div>
          {/* Rating */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        {/* Course Content */}
        <div className="p-5 md:p-6">
          {/* Category Buttons */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">Design</span>
            <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full">UI/UX</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            Advanced Mastering UI/UX Design Fundamentals
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Master user interface and experience design principles for modern applications
          </p>
          
          {/* Course Details */}
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>28 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>150 Students</span>
            </div>
          </div>
          
          {/* Price and Duration */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$49</span>
              <span className="text-gray-400 line-through ml-2">$99</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">20 Weeks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Card 2 */}
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Web Development" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            New
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-medium rounded-full">Development</span>
            <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">Web</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            From Zero To Website: A Web Development Adventure
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Learn web development from scratch with hands-on projects and real-world examples
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>32 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>250 Students</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$65</span>
              <span className="text-gray-400 line-through ml-2">$120</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">24 Weeks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Card 3 */}
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Data Science" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Bestseller
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-xs font-medium rounded-full">Data</span>
            <span className="px-3 py-1 bg-teal-100 text-teal-600 text-xs font-medium rounded-full">Science</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            The Data Science Revolution: Upgrading Your Skills
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Master data analysis, machine learning, and visualization techniques
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>42 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>300 Students</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$89</span>
              <span className="text-gray-400 line-through ml-2">$150</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">32 Weeks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Card 4 - This will be hidden on mobile, shown on desktop */}
      <div className="hidden lg:block group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="WordPress" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Popular
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">CMS</span>
            <span className="px-3 py-1 bg-pink-100 text-pink-600 text-xs font-medium rounded-full">WordPress</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            WordPress For Everyone: Unlock Your Creativity Online
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Create stunning websites without coding using WordPress and page builders
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>25 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>350 Students</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$39</span>
              <span className="text-gray-400 line-through ml-2">$69</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">15 Weeks</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* More Courses Grid (Second Row - Hidden on mobile, shown on larger screens) */}
    <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
      {/* Course Card 5 */}
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Web Design" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Hot
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-yellow-100 text-yellow-600 text-xs font-medium rounded-full">Design</span>
            <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full">Responsive</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            Web Design Wizardry: Mastering Responsive Websites
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Learn to create beautiful, responsive websites that work on all devices
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>18 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>80 Students</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$28</span>
              <span className="text-gray-400 line-through ml-2">$45</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">12 Weeks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Card 6 */}
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Digital Marketing" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Trending
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-teal-100 text-teal-600 text-xs font-medium rounded-full">Marketing</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">SEO</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            Digital Marketing Mastery: From Beginner to Expert
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Learn SEO, social media marketing, and digital advertising strategies
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>35 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>420 Students</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$75</span>
              <span className="text-gray-400 line-through ml-2">$110</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">20 Weeks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Card 7 */}
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Mobile App" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            New
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full">Mobile</span>
            <span className="px-3 py-1 bg-pink-100 text-pink-600 text-xs font-medium rounded-full">App</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            Mobile App Development: iOS & Android Mastery
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Build native and cross-platform mobile applications from scratch
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>45 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>280 Students</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$95</span>
              <span className="text-gray-400 line-through ml-2">$150</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">30 Weeks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Card 8 */}
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Python Programming" 
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Bestseller
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">5.0</span>
          </div>
        </div>
        
        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">Python</span>
            <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full">Programming</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            Python Programming: From Zero to Hero
          </h3>
          
          <p className="text-gray-600 text-sm mb-4">
            Master Python programming language with hands-on projects and exercises
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>38 Lessons</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
              </svg>
              <span>520 Students</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-gray-800">$55</span>
              <span className="text-gray-400 line-through ml-2">$90</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">22 Weeks</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* View All Courses Button */}
    <div className="text-center mt-12">
      <button className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-xl transition-all duration-300 font-medium text-lg group">
        View All Courses
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  </div>

  {/* Stats Banner */}
  <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-2">30K+</div>
          <div className="text-blue-100 font-medium">Satisfied Students</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-2">6,561+</div>
          <div className="text-blue-100 font-medium">Active Students</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-2">6,500+</div>
          <div className="text-blue-100 font-medium">Class Completed</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-2">400+</div>
          <div className="text-blue-100 font-medium">Experts Instructors</div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* //next */}
{/* FAQ Section */}
<section className="py-20 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 px-4">

    {/* LEFT SIDE TEXT + FAQ */}
    <div className="animate-[slideLeft_1s_ease-out]">

      <p className="text-[#f58b22] font-semibold tracking-wide">FAQ’S</p>

      <h2 className="text-4xl font-bold leading-snug mt-2">
        We Are Always Ensure <span className="text-[#00c4c5]">Best</span> <br />
        Course For Your Learning
      </h2>

      {/* Underline Brush Effect */}
      <div className="w-40 h-2 bg-[#f58b22] rounded-full mt-1 opacity-80"></div>

      {/* FAQ BOXES */}
      <div className="mt-10 space-y-5">

        {/* FAQ 1 */}
        <div className="bg-white rounded-xl shadow-lg px-6 py-5 cursor-pointer hover:shadow-xl transition">
          <div className="flex justify-between items-center text-lg font-semibold">
            <p>How Long Should A Business Plan Be?</p>
            <span className="text-2xl text-gray-500">›</span>
          </div>
        </div>

        {/* FAQ 2 Expanded */}
        <div className="bg-white rounded-xl shadow-lg px-6 py-6 border-l-4 border-[#6b38ff]">
          <div className="flex justify-between items-center text-lg font-semibold text-[#6b38ff]">
            <p>What Is Included In Your Services?</p>
            <span className="text-2xl">⌄</span>
          </div>

          <p className="mt-3 text-gray-500 text-sm leading-relaxed">
            There are many variations of passages lorem ipsum but the majority
            have suffered alteration in some form, by injected humour.
          </p>
        </div>

        {/* FAQ 3 */}
        <div className="bg-white rounded-xl shadow-lg px-6 py-5 cursor-pointer hover:shadow-xl transition">
          <div className="flex justify-between items-center text-lg font-semibold">
            <p>What Type Of Company Is Measured?</p>
            <span className="text-2xl text-gray-500">›</span>
          </div>
        </div>

      </div>
    </div>

    {/* RIGHT SIDE IMAGES */}
    <div className="relative animate-[slideRight_1s_ease-out] flex justify-center">

      {/* Decorative background shapes */}
      <div className="absolute -left-10 top-10 w-32 h-32 bg-[#eef7ff] rounded-2xl rotate-12"></div>
      <div className="absolute bottom-0 left-20 w-40 h-40 bg-[#00c4c50f] rounded-full"></div>
      <div className="absolute top-20 -right-6 w-24 h-24 bg-[#ffefe0] rounded-xl"></div>

      {/* MAIN BIG IMAGE */}
      <div className="w-80 h-80 rounded-[30px] border-4 border-[#00c4c5] shadow-xl overflow-hidden z-10">
        <img
          src="https://images.pexels.com/photos/3184312/pexels-photo-3184312.jpeg"
          className="w-full h-full object-cover"
        />
      </div>

      {/* SMALL IMAGE 1 */}
      <div className="absolute top-16 right-10 w-40 h-44 rounded-2xl shadow-xl overflow-hidden bg-white">
        <img
          src="https://images.pexels.com/photos/1181395/pexels-photo-1181395.jpeg"
          className="w-full h-full object-cover"
        />
      </div>

      {/* SMALL IMAGE 2 */}
      <div className="absolute bottom-10 right-20 w-44 h-52 rounded-2xl shadow-xl overflow-hidden bg-white">
        <img
          src="https://images.pexels.com/photos/3184661/pexels-photo-3184661.jpeg"
          className="w-full h-full object-cover"
        />
      </div>

    </div>

  </div>

  {/* Animations */}
  <style>{`
    @keyframes slideLeft {
      0% { opacity: 0; transform: translateX(-40px); }
      100% { opacity: 1; transform: translateX(0); }
    }

    @keyframes slideRight {
      0% { opacity: 0; transform: translateX(40px); }
      100% { opacity: 1; transform: translateX(0); }
    }
  `}</style>
</section>

{/* another */}
{/* ====== OUR EXPERT TEAM SECTION ====== */}
<section className="relative py-16 md:py-24 bg-white overflow-hidden">
  {/* Background decorative elements */}
  <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50 rounded-full opacity-30 -translate-x-32 -translate-y-32"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-50 rounded-full opacity-30 translate-x-40 translate-y-40"></div>
  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full opacity-20"></div>
  
  {/* Geometric pattern overlay */}
  <div className="absolute inset-0 overflow-hidden opacity-5">
    <div className="absolute top-20 left-10 w-32 h-32 border-4 border-blue-200 rounded-full"></div>
    <div className="absolute top-40 right-20 w-24 h-24 border-4 border-purple-200 rounded-full"></div>
    <div className="absolute bottom-40 left-20 w-20 h-20 border-4 border-green-200 rounded-full"></div>
  </div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Section Header */}
    <div className="text-center mb-12 md:mb-16">
      <div className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-3">
        OUR EXPERT TEAM
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
        Our Expert Instructor
      </h2>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Learn from industry experts with years of experience in their respective fields
      </p>
    </div>

    {/* Instructors Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
      {/* Instructor 1 */}
      <div className="group relative">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
          {/* Instructor Image */}
          <div className="relative h-72 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Adlot Carone" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Social Icons Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          {/* Instructor Info */}
          <div className="p-6 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Adlot Carone</h3>
            <div className="text-blue-600 font-medium mb-3">UI/UX Designer</div>
            <p className="text-gray-600 text-sm mb-4">
              8+ years experience in creating beautiful user interfaces and experiences
            </p>
            {/* Skills */}
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">Figma</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs rounded-full">Adobe XD</span>
              <span className="px-3 py-1 bg-green-100 text-green-600 text-xs rounded-full">Sketch</span>
            </div>
          </div>
          
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 transform rotate-45 translate-x-6 -translate-y-6"></div>
          </div>
        </div>
      </div>

      {/* Instructor 2 */}
      <div className="group relative">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
          <div className="relative h-72 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Sarah Johnson" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="p-6 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Sarah Johnson</h3>
            <div className="text-blue-600 font-medium mb-3">Full Stack Developer</div>
            <p className="text-gray-600 text-sm mb-4">
              Expert in JavaScript, React, Node.js with 10+ years of development experience
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-red-100 text-red-600 text-xs rounded-full">React</span>
              <span className="px-3 py-1 bg-green-100 text-green-600 text-xs rounded-full">Node.js</span>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-600 text-xs rounded-full">MongoDB</span>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-purple-100 transform rotate-45 translate-x-6 -translate-y-6"></div>
          </div>
        </div>
      </div>

      {/* Instructor 3 */}
      <div className="group relative">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
          <div className="relative h-72 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Michael Chen" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="p-6 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Michael Chen</h3>
            <div className="text-blue-600 font-medium mb-3">Data Scientist</div>
            <p className="text-gray-600 text-sm mb-4">
              PhD in Machine Learning with 12+ years in AI and data analysis projects
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-xs rounded-full">Python</span>
              <span className="px-3 py-1 bg-teal-100 text-teal-600 text-xs rounded-full">TensorFlow</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs rounded-full">PyTorch</span>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-green-100 transform rotate-45 translate-x-6 -translate-y-6"></div>
          </div>
        </div>
      </div>

      {/* Instructor 4 */}
      <div className="group relative">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
          <div className="relative h-72 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Emma Wilson" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="p-6 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Emma Wilson</h3>
            <div className="text-blue-600 font-medium mb-3">Digital Marketing Manager</div>
            <p className="text-gray-600 text-sm mb-4">
              Expert in SEO, social media marketing with 9+ years of experience
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-teal-100 text-teal-600 text-xs rounded-full">SEO</span>
              <span className="px-3 py-1 bg-pink-100 text-pink-600 text-xs rounded-full">Social Media</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">Google Ads</span>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-100 transform rotate-45 translate-x-6 -translate-y-6"></div>
          </div>
        </div>
      </div>

      {/* Instructor 5 */}
      <div className="group relative">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
          <div className="relative h-72 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="David Miller" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="p-6 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-1">David Miller</h3>
            <div className="text-blue-600 font-medium mb-3">Business Consultant</div>
            <p className="text-gray-600 text-sm mb-4">
              MBA graduate with 15+ years helping businesses grow and optimize operations
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-green-100 text-green-600 text-xs rounded-full">Strategy</span>
              <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs rounded-full">Management</span>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-xs rounded-full">Finance</span>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-red-100 transform rotate-45 translate-x-6 -translate-y-6"></div>
          </div>
        </div>
      </div>

      {/* Instructor 6 */}
      <div className="group relative">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
          <div className="relative h-72 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Lisa Rodriguez" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="p-6 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Lisa Rodriguez</h3>
            <div className="text-blue-600 font-medium mb-3">Cybersecurity Expert</div>
            <p className="text-gray-600 text-sm mb-4">
              Certified ethical hacker with 11+ years securing enterprise systems
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">Network Security</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">Ethical Hacking</span>
              <span className="px-3 py-1 bg-red-100 text-red-600 text-xs rounded-full">Pen Testing</span>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-100 transform rotate-45 translate-x-6 -translate-y-6"></div>
          </div>
        </div>
      </div>
    </div>

    {/* View All Team Button */}
    <div className="text-center mt-12">
      <button className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-xl transition-all duration-300 font-medium text-lg group">
        View All Team Members
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  </div>
</section>

{/* another */}

{/* ====== TESTIMONIALS SECTION ====== */}
<section className="relative py-16 md:py-24 bg-gray-50 overflow-hidden">
  {/* Background decorative elements */}
  <div className="absolute top-10 left-10 w-20 h-20 bg-blue-100 rounded-full opacity-50"></div>
  <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-100 rounded-full opacity-50"></div>
  <div className="absolute top-1/4 right-20 w-16 h-16 bg-yellow-100 rounded-full opacity-30"></div>
  <div className="absolute bottom-1/4 left-20 w-24 h-24 bg-green-100 rounded-full opacity-30"></div>
  
  {/* Pattern overlay */}
  <div className="absolute inset-0 overflow-hidden opacity-10">
    <div className="absolute top-0 left-0 w-full h-full">
      <div className="grid grid-cols-6 gap-4">
        {[...Array(36)].map((_, i) => (
          <div key={i} className="h-20 border-t border-r border-gray-300"></div>
        ))}
      </div>
    </div>
  </div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Section Header */}
    <div className="text-center mb-12 md:mb-16">
      <div className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-3">
        OUR TESTIMONIALS
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
        Peoples Say About
        <span className="text-blue-600"> Eduhive</span>
      </h2>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Hear what our students and partners have to say about their learning journey with us
      </p>
    </div>

    {/* Testimonials Slider Container */}
    <div className="relative overflow-hidden h-[400px] md:h-[350px] mb-12">
      {/* Testimonials Slider Track */}
      <div className="absolute inset-0 flex animate-slide">
        {/* Testimonial 1 */}
        <div className="min-w-full md:min-w-1/2 lg:min-w-1/3 p-4">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full p-6 md:p-8 border border-gray-100 hover:border-blue-200 relative">
            {/* Quote Icon */}
            <div className="absolute top-6 right-6 text-blue-100 text-5xl">
              "
            </div>
            
            {/* Rating */}
            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            {/* Testimonial Text */}
            <p className="text-gray-700 text-lg mb-6 italic">
              "Aonsectetur adipiscing elit. Aenean scelerisque augue vitae consequat Juisque eget congue."
            </p>
            
            {/* Author */}
            <div className="flex items-center pt-6 border-t border-gray-100">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
                  alt="Sarah Albert" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Sarah Albert</h4>
                <p className="text-blue-600 text-sm">Managing Director</p>
              </div>
            </div>
            
            {/* Decorative corner */}
            <div className="absolute bottom-0 left-0 w-16 h-16 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-50 transform rotate-45 -translate-x-8 translate-y-8"></div>
            </div>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="min-w-full md:min-w-1/2 lg:min-w-1/3 p-4">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full p-6 md:p-8 border border-gray-100 hover:border-purple-200 relative">
            <div className="absolute top-6 right-6 text-purple-100 text-5xl">
              "
            </div>
            
            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-700 text-lg mb-6 italic">
              "Can you make pink a little more pinkish? Can you remove my double chin on my business card photo? I don't like the way it looks can you make the blue?"
            </p>
            
            <div className="flex items-center pt-6 border-t border-gray-100">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
                  alt="Kevin Martin" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Kevin Martin</h4>
                <p className="text-purple-600 text-sm">Managing Director</p>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-16 h-16 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-50 transform rotate-45 -translate-x-8 translate-y-8"></div>
            </div>
          </div>
        </div>

        {/* Testimonial 3 */}
        <div className="min-w-full md:min-w-1/2 lg:min-w-1/3 p-4">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full p-6 md:p-8 border border-gray-100 hover:border-green-200 relative">
            <div className="absolute top-6 right-6 text-green-100 text-5xl">
              "
            </div>
            
            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-700 text-lg mb-6 italic">
              "I really like the colour but can you change it, yet is there a way we can make the page feel more introductory without being cheesy can't you?"
            </p>
            
            <div className="flex items-center pt-6 border-t border-gray-100">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
                  alt="Alex Johnson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Alex Johnson</h4>
                <p className="text-green-600 text-sm">Marketing Manager</p>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-16 h-16 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-50 transform rotate-45 -translate-x-8 translate-y-8"></div>
            </div>
          </div>
        </div>

        {/* Testimonial 4 */}
        <div className="min-w-full md:min-w-1/2 lg:min-w-1/3 p-4">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full p-6 md:p-8 border border-gray-100 hover:border-yellow-200 relative">
            <div className="absolute top-6 right-6 text-yellow-100 text-5xl">
              "
            </div>
            
            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-700 text-lg mb-6 italic">
              "The courses are well-structured and the instructors are knowledgeable. I've significantly improved my skills and landed a better job!"
            </p>
            
            <div className="flex items-center pt-6 border-t border-gray-100">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img 
                  src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
                  alt="Maria Garcia" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Maria Garcia</h4>
                <p className="text-yellow-600 text-sm">Software Developer</p>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-16 h-16 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-50 transform rotate-45 -translate-x-8 translate-y-8"></div>
            </div>
          </div>
        </div>

        {/* Duplicate slides for infinite loop effect */}
        {/* Testimonial 1 (Duplicate) */}
        <div className="min-w-full md:min-w-1/2 lg:min-w-1/3 p-4">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full p-6 md:p-8 border border-gray-100 hover:border-blue-200 relative">
            <div className="absolute top-6 right-6 text-blue-100 text-5xl">
              "
            </div>
            
            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            <p className="text-gray-700 text-lg mb-6 italic">
              "Aonsectetur adipiscing elit. Aenean scelerisque augue vitae consequat Juisque eget congue."
            </p>
            
            <div className="flex items-center pt-6 border-t border-gray-100">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
                  alt="Sarah Albert" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Sarah Albert</h4>
                <p className="text-blue-600 text-sm">Managing Director</p>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-16 h-16 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-50 transform rotate-45 -translate-x-8 translate-y-8"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Dots Navigation */}
    <div className="flex justify-center space-x-3 mb-12">
      {[...Array(4)].map((_, i) => (
        <button key={i} className={`w-3 h-3 rounded-full transition-all duration-300 ${i === 0 ? 'bg-blue-600 w-8' : 'bg-gray-300 hover:bg-gray-400'}`}></button>
      ))}
    </div>

    {/* Company Logos */}
    {/* <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center mb-16">
      <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
        <div className="text-2xl font-bold text-gray-800 mb-1">Google</div>
        <div className="text-xs text-gray-500">Partner</div>
      </div>
      <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
        <div className="text-2xl font-bold text-gray-800 mb-1">Microsoft</div>
        <div className="text-xs text-gray-500">Partner</div>
      </div>
      <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
        <div className="text-2xl font-bold text-gray-800 mb-1">Adobe</div>
        <div className="text-xs text-gray-500">Partner</div>
      </div>
      <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
        <div className="text-2xl font-bold text-gray-800 mb-1">IBM</div>
        <div className="text-xs text-gray-500">Partner</div>
      </div>
      <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
        <div className="text-2xl font-bold text-gray-800 mb-1">Apple</div>
        <div className="text-xs text-gray-500">Partner</div>
      </div>
      <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
        <div className="text-2xl font-bold text-gray-800 mb-1">Amazon</div>
        <div className="text-xs text-gray-500">Partner</div>
      </div>
    </div> */}

    {/* Call to Action */}
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 border-4 border-white rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 border-4 border-white rounded-full translate-x-20 translate-y-20"></div>
      </div>
      
      <div className="relative z-10">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Ready to Start Your Learning Journey?
        </h3>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          Join thousands of successful students who have transformed their careers with Eduhive
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-medium text-lg">
            Get Started Now
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-medium text-lg">
            Schedule a Demo
          </button>
        </div>
      </div>
    </div>
  </div>

  {/* footer */}

  {/* ====== FOOTER SECTION ====== */}
<footer className="relative bg-gray-900 text-white pt-16 md:pt-24 pb-8 overflow-hidden">
  {/* Background decorative elements */}
  <div className="absolute top-0 left-0 w-64 h-64 bg-blue-900 rounded-full opacity-10 -translate-x-32 -translate-y-32"></div>
  <div className="absolute top-0 right-0 w-80 h-80 bg-purple-900 rounded-full opacity-10 translate-x-40 -translate-y-40"></div>
  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-900 to-purple-900 rounded-full opacity-5"></div>
  
  {/* Pattern overlay */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-20 left-10 w-32 h-32 border-2 border-blue-500 rounded-full"></div>
    <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-purple-500 rounded-full"></div>
    <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-green-500 rounded-full"></div>
  </div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Newsletter Section */}
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-10 mb-16 shadow-2xl">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Logo and Text */}
        <div className="lg:w-1/2">
          <div className="flex items-center mb-4">
            <div className="text-3xl font-bold">Eduhive</div>
            <div className="ml-3 text-sm bg-white/20 px-3 py-1 rounded-full">HOME & CONFERENCE</div>
          </div>
          <p className="text-blue-100 text-lg">
            Stay updated with our latest courses, tutorials, and educational resources
          </p>
        </div>
        
        {/* Newsletter Form */}
        <div className="lg:w-1/2">
          <div className="bg-white rounded-xl p-1 flex shadow-lg">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-grow px-6 py-4 rounded-l-xl text-gray-800 focus:outline-none"
            />
            <button className="bg-blue-700 text-white px-8 py-4 rounded-xl hover:bg-blue-800 transition-colors font-medium whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
          <p className="text-blue-200 text-sm mt-4 text-center lg:text-right">
            Join 50,000+ subscribers who receive our weekly newsletter
          </p>
        </div>
      </div>
    </div>

    {/* Main Footer Content */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
      {/* About Us Column */}
      <div>
        <h3 className="text-xl font-bold mb-6 text-white">About Us</h3>
        <p className="text-gray-400 mb-6 leading-relaxed">
          Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a lacinia curabitur lacinia mollis
        </p>
        
        {/* Contact Information */}
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-400 text-sm">2683 Smith Street, Boston - 02110</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-400 text-sm">needhelp@company.com</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-400 text-sm">+61 2032 0024</p>
            </div>
          </div>
        </div>
        
        {/* Social Icons */}
        <div className="flex space-x-4 mt-6">
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Quick Links Column */}
      <div>
        <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              About Eduhive
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Our Courses
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Instructors
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Instructor Details
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Contact Us
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Terms of Service
            </a>
          </li>
        </ul>
      </div>

      {/* Courses Column */}
      <div>
        <h3 className="text-xl font-bold mb-6 text-white">Courses</h3>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Apps Development
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Digital Marketing
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Graphics Design
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              UI/UX Design
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Data Science
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Web Development
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Business Management
            </a>
          </li>
        </ul>
      </div>

      {/* Gallery Column */}
      <div>
        <h3 className="text-xl font-bold mb-6 text-white">Our Gallery</h3>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="aspect-square rounded-lg overflow-hidden cursor-pointer group">
              <img 
                src={`https://images.unsplash.com/photo-${1500000000000 + item * 100000}?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80`}
                alt={`Gallery ${item}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-sm mt-4">
          Explore our learning environment and student activities through our gallery
        </p>
      </div>
    </div>

    {/* Copyright Section */}
    <div className="pt-8 mt-8 border-t border-gray-800">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-400 text-sm">
            © 2025 by Eduhive HTML Template. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Designed with for better education
          </p>
        </div>
        
        <div className="flex flex-wrap gap-6">
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Sitemap</a>
        </div>
      </div>
      
      {/* Back to Top Button */}
      <div className="text-center mt-8">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center text-gray-400 hover:text-white transition-colors text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          Back to Top
        </button>
      </div>
    </div>
  </div>

  {/* Footer Bottom Design */}
  <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600"></div>
</footer>

  {/* Animation Styles */}
  <style jsx>{`
    @keyframes slide {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(calc(-100% / 3));
      }
    }
    
    .animate-slide {
      animation: slide 20s linear infinite;
      width: calc(400% / 3); /* 4 slides + duplicates */
    }
    
    @media (max-width: 768px) {
      @keyframes slide {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(-50%);
        }
      }
      
      .animate-slide {
        animation: slide 20s linear infinite;
        width: 200%;
      }
    }
    
    .animate-slide:hover {
      animation-play-state: paused;
    }
    
    .group:hover .animate-slide {
      animation-play-state: paused;
    }
  `}</style>
</section>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fadeInLeft {
          animation: fadeInLeft 1s ease-out forwards;
          animation-delay: 0.3s;
        }
        
        .animate-fadeInRight {
          animation: fadeInRight 1s ease-out forwards;
          animation-delay: 0.3s;
        }
      `}</style>
    </>
  )
}

export default App