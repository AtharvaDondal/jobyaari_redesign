"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar, User } from "lucide-react";
import Image from "next/image";

const JobTalkSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const articles = [
    {
      image: "/image1.jpg",
      title: "How AI Is Transforming the Hiring Process",
      author: "JobTalk Team",
      date: "Nov 14, 2025",
      imageAlt: "Team discussing AI in hiring process",
    },
    {
      image: "/image2.jpeg",
      title: "Top Skills Companies Want in 2025",
      author: "JobTalk Team",
      date: "Nov 06, 2025",
      imageAlt: "Professional standing in office with colleagues",
    },
    {
      image: "/image3.jpg",
      title: "How to Make Your Resume Stand Out",
      author: "JobTalk Team",
      date: "Oct 29, 2025",
      imageAlt: "Team reviewing resume together",
    },
    {
      image: "/image4.jpg",
      title: "Best Government Jobs to Apply This Month",
      author: "JobTalk Team",
      date: "Oct 22, 2025",
      imageAlt: "Team collaborating on laptop",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % articles.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + articles.length) % articles.length);
  };

  return (
    <section className="bg-gray-50 py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              LATEST FROM JOBTALK
            </h2>
            <p className="text-gray-600 text-lg">
              Top Recruiters. Latest job news. Career guides to help you
              succeed.
            </p>
          </div>

          <div className="relative">
            {/* Previous Button */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-10 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110 border border-gray-200"
              aria-label="Previous article"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>

            <div className="overflow-hidden">
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                  transition: "transform 0.5s ease-in-out",
                }}
              >
                {articles.map((article, index) => (
                  <a
                    key={index}
                    href="#article"
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex-shrink-0"
                  >
                    {/* Image Container */}
                    <div className="relative h-56 bg-gray-200 overflow-hidden">
                      {/* Placeholder for Next.js Image - Replace with actual images */}
                      <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                        <span className="text-gray-400 text-sm">
                          Image {index + 1}
                        </span>
                      </div>
                      {/* When needed, you have real images, use Next.js Image: */}
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />

                      {/* Overlay on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      {/* Title */}
                      <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">
                        {article.title}
                      </h3>

                      {/* Meta Information */}
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{article.date}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-10 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110 border border-gray-200"
              aria-label="Next article"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {articles.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-10">
            <a
              href="#all-articles"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              <span>View All Articles</span>
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobTalkSection;
