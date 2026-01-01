import { MessageCircle, Send } from 'lucide-react';

const JobsSection = () => {
  const jobCards = [
    { title: 'RRB Group D Exam City / POSTS', posts: '41,424' },
    { title: 'UP Home Guard Form', posts: '41,424' },
    { title: 'SSC GD Constable Form', posts: '25,487' },
    { title: 'IB MTS Online Form', posts: '' },
    { title: 'UP Anganwadi Bharti 2025', posts: '57,862' },
    { title: 'BTSC Work Inspector Form', posts: '1114' },
    { title: 'BSSC Inter Level Form', posts: '23,175' },
    { title: 'UP Scholarship Form 2025-26', posts: '' },
  ];

  const educationLevels = [
    '10th',
    '12th',
    'ITI',
    'Polytechnic',
    'Graduate',
    'Post-Graduate'
  ];

  return (
    <section className="bg-gray-50 py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Social Media Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 md:mb-16">
            <a
              href="#whatsapp"
              className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Join Whatsapp</span>
            </a>
            <a
              href="#telegram"
              className="flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg w-full sm:w-auto justify-center"
            >
              <Send className="w-6 h-6" />
              <span>Join Telegram</span>
            </a>
          </div>

          {/* Latest Jobs Heading */}
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Latest Government Jobs
            </h2>
            <p className="text-gray-600 text-lg">
              Apply for the newest job openings
            </p>
          </div>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-12 md:mb-16">
            {jobCards.map((job, index) => (
              <button
                key={index}
                className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 text-center group"
              >
                <h3 className="font-bold text-lg mb-2 leading-snug group-hover:text-blue-100">
                  {job.title}
                </h3>
                {job.posts && (
                  <p className="text-blue-100 text-sm font-medium">
                    ({job.posts} Posts)
                  </p>
                )}
              </button>
            ))}
          </div>

          {/* Education Level Filter */}
          <div className="text-center">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
              Filter by Qualification
            </h3>
            
            {/* Mobile: Horizontal Scroll */}
            <div className="md:hidden overflow-x-auto pb-2 -mx-4 px-4">
              <div className="flex gap-3 min-w-max">
                {educationLevels.map((level, index) => (
                  <button
                    key={index}
                    className="px-6 py-3 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-full font-semibold text-base border-2 border-orange-200 transition-all hover:scale-105 whitespace-nowrap"
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop: Flex Wrap */}
            <div className="hidden md:flex flex-wrap justify-center gap-4">
              {educationLevels.map((level, index) => (
                <button
                  key={index}
                  className="px-8 py-3 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-full font-semibold text-base border-2 border-orange-200 transition-all hover:scale-105"
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default JobsSection;