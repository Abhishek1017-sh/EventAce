"use client"

import React, { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import axios from "axios"
import img1 from "../images/Adobe Express - file (1).png"
import { CgProfile } from "react-icons/cg"
import { BiLogIn } from "react-icons/bi"
import { QrCode, Bell, Moon, Sun, Menu, X, Plus, UserCog } from "lucide-react"
import { RiLogoutCircleLine } from "react-icons/ri"
import { useTheme } from "../Context/ThemeContext"
import { useNotifications } from "../../Context/NotificationContext"
import RoleSelectionDialog from "../AuthCard/RoleSelectionDialog"

// Uses DM Sans Thin for a modern, thin navbar font
const Navbar = React.memo(function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [showRoleDialog, setShowRoleDialog] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const { unreadCount } = useNotifications()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Check login status via cookies
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("glubsToken");
      if (!token) {
        setIsLoggedIn(false);
        setUser(null);
        return;
      }
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/users/me`, {
          withCredentials: true,
        })
        setIsLoggedIn(!!res.data.user)
        setUser(res.data.user)
      } catch {
        setIsLoggedIn(false)
        setUser(null)
      }
    }
    checkAuth()
  }, [location.pathname])


  const getProfileLink = () => {
    const userData = localStorage.getItem("glubsUser")
    if (userData) {
      const role = JSON.parse(userData).role
      if (role === "student") return "/student/dashboard"
      if (role === "admin") return "/admin/dash"
      if (role === "club-admin") return "/clubadmin"
    }
    return "/"
  }

  const handleLogout = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/users/logout`, {}, { withCredentials: true });
      setIsLoggedIn(false);
      setUser(null);
      localStorage.removeItem("glubsUser");
      localStorage.removeItem("glubsToken");
      window.dispatchEvent(new Event("authUpdate"));
      navigate("/");
      window.location.reload();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };


  // Enhanced navbar styling with better overlay effect
  const navbarBg = scrolled
    ? theme === "dark"
      ? "bg-gray-900/95 backdrop-blur-2xl border-gray-700/40 shadow-2xl shadow-black/30"
      : "bg-white/95 backdrop-blur-2xl border-gray-200/40 shadow-2xl shadow-black/10"
    : theme === "dark"
      ? "bg-gray-900/80 backdrop-blur-xl border-gray-800/30"
      : "bg-white/80 backdrop-blur-xl border-gray-200/30"

  const navItems = ["Home", "About", "Events", "Clubs"]

  return (
    <>
      {/* Main Navbar - Overlay Style */}
      <nav
        className={`max-w-5xl mx-auto mt-3 w-[97%] flex items-center px-3 lg:px-4 fixed left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-out border-b border-none rounded-xl shadow-lg bg-white/80 backdrop-blur-xl font-dm-sans ${scrolled ? "py-1.5" : "py-2"}`}
        style={{
          top: 0,
          boxShadow: "0 4px 16px 0 rgba(31, 38, 135, 0.13)", // Softer, smaller shadow
          borderRadius: "16px",
          background: theme === "dark"
            ? "rgba(24, 24, 27, 0.85)"
            : "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          fontFamily: "'DM Sans', Arial, sans-serif",
          fontWeight: 400,
        }}
      >
        {/* Logo Section with Company Name */}
        <div className="flex-shrink-0 flex items-center gap-3">
          <Link to="/" className="group relative flex items-center gap-3">
            <div className="relative overflow-hidden rounded-xl p-2 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-cyan-500/10 group-hover:to-blue-500/10">
              <img
                src={img1 || "/placeholder.svg"}
                alt="logo"
                className="w-8 h-8 object-contain transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/20 to-cyan-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
            </div>
            <div
              className={`font-bold text-2xl tracking-tight transition-all duration-300 ${theme === "dark" ? "text-white group-hover:text-cyan-400" : "text-gray-900 group-hover:text-cyan-600"
                }`}
            >
              EventAce
            </div>
          </Link>
        </div>

        {/* Desktop Navigation - Absolutely Centered */}
        <div className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="flex items-center space-x-4">
            {navItems.map((item, index) => {
              const isActive =
                location.pathname === `/${item.toLowerCase()}` || (location.pathname === "/" && item === "Home")
              return (
                <Link
                  key={item}
                  to={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                  className={`relative px-4 py-2 text-base tracking-wide transition-all duration-300 group font-normal` +
                    (isActive
                      ? theme === "dark"
                        ? " text-cyan-400"
                        : " text-cyan-600"
                      : theme === "dark"
                        ? " text-gray-300 hover:text-white"
                        : " text-gray-700 hover:text-gray-900"
                    )}
                  style={{
                    animationDelay: `${index * 50}ms`,
                    fontFamily: "'DM Sans', Arial, sans-serif",
                    fontWeight: 400,
                  }}
                >
                  <span className="relative z-10">{item}</span>

                  {/* Bottom border effect */}
                  <div
                    className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ease-out ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </Link>
              )
            })}
          </div>
        </div>

        {/* Desktop Actions - Compact Design */}
        <div className="hidden lg:flex items-center gap-1.5 ml-auto">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-all duration-300 ${theme === "dark"
              ? "bg-yellow-900/20 hover:bg-yellow-800/30 text-yellow-400"
              : "bg-blue-100/50 hover:bg-blue-200/50 text-blue-600"
              }`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {isLoggedIn ? (
            <>
              {/* Notifications */}
              <Link
                to="/notifications"
                className={`relative p-2 rounded-lg transition-all duration-300 ${theme === "dark"
                  ? "bg-gray-800/50 hover:bg-gray-700/50 text-gray-300"
                  : "bg-gray-100/50 hover:bg-gray-200/50 text-gray-600"
                  }`}
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white dark:border-gray-900">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Link>

              {/* Profile */}
              <Link
                to={getProfileLink()}
                className={`p-2 rounded-lg transition-all duration-300 ${theme === "dark"
                  ? "bg-cyan-900/30 hover:bg-cyan-800/40 text-cyan-400"
                  : "bg-cyan-100/50 hover:bg-cyan-200/50 text-cyan-600"
                  }`}
                title="Profile"
              >
                <CgProfile className="w-4 h-4" />
              </Link>

              {/* Change Role */}
              <button
                onClick={() => setShowRoleDialog(true)}
                className={`hidden xl:block p-2 rounded-lg transition-all duration-300 ${theme === "dark"
                  ? "bg-purple-900/30 hover:bg-purple-800/40 text-purple-400"
                  : "bg-purple-100/50 hover:bg-purple-200/50 text-purple-600"
                  }`}
                title="Change Role"
              >
                <UserCog className="w-4 h-4" />
              </button>

              {/* Create Hackathon - Only for Admin & Club Admin */}
              {(user?.role === "admin" || user?.role === "club-admin") && (
                <Link
                  to="/events/add"
                  className={`p-2 rounded-lg transition-all duration-300 ${theme === "dark"
                    ? "bg-green-900/30 hover:bg-green-800/40 text-green-400"
                    : "bg-green-100/50 hover:bg-green-200/50 text-green-600"
                    }`}
                  title="Create Hackathon"
                >
                  <Plus className="w-4 h-4" />
                </Link>
              )}

              {/* QR Scan - Club Admin Only */}
              {user?.role === "club-admin" && (
                <Link
                  to="/qr-scan"
                  className={`hidden xl:block p-2 rounded-lg transition-all duration-300 ${theme === "dark"
                    ? "bg-gray-800/50 hover:bg-gray-700/50 text-gray-300"
                    : "bg-gray-100/50 hover:bg-gray-200/50 text-gray-600"
                    }`}
                  title="QR Scan"
                >
                  <QrCode className="w-4 h-4" />
                </Link>
              )}

              {/* Logout */}
              <button
                onClick={handleLogout}
                className={`p-2 rounded-lg transition-all duration-300 ${theme === "dark"
                  ? "bg-red-900/30 hover:bg-red-800/40 text-red-400"
                  : "bg-red-100/50 hover:bg-red-200/50 text-red-600"
                  }`}
                title="Logout"
              >
                <RiLogoutCircleLine className="w-4 h-4" />
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${theme === "dark"
                ? "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white"
                : "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
                } border border-white/20`}
              title="Login"
            >
              <span className="flex items-center gap-1.5 text-sm">
                <BiLogIn className="w-4 h-4" />
                Login
              </span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button - Moved to Right */}
        <div className="lg:hidden flex items-center ml-auto">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`p-2 rounded-lg transition-all duration-300 ${theme === "dark"
              ? "text-gray-300 hover:text-white hover:bg-gray-800/50"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50"
              } hover:scale-105 active:scale-95`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden fixed top-20 right-4 bg-gray-900/90 backdrop-blur-md p-6 rounded-xl shadow-lg min-w-[180px] z-[10000] border border-gray-700/50">
          <ul className="flex flex-col space-y-4">
            {["Home", "About", "Events", "Clubs"].map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className={`text-[16px] font-medium ${location.pathname === `/${item.toLowerCase()}` || (location.pathname === "/" && item === "Home")
                    ? "text-cyan-400 font-semibold"
                    : "text-gray-300 hover:text-white"
                    }`}
                >
                  {item}
                </Link>
              </li>
            ))}
            {/* Mobile Theme Toggle */}
            <li>
              <button
                onClick={() => {
                  toggleTheme()
                  setMenuOpen(false)
                }}
                className="flex items-center gap-2 text-gray-300 hover:text-white w-full text-left"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
            </li>
            {isLoggedIn ? (
              <>
                <li>
                  <Link
                    to="/notifications"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-gray-300 hover:text-white"
                  >
                    <Bell className="w-5 h-5" />
                    Notifications
                    {unreadCount > 0 && (
                      <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to={getProfileLink()}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-gray-300 hover:text-white"
                  >
                    <CgProfile className="w-5 h-5" /> Profile
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setShowRoleDialog(true)
                      setMenuOpen(false)
                    }}
                    className="flex items-center gap-2 text-gray-300 hover:text-white w-full text-left"
                  >
                    <UserCog className="w-5 h-5" /> Change Role
                  </button>
                </li>
                {(user?.role === "admin" || user?.role === "club-admin") && (
                  <li>
                    <Link
                      to="/events/add"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 text-green-400 hover:text-green-300 font-medium"
                    >
                      <Plus className="w-5 h-5" /> Create Hackathon
                    </Link>
                  </li>
                )}
                {user?.role === "club-admin" && (
                  <li>
                    <Link
                      to="/qr-scan"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 text-gray-300 hover:text-white"
                    >
                      <QrCode className="w-5 h-5" /> QR Scan
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    onClick={() => {
                      handleLogout()
                      setMenuOpen(false)
                    }}
                    className="bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-md hover:bg-red-500/30 w-full text-left flex items-center gap-2"
                  >
                    <RiLogoutCircleLine className="w-5 h-5" /> Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/auth"
                  onClick={() => setMenuOpen(false)}
                  className="bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 px-4 py-2 rounded-md hover:bg-cyan-600/30 flex items-center gap-2"
                >
                  <BiLogIn className="w-5 h-5" /> Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Role Selection Dialog */}
      {showRoleDialog && <RoleSelectionDialog onClose={() => setShowRoleDialog(false)} />}
    </>
  )
})

export default Navbar
