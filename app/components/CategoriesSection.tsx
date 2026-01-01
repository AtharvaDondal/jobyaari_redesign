import React from "react";
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  Wrench,
  HardHat,
  Palette,
  FlaskConical,
  ShoppingCart,
  Pill,
  Stethoscope,
  FileText,
  PawPrint,
  Cross,
  Laptop,
  Dna,
  Utensils,
  Gavel,
  Mic,
  Sprout,
  Shirt,
  Building2,
  Home,
  MoreHorizontal,
} from "lucide-react";

const CategoriesSection = () => {
  const categories = [
    { name: "10th", icon: BookOpen, color: "from-blue-400 to-blue-600" },
    {
      name: "12th",
      icon: GraduationCap,
      color: "from-indigo-400 to-indigo-600",
    },
    { name: "ITI", icon: Briefcase, color: "from-cyan-400 to-cyan-600" },
    { name: "Polytechnic", icon: Wrench, color: "from-sky-400 to-sky-600" },
    { name: "Engineering", icon: HardHat, color: "from-blue-500 to-blue-700" },
    { name: "Arts", icon: Palette, color: "from-pink-400 to-pink-600" },
    {
      name: "Science",
      icon: FlaskConical,
      color: "from-purple-400 to-purple-600",
    },
    {
      name: "Commerce",
      icon: ShoppingCart,
      color: "from-green-400 to-green-600",
    },

    {
      name: "Education",
      icon: BookOpen,
      color: "from-orange-400 to-orange-600",
    },
    { name: "Pharmacy", icon: Pill, color: "from-red-400 to-red-600" },
    {
      name: "Paramedical",
      icon: Stethoscope,
      color: "from-teal-400 to-teal-600",
    },
    {
      name: "Management",
      icon: FileText,
      color: "from-slate-400 to-slate-600",
    },
    {
      name: "Veterinary",
      icon: PawPrint,
      color: "from-amber-400 to-amber-600",
    },
    { name: "Dental", icon: Cross, color: "from-blue-400 to-blue-600" },
    { name: "Computer", icon: Laptop, color: "from-violet-400 to-violet-600" },
    { name: "Medical", icon: Dna, color: "from-red-500 to-red-700" },

    { name: "Hotel", icon: Utensils, color: "from-yellow-400 to-yellow-600" },
    { name: "Law", icon: Gavel, color: "from-gray-500 to-gray-700" },
    { name: "Mass Comm", icon: Mic, color: "from-purple-500 to-purple-700" },
    { name: "Agriculture", icon: Sprout, color: "from-green-500 to-green-700" },
    { name: "Design", icon: Shirt, color: "from-pink-500 to-pink-700" },
    {
      name: "Architecture",
      icon: Building2,
      color: "from-indigo-500 to-indigo-700",
    },
    { name: "Any Degree", icon: Home, color: "from-cyan-500 to-cyan-700" },
    {
      name: "Other",
      icon: MoreHorizontal,
      color: "from-slate-500 to-slate-700",
    },
  ];

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Choose Your Desire Category
            </h2>
            <p className="text-gray-600 text-lg">
              Find jobs based on your educational qualification
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-5">
            {categories.map((category, index) => (
              <button
                key={index}
                className="group relative bg-gradient-to-br from-gray-50 to-white hover:from-blue-50 hover:to-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 flex flex-col items-center justify-center gap-3 min-h-[140px]"
              >
                {/* Icon with Gradient Background */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                >
                  <category.icon
                    className="w-7 h-7 text-white"
                    strokeWidth={2}
                  />
                </div>

                {/* Category Name */}
                <span className="font-semibold text-gray-900 text-sm text-center leading-tight group-hover:text-blue-600 transition-colors">
                  {category.name}
                </span>

                {/* Bottom Border Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            ))}
          </div>

          {/* Optional CTA */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Can&apos;t find your category? Browse all opportunities
            </p>
            <a
              href="#all-categories"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View All Categories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
