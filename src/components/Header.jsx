import React from 'react'
import { Bell, Settings, User, Search } from 'lucide-react'

export function Header({ user }) {
  return (
    <header className="bg-surface border-b border-gray-800 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <h1 className="text-xl lg:text-2xl font-bold text-text-primary">
            Crypto Catalyst
          </h1>
          
          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
              <input
                type="text"
                placeholder="Search projects, news, or topics..."
                className="w-full pl-10 pr-4 py-2 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-accent w-2 h-2 rounded-full"></span>
          </button>

          {/* Settings */}
          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Settings className="w-5 h-5" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-2 ml-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-medium text-text-primary">
                {user?.email || 'Guest User'}
              </p>
              <p className="text-xs text-text-secondary">
                {user?.subscriptionTier || 'Free'} Plan
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}