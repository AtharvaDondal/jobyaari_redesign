import React from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Latest Jobs", href: "#latest-jobs" },
    { name: "Internships", href: "#internships" },
    { name: "Admit Cards", href: "#admit-cards" },
    { name: "Exam Results", href: "#exam-results" },
    { name: "Government Jobs", href: "#government-jobs" },
    { name: "Private Jobs", href: "#private-jobs" },
  ];

  const supportLinks = [
    { name: "Contact Us", href: "#contact" },
    { name: "FAQ", href: "#faq" },
    { name: "Privacy Policy", href: "#privacy" },
    { name: "Terms & Conditions", href: "#terms" },
    { name: "Refund Policy", href: "#refund" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: "facebook", href: "#facebook" },
    { name: "Instagram", icon: "instagram", href: "#instagram" },
    { name: "LinkedIn", icon: "linkedin", href: "#linkedin" },
    { name: "YouTube", icon: "youtube", href: "#youtube" },
  ];

  const SocialIcon = ({ name }: { name: string }) => {
    const className = "w-5 h-5";
    switch (name) {
      case "facebook":
        return <Facebook className={className} />;
      case "instagram":
        return <Instagram className={className} />;
      case "linkedin":
        return <Linkedin className={className} />;
      case "youtube":
        return <Youtube className={className} />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* About Us Section */}
            <div>
              <h3 className="text-xl font-bold mb-4">About Us</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                We provide latest job notifications, internships, admit cards,
                exam alerts, and results to help students and job seekers stay
                updated.
              </p>

              {/* Social Media Icons */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-xl font-bold mb-4">Support</h3>
              <ul className="space-y-3">
                {supportLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download App */}
            <div>
              <h3 className="text-xl font-bold mb-4">Download Our App</h3>
              <div className="space-y-3">
                {/* Google Play Button */}
                <a
                  href="#google-play"
                  className="block w-full max-w-[200px] bg-black hover:bg-gray-900 rounded-lg p-3 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex-shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5Z"
                          fill="#00D0FF"
                        />
                        <path
                          d="M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12Z"
                          fill="#FFCE00"
                        />
                        <path
                          d="M20.16 10.81C20.5 11.08 20.75 11.47 20.75 12C20.75 12.53 20.53 12.91 20.16 13.19L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81Z"
                          fill="#FF3E00"
                        />
                        <path
                          d="M6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z"
                          fill="#00F076"
                        />
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] text-gray-300 uppercase">
                        Get it on
                      </div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </div>
                </a>

                {/* App Store Button */}
                <a
                  href="#app-store"
                  className="block w-full max-w-[200px] bg-black hover:bg-gray-900 rounded-lg p-3 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex-shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] text-gray-300 uppercase">
                        Download on the
                      </div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <p className="text-center text-gray-400 text-sm">
              © 2025 JobYaari — All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
