"use client";
import React, { useState } from "react";
import {
  MapPin,
  DollarSign,
  Calendar,
  Briefcase,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const GraduateJobsSection = () => {
  const [activeTab, setActiveTab] = useState("B Tech");

  const tabs = [
    "B Tech",
    "B Sc",
    "B Com",
    "B A",
    "MBBS",
    "B Pharma",
    "BBA",
    "Others",
  ];

  const jobs = [
    {
      badge: "Actively hiring",
      title: "Graphic Design",
      company: "Greater Plan Educational Technologies",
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

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 md:mb-10">
            GRADUATE JOBS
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-blue-300 group"
              >
                {/* Card Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200 w-fit">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold text-blue-600">
                      {job.badge}
                    </span>
                  </div>

                  <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {job.company}
                  </p>

                  <div className="space-y-3 mb-4">
                    {job.location && (
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <span className="text-gray-700">{job.location}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">
                        {job.salary}
                      </span>
                    </div>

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

                  <Link
                    href="#job-details"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm group/link"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="#all-graduate-jobs"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
            >
              <span>View All Graduate Jobs</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GraduateJobsSection;
