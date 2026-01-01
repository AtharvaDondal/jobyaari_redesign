"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How can I use this website?",
      answer:
        "JobYaari is a comprehensive government job portal. You can search for jobs by category, qualification, or location. Simply use the search bar on the homepage, browse through different job categories, or filter jobs based on your educational qualifications. Click on any job listing to view detailed information and application links.",
    },
    {
      question: "Is creating an account necessary to apply?",
      answer:
        "No, creating an account is not mandatory to browse jobs on JobYaari. However, we recommend creating an account to save your favorite jobs, get personalized job recommendations, and receive instant notifications about new job postings matching your profile.",
    },
    {
      question: "Are all job and internship postings verified?",
      answer:
        "Yes, all job postings on JobYaari are thoroughly verified before being published. We collect information from official government websites, recruitment boards, and authorized sources to ensure accuracy and authenticity. However, we always recommend visiting the official website of the recruiting organization for final verification.",
    },
    {
      question: "How often is the website updated?",
      answer:
        "JobYaari is updated daily with the latest government job notifications, admit cards, results, and answer keys. Our team continuously monitors official government websites and recruitment portals to ensure you receive the most up-to-date information as soon as it becomes available.",
    },
    {
      question: "Can I join WhatsApp or Telegram groups for updates?",
      answer:
        'Yes! We have active WhatsApp and Telegram groups where we share instant updates about new job postings, admit cards, results, and important notifications. You can join these groups by clicking the "Join WhatsApp" or "Join Telegram" buttons available on our homepage. Stay connected to never miss an opportunity!',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg">
              Find answers to common questions about JobYaari
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 transition-colors"
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-gray-50 transition-colors"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  type="button"
                >
                  <span className="font-semibold text-gray-900 text-base md:text-lg pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-gray-700" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-700" />
                    )}
                  </div>
                </button>

                {/* Answer Content */}
                <div
                  id={`faq-answer-${index}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Help Section */}
          <div className="mt-12 text-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Can&apos;t find the answer you&apos;re looking for? Feel free to
              reach out to our support team.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
