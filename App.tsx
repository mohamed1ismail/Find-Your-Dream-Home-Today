import { useState } from 'react';
import { ChevronRight, Home, Building2, Phone, Mail, MapPin, Star, Users, Award, Menu, X, Sparkles, TrendingUp, Clock, Heart, Zap, Target, ArrowRight, Globe, Compass, Key, Shield, CheckCircle } from 'lucide-react';

const RealEstateWebsite = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const properties = [
    {
      id: 1,
      title: "Luxury Villa Marina",
      price: "$850,000",
      beds: 4,
      baths: 3,
      area: "3,500 sqft",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Modern Downtown Apartment",
      price: "$450,000",
      beds: 2,
      baths: 2,
      area: "1,800 sqft",
      image: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Suburban Family Home",
      price: "$650,000",
      beds: 5,
      baths: 3,
      area: "4,200 sqft",
      image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=400&h=300&fit=crop"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Homeowner",
      content: "Exceptional service! They helped us find our dream home in just two weeks. The team was professional and attentive to all our needs.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Property Investor",
      content: "I've worked with many real estate agencies, but none compare to their expertise and market knowledge. Highly recommended!",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "First-time Buyer",
      content: "As a first-time buyer, I was nervous about the process. They guided me through everything with patience and expertise.",
      rating: 5
    }
  ];

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg shadow-xl border-b border-blue-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl shadow-lg">
                <Building2 className="h-8 w-8 text-white animate-bounce-slow" />
              </div>
              <span className="ml-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">PrimeEstate</span>
              <Sparkles className="h-5 w-5 text-yellow-500 ml-2 animate-pulse" />
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('hero')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('properties')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Properties
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('hero')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('properties')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                Properties
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Section 1: Hero Section */}
      <section id="hero" className="pt-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-purple-400 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-indigo-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeIn relative">
              <div className="absolute -top-4 -right-4 animate-float">
                <Home className="h-8 w-8 text-blue-400 opacity-30" />
              </div>
              <div className="absolute -top-8 left-20 animate-bounce-slow" style={{animationDelay: '0.5s'}}>
                <Key className="h-6 w-6 text-yellow-500 opacity-40" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Find Your Dream <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">Home</span> Today
                <Zap className="inline h-8 w-8 text-yellow-500 ml-2 animate-pulse drop-shadow-lg" />
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Discover exceptional properties with our expert real estate services. 
                We make your property journey seamless and successful.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('properties')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:via-purple-600 hover:to-blue-800 transition-all transform hover:scale-105 flex items-center justify-center group animate-pulse-glow shadow-2xl hover:shadow-blue-500/50"
                >
                  Explore Properties
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:animate-bounce-slow" />
                  <Compass className="ml-1 h-4 w-4 animate-rotate-slow" />
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 border-2 border-blue-600 bg-transparent text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all group shadow-lg hover:shadow-xl hover:shadow-blue-500/50"
                >
                  Get Consultation
                  <Phone className="inline ml-2 h-4 w-4 group-hover:animate-shake" />
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12">
                <div className="group hover:scale-105 transition-transform bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl">
                  <div className="flex items-center justify-center mb-2">
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">500+</p>
                    <TrendingUp className="h-6 w-6 text-green-500 ml-2 animate-bounce-slow drop-shadow-lg" />
                  </div>
                  <p className="text-gray-700 font-medium">Properties Sold</p>
                </div>
                <div className="group hover:scale-105 transition-transform bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl">
                  <div className="flex items-center justify-center mb-2">
                    <p className="text-3xl font-bold bg-gradient-to-r from-red-500 to-pink-600 bg-clip-text text-transparent">98%</p>
                    <Heart className="h-6 w-6 text-red-500 ml-2 animate-pulse drop-shadow-lg" />
                  </div>
                  <p className="text-gray-700 font-medium">Happy Clients</p>
                </div>
                <div className="group hover:scale-105 transition-transform bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl">
                  <div className="flex items-center justify-center mb-2">
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">15+</p>
                    <Clock className="h-6 w-6 text-blue-500 ml-2 animate-rotate-slow drop-shadow-lg" />
                  </div>
                  <p className="text-gray-700 font-medium">Years Experience</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop" 
                alt="Luxury Home"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg animate-float">
                <div className="flex items-center space-x-2">
                  <Award className="h-10 w-10 text-yellow-500 animate-bounce-slow" />
                  <div>
                    <p className="font-bold text-gray-900">Best Agency</p>
                    <p className="text-sm text-gray-600">Award Winner 2024</p>
                  </div>
                  <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse ml-2" />
                </div>
              </div>
              
              {/* Floating Icons */}
              <div className="absolute top-10 right-10 animate-float" style={{animationDelay: '1s'}}>
                <Globe className="h-6 w-6 text-blue-300 opacity-50" />
              </div>
              <div className="absolute bottom-20 right-5 animate-bounce-slow" style={{animationDelay: '2s'}}>
                <Target className="h-5 w-5 text-green-400 opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Properties */}
      <section id="properties" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 relative">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-20 h-20 bg-blue-400 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 bg-purple-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 animate-float">
              <Sparkles className="h-6 w-6 text-yellow-500 opacity-60" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">Featured Properties</span>
              <Building2 className="inline h-8 w-8 text-blue-600 ml-3 animate-bounce-slow drop-shadow-lg" />
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our handpicked selection of premium properties that match your lifestyle
            </p>
            <div className="absolute -bottom-2 right-1/4 animate-pulse">
              <CheckCircle className="h-5 w-5 text-green-500 opacity-50" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div 
                key={property.id} 
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 transition-all transform hover:-translate-y-3 group relative border border-white/50"
              >
                <div className="relative">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-48 object-cover"
                  />
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center animate-pulse-glow shadow-lg">
                    For Sale
                    <Zap className="h-3 w-3 ml-1 animate-bounce-slow" />
                  </span>
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="h-5 w-5 text-red-500 animate-pulse" />
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-br from-white to-blue-50/30">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
                  <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">{property.price}</p>
                  <div className="flex justify-between text-gray-600 text-sm mb-4">
                    <span className="flex items-center">
                      <Home className="h-4 w-4 mr-1" />
                      {property.beds} Beds
                    </span>
                    <span>{property.baths} Baths</span>
                    <span>{property.area}</span>
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white rounded-xl hover:from-gray-800 hover:via-blue-800 hover:to-purple-800 transition-all group flex items-center justify-center shadow-lg hover:shadow-xl">
                    View Details
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:animate-bounce-slow" />
                    <Key className="h-3 w-3 ml-1 animate-pulse" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: About Us & Testimonials */}
      <section id="about" className="py-20 bg-gradient-to-br from-white via-blue-50/20 to-purple-50/20 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-32 right-32 w-24 h-24 bg-blue-400 rounded-full blur-2xl"></div>
          <div className="absolute bottom-32 left-32 w-36 h-36 bg-purple-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 relative">
                <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">Why Choose PrimeEstate</span>
                <Shield className="inline h-8 w-8 text-green-600 ml-3 animate-bounce-slow drop-shadow-lg" />
                <div className="absolute -top-2 -right-8 animate-pulse">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                </div>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 15 years of excellence in real estate, we've helped thousands of families 
                find their perfect homes. Our commitment to transparency, integrity, and exceptional 
                service sets us apart.
              </p>
              <div className="space-y-4">
                <div className="flex items-start group hover:scale-105 transition-transform bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl">
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-full p-3 mr-4 animate-pulse-glow shadow-lg">
                    <Users className="h-6 w-6 text-blue-600 group-hover:animate-bounce-slow" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 flex items-center">
                      Expert Team
                      <TrendingUp className="h-4 w-4 text-green-500 ml-2 animate-pulse" />
                    </h3>
                    <p className="text-gray-600">Professional agents with deep market knowledge</p>
                  </div>
                </div>
                <div className="flex items-start group hover:scale-105 transition-transform bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl">
                  <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full p-3 mr-4 animate-float shadow-lg">
                    <Award className="h-6 w-6 text-yellow-600 group-hover:animate-rotate-slow" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 flex items-center">
                      Award Winning
                      <Sparkles className="h-4 w-4 text-yellow-500 ml-2 animate-pulse" />
                    </h3>
                    <p className="text-gray-600">Recognized as the best real estate agency 2024</p>
                  </div>
                </div>
                <div className="flex items-start group hover:scale-105 transition-transform bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl">
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-full p-3 mr-4 animate-bounce-slow shadow-lg">
                    <Building2 className="h-6 w-6 text-green-600 group-hover:animate-float" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 flex items-center">
                      Premium Properties
                      <Key className="h-4 w-4 text-blue-500 ml-2 animate-rotate-slow" />
                    </h3>
                    <p className="text-gray-600">Exclusive access to the finest properties</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <h3 className="text-2xl font-bold mb-6 relative">
                <span className="bg-gradient-to-r from-gray-900 via-red-700 to-pink-700 bg-clip-text text-transparent">What Our Clients Say</span>
                <Heart className="inline h-6 w-6 text-red-500 ml-2 animate-pulse drop-shadow-lg" />
                <div className="absolute -top-1 -right-4 animate-float">
                  <Star className="h-4 w-4 text-yellow-500" />
                </div>
              </h3>
              <div className="space-y-6">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm p-6 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all group relative border border-white/50 shadow-lg">
                    <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                    </div>
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current animate-pulse" style={{animationDelay: `${i * 0.1}s`}} />
                      ))}
                      <Sparkles className="h-4 w-4 text-yellow-500 ml-2 animate-bounce-slow" />
                    </div>
                    <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Contact */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 right-32 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 relative">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 animate-float">
              <Phone className="h-8 w-8 text-blue-400 opacity-60" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">Get In Touch</span>
              <Mail className="inline h-8 w-8 text-blue-400 ml-3 animate-bounce-slow drop-shadow-lg" />
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Ready to find your dream property? Contact us today for a free consultation
            </p>
            <div className="absolute -bottom-4 right-1/3 animate-pulse">
              <Target className="h-5 w-5 text-green-400 opacity-50" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl relative animate-slide-in-left border border-white/20">
              <div className="absolute -top-3 -right-3 animate-float">
                <Zap className="h-6 w-6 text-yellow-500 opacity-70" />
              </div>
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">Send Us a Message</span>
                <ArrowRight className="h-6 w-6 text-blue-600 ml-2 animate-bounce-slow" />
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <textarea
                  placeholder="Tell us about your property needs..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
                <button
                  className="w-full py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all font-semibold flex items-center justify-center group animate-pulse-glow shadow-xl hover:shadow-2xl hover:shadow-blue-500/50"
                >
                  Send Message
                  <Mail className="h-5 w-5 ml-2 group-hover:animate-bounce-slow" />
                  <Sparkles className="h-4 w-4 ml-1 animate-pulse" />
                </button>
              </div>
            </div>
            
            <div className="text-white space-y-8 animate-slide-in-right">
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Contact Information</span>
                  <Globe className="h-6 w-6 ml-2 animate-rotate-slow drop-shadow-lg" />
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center group hover:scale-105 transition-transform">
                    <MapPin className="h-6 w-6 mr-4 text-blue-400 animate-bounce-slow" />
                    <div>
                      <p className="font-semibold flex items-center">
                        Office Address
                        <Target className="h-4 w-4 ml-2 text-green-400 animate-pulse" />
                      </p>
                      <p className="text-gray-300">123 Business Avenue, Los Angeles, California, USA</p>
                    </div>
                  </div>
                  <div className="flex items-center group hover:scale-105 transition-transform">
                    <Mail className="h-6 w-6 mr-4 text-blue-400 animate-float" />
                    <div>
                      <p className="font-semibold flex items-center">
                        Email Address
                        <ArrowRight className="h-4 w-4 ml-2 text-green-400 animate-pulse" />
                      </p>
                      <p className="text-gray-300">info@primeestate.com</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  Office Hours
                  <Clock className="h-5 w-5 ml-2 animate-rotate-slow" />
                </h3>
                <div className="space-y-2 text-gray-300">
                  <p className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-400 animate-pulse" />
                    Monday - Friday: 9:00 AM - 7:00 PM
                  </p>
                  <p className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-400 animate-pulse" style={{animationDelay: '0.2s'}} />
                    Saturday: 10:00 AM - 5:00 PM
                  </p>
                  <p className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-yellow-400 animate-pulse" style={{animationDelay: '0.4s'}} />
                    Sunday: By Appointment Only
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white py-12 relative overflow-hidden">
        {/* Floating Background Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-4 left-10 animate-float opacity-10">
            <Home className="h-12 w-12 text-blue-400" />
          </div>
          <div className="absolute top-8 right-20 animate-bounce-slow opacity-10" style={{animationDelay: '1s'}}>
            <Building2 className="h-10 w-10 text-blue-400" />
          </div>
          <div className="absolute bottom-4 left-1/4 animate-pulse opacity-10" style={{animationDelay: '2s'}}>
            <Key className="h-8 w-8 text-yellow-400" />
          </div>
          <div className="absolute bottom-6 right-1/3 animate-rotate-slow opacity-10" style={{animationDelay: '0.5s'}}>
            <Globe className="h-6 w-6 text-green-400" />
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6 group">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-2xl shadow-xl mr-3">
                <Building2 className="h-8 w-8 text-white animate-bounce-slow group-hover:animate-rotate-slow" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">PrimeEstate</span>
              <div className="ml-4 flex space-x-2">
                <div className="bg-yellow-500/20 p-1 rounded-full">
                  <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
                </div>
                <div className="bg-red-500/20 p-1 rounded-full">
                  <Heart className="h-4 w-4 text-red-400 animate-pulse" style={{animationDelay: '0.3s'}} />
                </div>
                <div className="bg-yellow-500/20 p-1 rounded-full">
                  <Star className="h-4 w-4 text-yellow-400 animate-pulse" style={{animationDelay: '0.6s'}} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RealEstateWebsite;
