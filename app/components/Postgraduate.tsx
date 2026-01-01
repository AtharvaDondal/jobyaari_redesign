"use client";

import React, { useState } from "react";
import {
  MapPin,
  DollarSign,
  Calendar,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const PostGraduateJobsSection = () => {
  const [activeTab, setActiveTab] = useState("M Tech");
  const [currentPage, setCurrentPage] = useState(0);

  const tabs = [
    "M Tech",
    "MSC",
    "MA",
    "MCOM",
    "MBA/PGDM",
    "MD/MS/DNB",
    "Others",
  ];

  const jobs = [
    {
      badge: "Actively hiring",
      title: "Graphic Design",
      company: "Greater Than Educational Technologies",
      location: "Hyderabad",
      salary: "₹ 15,000 - 20,000 /month",
      duration: "3 Months",
      type: "JOB",
    },
    {
      badge: "Actively hiring",
      title: "Campus Ambassador",
      company: "Motilal Oswal Financial Services",
      location: "",
      salary: "Performance Based",
      duration: "3 Months",
      type: "JOB",
    },
    {
      badge: "Actively hiring",
      title: "Car Expert",
      company: "Cars24 Services Pvt. Ltd",
      location: "Haryana",
      salary: "₹ 15,000 - 20,000 /month",
      duration: "3 Months",
      type: "JOB",
    },
    {
      badge: "Actively hiring",
      title: "Car Expert",
      company: "Cars24 Services Pvt. Ltd",
      location: "Uttar Pradesh",
      salary: "₹ 15,000 - 20,000 /month",
      duration: "3 Months",
      type: "JOB",
    },
  ];

  const totalPages = 3;

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 md:mb-10">
            POST-GRADUATE JOBS
          </h2>

          {/* Filter Tabs */}
          <div className="mb-8 md:mb-10">
            {/* Mobile: Horizontal Scroll */}
            <div className="md:hidden overflow-x-auto pb-2 -mx-4 px-4">
              <div className="flex gap-3 min-w-max">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all whitespace-nowrap ${
                      activeTab === tab
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop: Flex Wrap */}
            <div className="hidden md:flex flex-wrap gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                    activeTab === tab
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-8">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-blue-300 group"
              >
                {/* Card Content */}
                <div className="p-5">
                  {/* Actively Hiring Badge */}
                  <div className="flex items-center gap-2 mb-4 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200 w-fit">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold text-blue-600">
                      {job.badge}
                    </span>
                  </div>

                  {/* Job Title */}
                  <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h3>

                  {/* Company */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {job.company}
                  </p>

                  {/* Job Details */}
                  <div className="space-y-3 mb-4">
                    {/* Location */}
                    {job.location && (
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <span className="text-gray-700">{job.location}</span>
                      </div>
                    )}

                    {/* Salary */}
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">
                        {job.salary}
                      </span>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      <span className="text-gray-700">{job.duration}</span>
                    </div>
                  </div>

                  {/* Job Type Badge */}
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                      <Briefcase className="w-3 h-3" />
                      {job.type}
                    </span>
                  </div>

                  {/* View Details Link */}
                  <a
                    href="#job-details"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm group/link"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            {/* Page Indicators */}
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`w-10 h-1 rounded-full transition-all ${
                    currentPage === index
                      ? "bg-blue-600 w-16"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setCurrentPage(Math.min(totalPages - 1, currentPage + 1))
              }
              disabled={currentPage === totalPages - 1}
              className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PostGraduateJobsSection;
