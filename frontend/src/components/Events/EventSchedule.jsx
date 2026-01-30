import React, { useState, useEffect } from 'react';
import { Clock, Calendar } from 'lucide-react';

const EventSchedule = ({ event, isDarkMode }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!event?.registrationEnd) return;

    const calculateTimeLeft = () => {
      const difference = new Date(event.registrationEnd) - new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [event?.registrationEnd]);

  const themeClasses = {
    card: isDarkMode
      ? "bg-gray-900/40 backdrop-blur-sm border border-gray-700"
      : "bg-white/80 backdrop-blur-sm border border-gray-200",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    accent: isDarkMode ? "bg-indigo-900/30 border-indigo-600" : "bg-indigo-50 border-indigo-300",
  };

  if (!event?.schedule || event.schedule.length === 0) {
    return (
      <div className={`rounded-xl p-6 ${themeClasses.card}`}>
        <h2 className={`text-2xl font-bold mb-4 ${themeClasses.text}`}>Event Schedule</h2>
        <p className={themeClasses.textMuted}>Schedule details coming soon...</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl p-6 ${themeClasses.card}`}>
      <h2 className={`text-2xl font-bold mb-6 ${themeClasses.text}`}>Event Schedule</h2>
      
      {/* Timeline View */}
      <div className="space-y-6 mb-8">
        {event.schedule.map((item, index) => (
          <div key={index} className="flex gap-4 border-l-2 border-indigo-500 pl-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Clock className={`w-5 h-5 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                <span className={`font-semibold ${themeClasses.text}`}>{item.time}</span>
              </div>
              <h3 className={`font-medium text-lg mb-1 ${themeClasses.text}`}>{item.title}</h3>
              <p className={themeClasses.textSecondary}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Registration Countdown */}
      {event.registrationEnd && new Date(event.registrationEnd) > new Date() && (
        <div className={`p-6 rounded-lg border ${themeClasses.accent}`}>
          <p className={`text-sm mb-3 ${themeClasses.textMuted}`}>Registration Closes In:</p>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className={`text-3xl font-bold ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                {timeLeft.days}
              </p>
              <p className={`text-xs ${themeClasses.textMuted}`}>Days</p>
            </div>
            <div className="text-center">
              <p className={`text-3xl font-bold ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                {timeLeft.hours}
              </p>
              <p className={`text-xs ${themeClasses.textMuted}`}>Hours</p>
            </div>
            <div className="text-center">
              <p className={`text-3xl font-bold ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                {timeLeft.minutes}
              </p>
              <p className={`text-xs ${themeClasses.textMuted}`}>Minutes</p>
            </div>
            <div className="text-center">
              <p className={`text-3xl font-bold ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                {timeLeft.seconds}
              </p>
              <p className={`text-xs ${themeClasses.textMuted}`}>Seconds</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventSchedule;
