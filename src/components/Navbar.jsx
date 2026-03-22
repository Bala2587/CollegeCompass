import React from 'react'
import { NavLink } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="no-print sticky top-0 z-50 border-b border-white/10 backdrop-blur-md bg-navy-950/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-lg leading-none">College</span>
              <span className="text-blue-400 font-bold text-lg leading-none">Compass</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`
              }
            >
              College 101
            </NavLink>
            <NavLink
              to="/calculator"
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`
              }
            >
              Calculator
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}
