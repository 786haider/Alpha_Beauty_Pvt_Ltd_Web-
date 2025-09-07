"use client"

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Star, Check, Phone, Mail, MapPin, Leaf, Droplets, Sparkles, Heart, Users, Award, Shield } from 'lucide-react';

const AlphaBeautyWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const [cartItems, setCartItems] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: "Herbal Acne Clear Soap",
      price: "Rs. 450",
      originalPrice: "Rs. 650",
      image: "🧼",
      description: "Natural herbal formula with Neem Alovera and Glycrine",
      benefits: ["Removes acne", "Deep cleansing", "100% natural"],
      rating: 4.8,
      reviews: 1250
    },
    {
      id: 2,
      name: "Scar Removal Beauty Bar",
      price: "Rs. 520",
      originalPrice: "Rs. 750",
      image: "🌿",
      description: "Advanced herbal blend for scar reduction and skin healing",
      benefits: ["Reduces scars", "Skin healing", "Gentle formula"],
      rating: 4.9,
      reviews: 980
    },
    {
      id: 3,
      name: "Spots Removal Herbal Soap",
      price: "Rs. 480",
      originalPrice: "Rs. 680",
      image: "✨",
      description: "Powerful natural ingredients for dark spots and blemishes",
      benefits: ["Removes dark spots", "Brightens skin", "Even skin tone"],
      rating: 4.7,
      reviews: 1100
    }
  ];

  const testimonials = [
    {
      name: "Fatima Ahmed",
      location: "Lahore",
      text: "Alpha Beauty soaps completely transformed my skin! My acne cleared up in just 3 weeks.",
      rating: 5,
      image: "👩"
    },
    {
      name: "Muhammad Ali",
      location: "Islamabad",
      text: "Best herbal soaps in Pakistan! My scars have faded significantly. Highly recommended!",
      rating: 5,
      image: "👨"
    },
    {
      name: "Ayesha Khan",
      location: "Karachi",
      text: "Natural ingredients, amazing results. My dark spots are almost gone!",
      rating: 5,
      image: "👩‍🦱"
    }
  ];

  const addToCart = () => {
    setCartItems(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-blue-600 bg-clip-text text-transparent">
                  Alpha Beauty
                </h1>
                <p className="text-xs text-black text-bold">Pvt Ltd</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-800 hover:text-green-600 transition-colors font-medium">Home</a>
              <a href="#products" className="text-gray-800 hover:text-green-600 transition-colors font-medium">Products</a>
              <a href="#about" className="text-gray-800 hover:text-green-600 transition-colors font-medium">About</a>
              <a href="#testimonials" className="text-gray-800 hover:text-green-600 transition-colors font-medium">Reviews</a>
              <a href="#contact" className="text-gray-800 hover:text-green-600 transition-colors font-medium">Contact</a>
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-800 hover:text-green-600 cursor-pointer transition-colors" />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                    {cartItems}
                  </span>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
            <div className="px-4 py-2 space-y-2">
              <a href="#home" className="block py-2 text-gray-800 hover:text-green-600">Home</a>
              <a href="#products" className="block py-2 text-gray-800 hover:text-green-600">Products</a>
              <a href="#about" className="block py-2 text-gray-800 hover:text-green-600">About</a>
              <a href="#testimonials" className="block py-2 text-gray-800 hover:text-green-600">Reviews</a>
              <a href="#contact" className="block py-2 text-gray-800 hover:text-green-600">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                  <Leaf className="w-4 h-4" />
                  <span>100% Natural & Herbal</span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Transform Your Skin with
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Nature's Power</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Premium herbal beauty soaps that naturally eliminate acne, reduce scars, and remove dark spots. 
                  Experience the pure essence of beautiful, healthy skin.
                </p>
              </div>

              <div className="flex flex-wrap gap-6">
                <div className="flex items-center space-x-2 text-green-700">
                  <Droplets className="w-5 h-5" />
                  <span className="font-medium">Deep Cleansing</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-700">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-medium">Skin Brightening</span>
                </div>
                <div className="flex items-center space-x-2 text-green-700">
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Gentle Care</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={addToCart}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Shop Now
                </button>
                <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-600 hover:text-white transition-all duration-300">
                  Learn More
                </button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">10K+</div>
                  <div className="text-gray-600 text-sm">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">4.9★</div>
                  <div className="text-gray-600 text-sm">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">3+</div>
                  <div className="text-gray-600 text-sm">Years Experience</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <div className="text-center space-y-6">
                  <div className="text-8xl">🧼</div>
                  <h3 className="text-2xl font-bold text-gray-900">Premium Herbal Soaps</h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-green-100 p-4 rounded-xl">
                      <Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <div className="text-sm font-medium text-green-800">Natural</div>
                    </div>
                    <div className="bg-blue-100 p-4 rounded-xl">
                      <Droplets className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-sm font-medium text-blue-800">Hydrating</div>
                    </div>
                    <div className="bg-purple-100 p-4 rounded-xl">
                      <Sparkles className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-sm font-medium text-purple-800">Effective</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-green-200/40 to-blue-200/40 rounded-3xl blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 px-4 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Our Products</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              Choose Your <span className="text-green-600">Perfect Match</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each soap is carefully crafted with premium herbal ingredients to target specific skin concerns
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="p-8">
                  <div className="text-center space-y-4">
                    <div className="text-6xl">{product.image}</div>
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <p className="text-gray-600">{product.description}</p>
                    
                    <div className="flex items-center justify-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="space-y-2">
                      {product.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center justify-center space-x-2 text-sm text-green-700">
                          <Check className="w-4 h-4" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <div className="text-center">
                        <span className="text-3xl font-bold text-green-600">{product.price}</span>
                        <span className="text-lg text-gray-500 line-through ml-2">{product.originalPrice}</span>
                      </div>
                      
                      <button
                        onClick={addToCart}
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  <Users className="w-4 h-4" />
                  <span>About Us</span>
                </div>
                <h2 className="text-4xl font-bold text-gray-900">
                  Founded with <span className="text-green-600">Love</span> for Natural Beauty
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Alpha Beauty Pvt Ltd was founded by <strong className="text-green-700">Haider Hussain</strong> with a vision to 
                  bring the power of nature to skincare. Based in the heart of Karachi, we've been transforming 
                  lives through our premium herbal beauty soaps.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Leaf className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">100% Natural</h4>
                    <p className="text-gray-600 text-sm">Only the finest herbal ingredients</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Dermatologist Tested</h4>
                    <p className="text-gray-600 text-sm">Safe for all skin types</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Award Winning</h4>
                    <p className="text-gray-600 text-sm">Recognized for quality & results</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Heart className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Made with Love</h4>
                    <p className="text-gray-600 text-sm">Crafted in Karachi, Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Our Mission</h4>
                <p className="text-gray-700">
                  To provide every person with access to premium, natural skincare solutions that reveal 
                  their natural beauty while caring for their skin's health and well-being.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-blue-600 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold">
                    HH
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Haider Hussain</h3>
                    <p className="text-green-600 font-medium">CEO & Founder</p>
                  </div>
                  <blockquote className="text-gray-600 italic">
                    "Every soap we create carries our commitment to natural beauty and the well-being of our customers. 
                    Your beautiful skin is our greatest achievement."
                  </blockquote>
                  <div className="bg-green-50 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-green-600">3+ Years</div>
                    <div className="text-gray-600">of Natural Beauty Innovation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 px-4 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              <Heart className="w-4 h-4" />
              <span>Customer Love</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              What Our <span className="text-green-600">Happy Customers</span> Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from real people who transformed their skin with Alpha Beauty
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-center italic">"{testimonial.text}"</p>
                  <div className="text-center space-y-2">
                    <div className="text-4xl">{testimonial.image}</div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-4 bg-white rounded-xl p-6 shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">4.9/5</div>
                <div className="text-gray-600">Overall Rating</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">3,330+</div>
                <div className="text-gray-600">Reviews</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">98%</div>
                <div className="text-gray-600">Recommend Us</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
              <Phone className="w-4 h-4" />
              <span>Get In Touch</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              Ready to <span className="text-green-600">Transform</span> Your Skin?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contact us today and start your journey to beautiful, healthy skin
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Alpha Beauty Pvt Ltd</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Our Location</h4>
                      <p className="text-gray-600">Plot C-7 Nazimabad<br />Karachi, Pakistan</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Phone</h4>
                      <p className="text-gray-600">+92 300 1234567</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <p className="text-gray-600">info@alphabeauty.pk</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-8 text-center">
                <h4 className="text-xl font-bold mb-4">Special Offer!</h4>
                <p className="text-lg mb-6">Get 25% OFF on your first order</p>
                <button className="bg-white text-green-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                  Claim Offer
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="+92 300 0000000"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea
                    rows= "4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Alpha Beauty</h3>
                  <p className="text-gray-400 text-sm">Pvt Ltd</p>
                </div>
              </div>
              <p className="text-gray-400">
                Premium herbal beauty soaps for naturally beautiful skin. Made with love in Karachi, Pakistan.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-green-700 transition-colors">
                  <span className="text-xs font-bold">f</span>
                </div>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 transition-colors">
                  <span className="text-xs font-bold">@</span>
                </div>
                <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-colors">
                  <span className="text-xs font-bold">📷</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-gray-400 hover:text-green-400 transition-colors">Home</a>
                <a href="#products" className="block text-gray-400 hover:text-green-400 transition-colors">Products</a>
                <a href="#about" className="block text-gray-400 hover:text-green-400 transition-colors">About Us</a>
                <a href="#testimonials" className="block text-gray-400 hover:text-green-400 transition-colors">Reviews</a>
                <a href="#contact" className="block text-gray-400 hover:text-green-400 transition-colors">Contact</a>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Our Products</h4>
              <div className="space-y-2">
                <p className="text-gray-400">Herbal Acne Clear Soap</p>
                <p className="text-gray-400">Scar Removal Beauty Bar</p>
                <p className="text-gray-400">Spots Removal Herbal Soap</p>
                <p className="text-gray-400">Custom Herbal Blends</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-green-400" />
                  <span className="text-gray-400">Plot C-7 Nazimabad, Karachi</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-400">+92 300 1234567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-green-400" />
                  <span className="text-gray-400">info@alphabeauty.pk</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400">
                © 2024 Alpha Beauty Pvt Ltd. All rights reserved. | Founded by Haider Hussain
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Shipping Info</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
          <Phone className="w-6 h-6" />
        </button>
      </div>

      {/* Floating Cart Summary */}
      {cartItems > 0 && (
        <div className="fixed bottom-6 left-6 z-50">
          <div className="bg-white rounded-full shadow-lg p-4 flex items-center space-x-3">
            <ShoppingCart className="w-5 h-5 text-green-600" />
            <span className="font-medium">{cartItems} items</span>
            <button className="bg-green-600 text-white px-4 py-1 rounded-full text-sm hover:bg-green-700 transition-colors">
              View Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlphaBeautyWebsite;