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
          className="flex items-center gap-2 text-gray-400 mb-6"
        >
          <ArrowLeft /> Back
        </button>

        <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
        <p className="text-gray-300 mb-6">{event.description}</p>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {["overview", "schedule", "venue", "rules", "coordinators", "feedback"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded ${
                  activeTab === tab ? "bg-indigo-600" : "bg-gray-800"
                }`}
              >
                {tab.toUpperCase()}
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
        <button
          onClick={handleRegister}
          disabled={isUserRegistered || registering}
          className="mt-8 px-6 py-3 bg-indigo-600 rounded-lg"
        >
          {isUserRegistered ? "Already Registered" : "Register"}
        </button>

        <button
          onClick={() => setShowShareModal(true)}
          className="ml-4 px-6 py-3 bg-blue-600 rounded-lg"
        >
          <Share2 className="inline mr-2" /> Share
        </button>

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
