import React from 'react';
import { Mail, Phone, User } from 'lucide-react';

const CoordinatorContact = ({ event, isDarkMode }) => {
  const themeClasses = {
    card: isDarkMode
      ? "bg-gray-900/40 backdrop-blur-sm border border-gray-700"
      : "bg-white/80 backdrop-blur-sm border border-gray-200",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    contactCard: isDarkMode
      ? "bg-gray-800/50 border border-gray-700 hover:bg-gray-800/70"
      : "bg-white border border-gray-200 hover:shadow-lg",
  };

  // Use coordinators array if available, otherwise create from contact fields
  const coordinators = event?.coordinators || [];
  
  // If no coordinators array but contact info exists, create a default coordinator
  const hasLegacyContact = event?.contactEmail || event?.contactPhone;
  
  if (coordinators.length === 0 && !hasLegacyContact && !event?.hideContact) {
    return (
      <div className={`rounded-xl p-6 ${themeClasses.card}`}>
        <h2 className={`text-2xl font-bold mb-4 ${themeClasses.text}`}>Event Coordinators</h2>
        <p className={themeClasses.textMuted}>Contact information will be available soon.</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl p-6 ${themeClasses.card}`}>
      <h2 className={`text-2xl font-bold mb-6 ${themeClasses.text}`}>Event Coordinators</h2>
      
      <div className="grid md:grid-cols-2 gap-4">
        {/* Display coordinators array */}
        {coordinators.map((coordinator, index) => (
          <div 
            key={index} 
            className={`rounded-lg p-5 transition-all ${themeClasses.contactCard}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-indigo-900/50' : 'bg-indigo-100'}`}>
                <User className={`w-6 h-6 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
              </div>
              <div>
                <h3 className={`font-semibold ${themeClasses.text}`}>{coordinator.name}</h3>
                {coordinator.role && (
                  <p className={`text-sm ${themeClasses.textMuted}`}>{coordinator.role}</p>
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              {coordinator.email && (
                <a 
                  href={`mailto:${coordinator.email}`} 
                  className={`flex items-center gap-2 text-sm hover:underline ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
                >
                  <Mail className="w-4 h-4" />
                  {coordinator.email}
                </a>
              )}
              {coordinator.phone && (
                <a 
                  href={`tel:${coordinator.phone}`} 
                  className={`flex items-center gap-2 text-sm hover:underline ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
                >
                  <Phone className="w-4 h-4" />
                  {coordinator.phone}
                </a>
              )}
            </div>
          </div>
        ))}

        {/* Fallback: Display legacy contact info if no coordinators array */}
        {coordinators.length === 0 && hasLegacyContact && !event?.hideContact && (
          <div className={`rounded-lg p-5 transition-all ${themeClasses.contactCard}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-indigo-900/50' : 'bg-indigo-100'}`}>
                <User className={`w-6 h-6 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
              </div>
              <div>
                <h3 className={`font-semibold ${themeClasses.text}`}>Event Coordinator</h3>
                <p className={`text-sm ${themeClasses.textMuted}`}>Contact Person</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {event.contactEmail && (
                <a 
                  href={`mailto:${event.contactEmail}`} 
                  className={`flex items-center gap-2 text-sm hover:underline ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
                >
                  <Mail className="w-4 h-4" />
                  {event.contactEmail}
                </a>
              )}
              {event.contactPhone && (
                <a 
                  href={`tel:${event.contactPhone}`} 
                  className={`flex items-center gap-2 text-sm hover:underline ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
                >
                  <Phone className="w-4 h-4" />
                  {event.contactPhone}
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Created By Info */}
      {event?.createdBy && (
        <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <p className={`text-sm ${themeClasses.textMuted} mb-2`}>Created By</p>
          <p className={`font-medium ${themeClasses.text}`}>{event.createdBy.username || 'Event Organizer'}</p>
        </div>
      )}
    </div>
  );
};

export default CoordinatorContact;
