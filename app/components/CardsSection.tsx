import { Award, CreditCard, Briefcase, ChevronRight } from "lucide-react";

const CardColumn = ({
  title,
  icon: Icon,
  items,
  headerColor,
  viewAllLink,
}: {
  title: string;
  icon: React.ComponentType<{ className: string }>;
  items: Array<{ title: string; subtitle: string }>;
  headerColor: string;
  viewAllLink: string;
}) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
    {/* Header */}
    <div className={`${headerColor} px-6 py-4 flex items-center gap-3`}>
      <Icon className="w-6 h-6 text-white" />
      <h2 className="text-xl font-bold text-white uppercase tracking-wide">
        {title}
      </h2>
    </div>

    {/* Items List */}
    <div className="p-6">
      <div className="space-y-4">
        {items.map((item, index) => (
          <button
            key={index}
            className="w-full text-left group hover:bg-gray-50 p-3 rounded-lg transition-colors"
          >
            <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors leading-snug">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-sm text-gray-600">{item.subtitle}</p>
            )}
          </button>
        ))}
      </div>

      {/* View All Button */}
      <a
        href={viewAllLink}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition-colors group"
      >
        <span>VIEW ALL {title}S</span>
        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  </div>
);

const CardsSection = () => {
  const results = [
    { title: "UPSC IAS 2024 Final Result", subtitle: "Download Now" },
    { title: "SSC CHSL 2024 Tier 1 Result", subtitle: "Download Now" },
    { title: "UP Police Constable Result 2025", subtitle: "Download Now" },
    { title: "BPSC 69th Mains Result", subtitle: "Download Now" },
    { title: "GATE 2025 Score Card", subtitle: "Download Now" },
    { title: "RRB NTPC Result 2025", subtitle: "Phase 1 Declared" },
    { title: "SSC GD Result 2025", subtitle: "Download Now" },
    { title: "JEE Main 2025 Result", subtitle: "Download Now" },
    { title: "CTET January 2025 Result", subtitle: "Check Now" },
    { title: "MP Police Constable Result", subtitle: "Download Nowt" },
  ];

  const admitCards = [
    {
      title: "CRPF Constable Tradesman Admit Card",
      subtitle: "Exam Date: 20 Aug 2025",
    },
    {
      title: "UGC NET June 2025 Hall Ticket",
      subtitle: "Server 1 & 2 Available",
    },
    { title: "MPESB Group 4 Admit Card", subtitle: "Download Now" },
    { title: "IBPS Clerk Prelims Call Letter", subtitle: "Download Now" },
    { title: "NEET UG 2025 Admit Card", subtitle: "Exam Date: TBA" },
    { title: "SSC CGL 2025 Admit Card", subtitle: "Region wise Available" },
    { title: "Railway Group D Admit Card", subtitle: "Login to Download" },
    { title: "NDA 1 2025 Admit Card", subtitle: "Check & Download" },
    { title: "AFCAT 2025 Admit Card", subtitle: "Out Now" },
    { title: "Indian Navy SSR Admit Card", subtitle: "Download Available" },
  ];

  const latestJobs = [
    { title: "Bihar Vidhan Sabha Recruitment Group D Posts", subtitle: "" },
    {
      title: "Railway RPF Constable & SI Online Form (4000+ Posts)",
      subtitle: "",
    },
    {
      title: "India Post GDS Recruitment 2025",
      subtitle: "30,000 Posts • No Exam",
    },
    { title: "SBI PO 2025 Apply Online", subtitle: "2000 Vacancies" },
    { title: "Army Agniveer Rally Registration", subtitle: "Apply Now" },
    { title: "UPSC CAPF 2025 Vacancy", subtitle: "BSF, CRPF, ITBP, CISF" },
    { title: "SSC MTS Recruitment 2025", subtitle: "10th Pass" },
    { title: "DRDO Apprentice Vacancy", subtitle: "Graduate & Diploma" },
    { title: "ISRO Recruitment 2025", subtitle: "Technical & Non-Technical" },
    { title: "Indian Air Force AFCAT 2025", subtitle: "Apply Online" },
  ];

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Stay Updated with Latest Information
            </h2>
            <p className="text-gray-600 text-lg">
              Results, Admit Cards, and Job Notifications
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Results Column */}
            <CardColumn
              title="RESULT"
              icon={Award}
              items={results}
              headerColor="bg-gradient-to-r from-pink-500 to-red-500"
              viewAllLink="#all-results"
            />

            {/* Admit Cards Column */}
            <CardColumn
              title="ADMIT CARD"
              icon={CreditCard}
              items={admitCards}
              headerColor="bg-gradient-to-r from-blue-500 to-blue-600"
              viewAllLink="#all-admit-cards"
            />

            {/* Latest Jobs Column */}
            <CardColumn
              title="LATEST JOBS"
              icon={Briefcase}
              items={latestJobs}
              headerColor="bg-gradient-to-r from-red-500 to-red-600"
              viewAllLink="#all-jobs"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardsSection;
