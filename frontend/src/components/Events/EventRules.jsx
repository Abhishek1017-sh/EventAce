import React from 'react';
import { AlertCircle, CheckCircle, XCircle, Users, Award } from 'lucide-react';

const EventRules = ({ event, isDarkMode }) => {
  const themeClasses = {
    card: isDarkMode
      ? "bg-gray-900/40 backdrop-blur-sm border border-gray-700"
      : "bg-white/80 backdrop-blur-sm border border-gray-200",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    sectionBg: isDarkMode ? "bg-gray-800/50" : "bg-gray-50",
    accentBg: isDarkMode ? "bg-indigo-900/30 border-indigo-600" : "bg-indigo-50 border-indigo-300",
  };

  // Parse rules if they're in string format
  const parseRules = (rulesString) => {
    if (!rulesString) return [];
    if (Array.isArray(rulesString)) return rulesString;
    return rulesString.split('\n').filter(rule => rule.trim());
  };

  const eventRules = typeof event?.rules === 'object' && event.rules !== null 
    ? event.rules 
    : { eventRules: parseRules(event?.rules) };

  return (
    <div className={`rounded-xl p-6 ${themeClasses.card}`}>
      <h2 className={`text-2xl font-bold mb-6 ${themeClasses.text}`}>Rules & Guidelines</h2>
      
      {/* Eligibility Criteria */}
      {event?.eligibility && (
        <div className="mb-6">
          <h3 className={`text-lg font-semibold mb-3 flex items-center gap-2 ${themeClasses.text}`}>
            <CheckCircle className={`w-5 h-5 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
            Eligibility Criteria
          </h3>
          <div className={`p-4 rounded-lg ${themeClasses.sectionBg}`}>
            <p className={themeClasses.textSecondary}>{event.eligibility}</p>
          </div>
        </div>
      )}

      {/* Event Rules */}
      {(eventRules.eventRules?.length > 0 || event?.rules) && (
        <div className="mb-6">
          <h3 className={`text-lg font-semibold mb-3 flex items-center gap-2 ${themeClasses.text}`}>
            <AlertCircle className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            Event Rules
          </h3>
          <ol className={`space-y-2 ${themeClasses.textSecondary}`}>
            {(eventRules.eventRules || parseRules(event?.rules)).map((rule, index) => (
              <li key={index} className="flex gap-3">
                <span className={`font-semibold ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  {index + 1}.
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Team Requirements */}
      {event?.participationType && (
        <div className="mb-6">
          <h3 className={`text-lg font-semibold mb-3 flex items-center gap-2 ${themeClasses.text}`}>
            <Users className={`w-5 h-5 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
            Participation Requirements
          </h3>
          <div className={`p-4 rounded-lg border ${themeClasses.accentBg}`}>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className={`text-sm font-medium ${themeClasses.textMuted}`}>Participation Type</p>
                <p className={`font-semibold ${themeClasses.text}`}>{event.participationType}</p>
              </div>
              {event.participationType === 'Team' && (
                <div>
                  <p className={`text-sm font-medium ${themeClasses.textMuted}`}>Team Size</p>
                  <p className={`font-semibold ${themeClasses.text}`}>
                    {event.teamMin && event.teamMax 
                      ? `${event.teamMin} - ${event.teamMax} members`
                      : event.teamMax 
                      ? `Up to ${event.teamMax} members`
                      : 'Flexible'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Prize Pool */}
      {event?.prizePool && event.prizePool > 0 && (
        <div className="mb-6">
          <h3 className={`text-lg font-semibold mb-3 flex items-center gap-2 ${themeClasses.text}`}>
            <Award className={`w-5 h-5 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
            Prize Pool
          </h3>
          <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-600' : 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-300'}`}>
            <p className={`text-3xl font-bold ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
              ₹{event.prizePool.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* Skills to be Assessed */}
      {event?.skillsToBeAssessed && (
        <div className="mb-6">
          <h3 className={`text-lg font-semibold mb-3 ${themeClasses.text}`}>Skills to be Assessed</h3>
          <div className={`p-4 rounded-lg ${themeClasses.sectionBg}`}>
            <p className={themeClasses.textSecondary}>{event.skillsToBeAssessed}</p>
          </div>
        </div>
      )}

      {/* Registration Limit */}
      {event?.registrationLimit && (
        <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-red-900/20 border-red-600' : 'bg-red-50 border-red-300'}`}>
          <p className={`text-sm ${themeClasses.textMuted}`}>Registration Limit</p>
          <p className={`font-semibold ${themeClasses.text}`}>
            {event.registeredUsers?.length || 0} / {event.registrationLimit} spots filled
          </p>
        </div>
      )}
    </div>
  );
};

export default EventRules;
