import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../Context/userStore';
import { UserCircle, Users, CheckCircle, X } from 'lucide-react';

const RoleSelectionDialog = ({ onClose }) => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);

  const roleOptions = [
    {
      value: 'student',
      title: 'Student',
      description: 'Browse events, register for hackathons, join clubs, and participate in activities',
      icon: UserCircle,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-500',
      features: ['Browse Events', 'Register for Events', 'Join Clubs', 'View Schedules', 'Track Attendance', 'Submit Feedback']
    },
    {
      value: 'club-admin',
      title: 'Club Admin',
      description: 'Create and manage events, hackathons, and club activities',
      icon: Users,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-500',
      features: ['Create Events', 'Manage Clubs', 'Add Schedules', 'Set Rules', 'Track Analytics', 'Manage Payments']
    }
  ];

  const handleSubmit = async () => {
    if (!selected) return toast.error("Please select a role");

    setLoading(true);
    try {
      // Auto-approve role without admin approval
      const response = await axios.patch(
        `${import.meta.env.VITE_API_BASE_URL}/users/auth/update-role`,
        { role: selected },
        { withCredentials: true }
      );

      if (response.data.status === 'success') {
        const updatedRole = selected;
        
        // Update localStorage
        const gUser = localStorage.getItem("glubsUser");
        if (gUser) {
          const parsedUser = JSON.parse(gUser);
          parsedUser.role = updatedRole;
          localStorage.setItem("glubsUser", JSON.stringify(parsedUser));
          updateUser({ role: updatedRole });
        }

        toast.success(`Role updated to ${selected === 'club-admin' ? 'Club Admin' : 'Student'} successfully!`);
        
        // Navigate to home first, then redirect will happen from there
        navigate('/');
        window.location.reload();
      }
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Failed to update role");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-2xl max-w-3xl w-full mx-4 relative"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          )}

          <h2 className="text-3xl font-bold mb-3 text-center text-gray-900 dark:text-white">
            Choose Your Role
          </h2>
          <p className="text-sm text-center text-gray-500 dark:text-gray-400 mb-8">
            Select the role that best describes you to continue
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {roleOptions.map((role) => {
              const Icon = role.icon;
              const isSelected = selected === role.value;
              
              return (
                <div
                  key={role.value}
                  onClick={() => setSelected(role.value)}
                  className={`relative cursor-pointer rounded-xl p-6 transition-all duration-300 border-2 ${
                    isSelected
                      ? `${role.borderColor} ${role.bgColor} shadow-xl scale-105`
                      : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 hover:shadow-lg'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-3 -right-3 bg-blue-500 text-white rounded-full p-2">
                      <CheckCircle size={20} />
                    </div>
                  )}
                  
                  <div className={`w-16 h-16 ${role.bgColor} rounded-full flex items-center justify-center mb-4`}>
                    <Icon className={role.color} size={32} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{role.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{role.description}</p>
                  
                  <div className="space-y-2">
                    {role.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <CheckCircle size={16} className="text-green-500 mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
              <strong>Note:</strong> Your role will be activated instantly - no approval needed!
            </p>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={!selected || loading}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-300"
            >
              {loading ? "Updating..." : "Activate Selected Role"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RoleSelectionDialog;
