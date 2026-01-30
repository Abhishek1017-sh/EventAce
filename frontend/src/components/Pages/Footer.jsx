import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa"; // Using sleeker icons
import { useTheme } from "../Context/ThemeContext";

function Footer() {
  const { theme } = useTheme();
  const isDarkMode = theme === 'dark';

  const socialLinks = [
    { icon: <FaFacebookF />, href: "https://www.facebook.com/eventace" },
    { icon: <FaTwitter />, href: "https://www.twitter.com/eventace" },
    { icon: <FaYoutube />, href: "https://www.youtube.com/eventace" },
    { icon: <FaInstagram />, href: "https://www.instagram.com/eventace" },
  ];

  const quickLinks = ["About Us", "Team", "FAQ", "Events", "Resources"];
  const supportLinks = ["Help Center", "Feedback", "Careers", "Privacy Policy", "Terms & Conditions"];

  return (
    <footer className={`py-12 w-full border-t transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-t from-[#0d1117] to-[#161b22] text-gray-400 border-gray-700/50' 
        : 'bg-gradient-to-t from-gray-50 to-white text-gray-600 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          
          {/* Column 1: About & Socials */}
          <div className="md:col-span-2">
            <h1 className={`text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent`}>EventAce</h1>
            <p className={`mb-6 ${isDarkMode ? 'text-gray-500' : 'text-gray-600'}`}>
              Your trusted platform for managing and discovering campus events. We empower students and organizers with powerful tools to connect, learn, and grow.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 hover:scale-110 ${
                    isDarkMode
                      ? 'bg-gray-800/50 border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400'
                      : 'bg-white border-gray-300 text-gray-600 hover:text-purple-600 hover:border-purple-500 shadow-sm hover:shadow-md'
                  }`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className={`font-semibold mb-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}><a href="#" className={`transition-colors hover:underline ${
                  isDarkMode ? 'hover:text-cyan-400' : 'hover:text-purple-600'
                }`}>{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className={`font-semibold mb-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={index}><a href="#" className={`transition-colors hover:underline ${
                  isDarkMode ? 'hover:text-cyan-400' : 'hover:text-purple-600'
                }`}>{link}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`mt-12 pt-8 border-t flex flex-col md:flex-row justify-between text-sm text-center ${
          isDarkMode ? 'border-gray-700/50 text-gray-600' : 'border-gray-200 text-gray-500'
        }`}>
          <p className="font-mono">© {new Date().getFullYear()} EventAce. Maintained by the Core Dev Team.</p>
          <p className="font-mono mt-2 md:mt-0">Version: 1.0.0 </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;