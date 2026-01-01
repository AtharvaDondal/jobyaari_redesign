import React from "react";
import {
  Flame,
  ArrowRight,
  DollarSign,
  GraduationCap,
  MapPin,
  Calendar,
  Clock,
} from "lucide-react";

const HotJobsSection = () => {
  const jobs = [
    {
      position: "Project Assistant / Associate",
      organization: "Indian Institute Of Science Bangalore (IISC)",
      salary: "Check Notification",
      qualification: "B.E / B.Tech",
      location: "Karnataka",
      categories: ["Mechanical", "Aerospace"],
      lastDate: "31-12-2025",
      postedDate: "03-12-2025",
      logo: "🏛️",
    },
    {
      position: "Research Associate",
      organization: "IIT Roorkee",
      salary: "75,000",
      qualification: "B.E / B.Tech",
      location: "Uttarakhand",
      categories: ["Computer Science", "IT"],
      lastDate: "15-12-2025",
      postedDate: "03-12-2025",
      logo: "🎓",
    },
    {
      position: "Deputy Secretary (IT)",
      organization: "UPPSC",
      salary: "15,600 – 39,100",
      qualification: "B.E / B.Tech",
      location: "Uttar Pradesh",
      categories: ["Computer Science", "IT"],
      lastDate: "22-12-2025",
      postedDate: "02-12-2025",
      logo: "🏢",
    },
    {
      position: "Senior Officer / Engineer",
      organization: "GAIL India",
      salary: "60,000 – 1,80,000",
      qualification: "B.E / B.Tech",
      location: "All India",
      categories: ["Civil", "Computer Science", "IT"],
      lastDate: "23-12-2025",
      postedDate: "30-11-2025",
      logo: "⚡",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 md:mb-10 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-1 h-10 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
              <div className="flex items-center gap-2">
                <Flame className="w-7 h-7 text-orange-500" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Hot Jobs This Week
                </h2>
              </div>
            </div>
            <a
              href="#all-jobs"
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors group"
            >
              <span>View All Jobs</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 group cursor-pointer"
              >
                {/* Position Badge */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 border-b border-blue-100">
                  <p className="text-sm font-semibold text-blue-600 truncate">
                    {job.position}
                  </p>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  {/* Organization with Logo */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="text-3xl flex-shrink-0">{job.logo}</div>
                    <h3 className="font-bold text-gray-900 text-base leading-snug group-hover:text-blue-600 transition-colors">
                      {job.organization}
                    </h3>
                  </div>

                  {/* Job Details */}
                  <div className="space-y-3 mb-4">
                    {/* Salary */}
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium truncate">
                        {job.salary}
                      </span>
                    </div>

                    {/* Qualification */}
                    <div className="flex items-center gap-2 text-sm">
                      <GraduationCap className="w-4 h-4 text-purple-600 flex-shrink-0" />
                      <span className="text-gray-700 truncate">
                        {job.qualification}
                      </span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span className="text-gray-700 truncate">
                        {job.location}
                      </span>
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.categories.map((category, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                      >
                        {category}
                      </span>
                    ))}
                  </div>

                  {/* Dates */}
                  <div className="pt-4 border-t border-gray-100 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Last Date:</span>
                      </div>
                      <span className="font-semibold text-red-600">
                        {job.lastDate}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Posted:</span>
                      </div>
                      <span className="text-gray-500">{job.postedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Apply Button */}
                <div className="px-5 pb-5">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold transition-colors text-sm">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-10 text-center">
            <p className="text-gray-600 mb-4">
              Don&lsquo;t miss out on the latest opportunities!
            </p>
            <a
              href="#subscribe"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 shadow-lg"
            >
              <Flame className="w-5 h-5" />
              <span>Get Job Alerts</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotJobsSection;
