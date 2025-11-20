import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { storage, roles } from '../storage.js'

// Central application context to share auth/session and simple data access helpers
const AppContext = createContext(undefined)

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => storage.getSession())

  // Keep session state in sync across tabs and writes
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'hrportal_session') {
        setUser(storage.getSession())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // Auth API
  const login = (nextUser) => {
    storage.setSession(nextUser)
    setUser(nextUser)
  }

  const logout = () => {
    storage.clearSession()
    setUser(null)
  }

  // Profiles API (simple passthrough to storage)
  const profiles = {
    getByEmail: (email) => storage.getProfileByEmail(email),
    upsert: (profile) => storage.upsertProfile(profile),
    remove: (email) => storage.deleteProfile(email),
    list: () => storage.getProfiles(),
  }

  // Leave requests API
  const leaves = {
    listAll: () => storage.getLeaveRequests(),
    listByEmail: (email) => storage.getLeaveRequestsByEmail(email),
    add: (req) => storage.addLeaveRequest(req),
    update: (id, updates) => storage.updateLeaveRequest(id, updates),
    remove: (id) => storage.deleteLeaveRequest(id),
  }

  const value = useMemo(() => ({
    // session/auth
    user,
    setUser,
    login,
    logout,
    roles,
    // domain helpers
    profiles,
    leaves,
  }), [user])

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

// Base hook (internal)
export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within an AppProvider')
  return ctx
}

// Convenience hooks
export function useAuth() {
  const { user, setUser, login, logout, roles } = useAppContext()
  return { user, setUser, login, logout, roles }
}

export function useProfiles() {
  const { profiles } = useAppContext()
  return profiles
}

export function useLeaves() {
  const { leaves } = useAppContext()
  return leaves
}
