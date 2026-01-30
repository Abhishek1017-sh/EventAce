import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Footer from "../Pages/Footer";
import Navbar from "../Pages/Navbar";
import {
  Calendar,
  MapPin,
  Users,
  Globe,
  Clock,
  User,
  Edit3,
  Trash2,
  MessageSquare,
  Star,
  ArrowLeft,
  Share2,
  Bookmark,
  BrainCircuit,
  Hammer,
  BookOpen,
  HelpCircle,
  Users2,
  Award,
  Palette,
  CalendarIcon,
  Loader2,
  Sparkles,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Mail,
} from "lucide-react";

import ShareModal from "./ShareModel";
import FeedbackSection from "./FeedbackSection";
import EventSchedule from "./EventSchedule";
import VenueInfo from "./VenueInfo";
import EventRules from "./EventRules";
import CoordinatorContact from "./CoordinatorContact";
import { loadRazorpay } from "../../utils/razorpay";
import { useAuth } from "../Context/userStore";

const EventDetails = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { token, user: authUser } = useAuth();

  const [event, setEvent] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [registering, setRegistering] = useState(false);
  const [isDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [showShareModal, setShowShareModal] = useState(false);

  // 🔹 Feedback form states (FIXED)
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, [eventId, token]);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/event/${eventId}`,
        { withCredentials: true }
      );
      setEvent(res.data.event);
      setFeedbacks(res.data.feedbacks || []);

      if (token) {
        const userRes = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/users/me`,
          {
            withCredentials: true,
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setUser(userRes.data.user);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load event details");
    } finally {
      setLoading(false);
    }
  };

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/feedback/event/${eventId}`
      );
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Feedback fetch error", err);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/feedback`,
        { event: eventId, rating, review },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchFeedbacks();
      setRating(0);
      setReview("");
      setShowFeedbackForm(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async () => {
    if (event.participationType === "Team") {
      navigate(`/events/${eventId}/team-room`);
      return;
    }

    try {
      setRegistering(true);

      await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/event/${eventId}/register`,
        {},
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setEvent((prev) => ({
        ...prev,
        registeredUsers: [...(prev.registeredUsers || []), user._id],
      }));

      alert("Registered successfully!");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader2 className="animate-spin w-12 h-12 text-indigo-500" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-red-500">{error}</p>
        <button onClick={() => navigate("/events")}>Back</button>
      </div>
    );
  }

  const isUserRegistered =
    user && event.registeredUsers?.includes(user._id);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24">
        <button
          onClick={() => navigate("/events")}
          className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors duration-300 mb-6 group"
        >
          <ArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" /> <span className="font-semibold">Back to Events</span>
        </button>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-slideInLeft">{event.title}</h1>
        <p className="text-gray-300 text-lg mb-8 max-w-4xl leading-relaxed animate-slideInLeft" style={{animationDelay: '200ms'}}>{event.description}</p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {["overview", "schedule", "venue", "rules", "coordinators", "feedback"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  activeTab === tab 
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50" 
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            )
          )}
        </div>

        {/* Tab Content */}
        {activeTab === "schedule" && <EventSchedule event={event} />}
        {activeTab === "venue" && <VenueInfo event={event} />}
        {activeTab === "rules" && <EventRules event={event} />}
        {activeTab === "coordinators" && (
          <CoordinatorContact event={event} />
        )}

        {activeTab === "feedback" && (
          <FeedbackSection
            eventId={eventId}
            feedbacks={feedbacks}
            user={user}
            renderStars={(rating) =>
              [...Array(rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                />
              ))
            }
          />
        )}

        {/* Register */}
        <div className="flex flex-wrap gap-4 mt-10">
          <button
            onClick={handleRegister}
            disabled={isUserRegistered || registering}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2 shadow-xl ${
              isUserRegistered 
                ? "bg-gray-700 text-gray-400 cursor-not-allowed" 
                : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 shadow-green-500/50"
            }`}
          >
            {registering ? (
              <><Loader2 className="animate-spin" /> Registering...</>
            ) : isUserRegistered ? (
              <><CheckCircle /> Already Registered</>
            ) : (
              <><Users /> Register Now</>
            )}
          </button>

          <button
            onClick={() => setShowShareModal(true)}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl shadow-purple-500/50 flex items-center gap-2"
          >
            <Share2 /> Share Event
          </button>
        </div>

        {showShareModal && (
          <ShareModal
            event={event}
            onClose={() => setShowShareModal(false)}
          />
        )}
      </div>

      <Footer />
    </div>
  );
};

export default EventDetails;
