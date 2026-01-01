"use client"

import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveDropdown(null);
  };

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 w-full">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">JY</span>
            </div>
            <span className="text-xl font-bold text-gray-900">JobYaari</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <a href="#home" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Home
            </a>
            
            {/* Jobs Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('jobs')}
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center"
              >
                Jobs
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {activeDropdown === 'jobs' && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2">
                  <a href="#latest-jobs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">Latest Jobs</a>
                  <a href="#admit-card" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">Admit Card</a>
                  <a href="#results" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">Results</a>
                  <a href="#answer-key" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">Answer Key</a>
                </div>
              )}
            </div>

            <a href="#blog" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Blog
            </a>

            {/* Tools Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('tools')}
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center"
              >
                Tools
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {activeDropdown === 'tools' && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2">
                  <a href="#syllabus" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">Syllabus</a>
                  <a href="#previous-papers" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">Previous Papers</a>
                  <a href="#study-material" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">Study Material</a>
                </div>
              )}
            </div>

            <a href="#category" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Category
            </a>
            <a href="#contact" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Contact
            </a>
          </div>

          {/* Follow Button (Desktop) */}
          <div className="hidden md:block">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Follow
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-1">
            <a href="#home" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors">
              Home
            </a>
            
            {/* Jobs Mobile Dropdown */}
            <div>
              <button 
                onClick={() => toggleDropdown('jobs-mobile')}
                className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                Jobs
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'jobs-mobile' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'jobs-mobile' && (
                <div className="ml-4 mt-1 space-y-1">
                  <a href="#latest-jobs" className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600">Latest Jobs</a>
                  <a href="#admit-card" className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600">Admit Card</a>
                  <a href="#results" className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600">Results</a>
                  <a href="#answer-key" className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600">Answer Key</a>
                </div>
              )}
            </div>

            <a href="#blog" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors">
              Blog
            </a>

            {/* Tools Mobile Dropdown */}
            <div>
              <button 
                onClick={() => toggleDropdown('tools-mobile')}
                className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                Tools
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'tools-mobile' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'tools-mobile' && (
                <div className="ml-4 mt-1 space-y-1">
                  <a href="#syllabus" className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600">Syllabus</a>
                  <a href="#previous-papers" className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600">Previous Papers</a>
                  <a href="#study-material" className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600">Study Material</a>
                </div>
              )}
            </div>

            <a href="#category" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors">
              Category
            </a>
            <a href="#contact" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors">
              Contact
            </a>

            {/* Follow Button (Mobile) */}
            <div className="pt-2">
              <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Follow
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;