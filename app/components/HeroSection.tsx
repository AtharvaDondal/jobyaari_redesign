"use client";

import React, { useState } from "react";
import { Search, MapPin, ChevronDown, ChevronUp } from "lucide-react";

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showStates, setShowStates] = useState(false);

  const categories = [
    { name: "SSC Jobs", color: "bg-blue-50 text-blue-700 border-blue-200" },
    { name: "Railway Jobs", color: "bg-pink-50 text-pink-700 border-pink-200" },
    {
      name: "Teaching Jobs",
      color: "bg-green-50 text-green-700 border-green-200",
    },
    {
      name: "Police/Army",
      color: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      name: "Banking",
      color: "bg-purple-50 text-purple-700 border-purple-200",
    },
    { name: "Nursing", color: "bg-red-50 text-red-700 border-red-200" },
  ];

  const states = [
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ];

  const handleSearch = () => {
    console.log("Searching for:", searchQuery);
    // Add your search logic here
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      {/* Hero Content */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            Find Your Dream Government Job
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl mb-8 md:mb-10 text-blue-100 max-w-2xl mx-auto">
            Search from 10,000+ Latest Jobs, Admit Cards & Results
          </p>

          {/* Search Bar */}
          <div className="mb-8 md:mb-12">
            <div className="flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Search jobs, exams, or companies..."
                  className="w-full pl-12 pr-4 py-4 rounded-lg bg-white border-2 border-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:border-white text-base shadow-md"
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors text-base sm:text-lg whitespace-nowrap shadow-md"
              >
                Search
              </button>
            </div>
          </div>

          {/* Job Categories */}
          <div className="mb-8 md:mb-10">
            <h3 className="text-sm font-semibold mb-4 text-blue-100 uppercase tracking-wide">
              Popular Categories
            </h3>

            {/* Mobile: Horizontal Scroll */}
            <div className="md:hidden overflow-x-auto pb-2 -mx-4 px-4">
              <div className="flex gap-3 min-w-max">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    className={`px-5 py-2.5 rounded-full border ${category.color} font-medium text-sm whitespace-nowrap transition-all hover:scale-105`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop: Grid */}
            <div className="hidden md:flex flex-wrap justify-center gap-3">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-6 py-3 rounded-full border ${category.color} font-medium text-sm transition-all hover:scale-105`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* States Section - Collapsible */}
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => setShowStates(!showStates)}
              className="w-full flex items-center justify-center gap-2 text-blue-100 hover:text-white transition-colors mb-4 font-medium"
            >
              <MapPin className="w-5 h-5" />
              <span>Browse Jobs by State</span>
              {showStates ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>

            {/* States Grid - Collapsible */}
            {showStates && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3">
                  {states.map((state, index) => (
                    <button
                      key={index}
                      className="px-3 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-white text-sm font-medium transition-all hover:scale-105 text-center"
                    >
                      {state}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
