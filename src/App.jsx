import { useMemo } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'
import EmployeeProfileForm from './components/EmployeeProfileForm.jsx'
import HRDashboard from './components/HRDashboard.jsx'
import LeaveRequest from './components/LeaveRequest.jsx'
import LeaveManagement from './components/LeaveManagement.jsx'
import HRPolicy from './components/HRPolicy.jsx'
import About from './components/About.jsx'
import { useAuth } from './context/AppContext.jsx'
import logo from './logo.jpg'

function Protected({ children, requireRole }) {
  const { user, roles } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  if (requireRole && user.role !== requireRole) return <Navigate to={user.role === roles.HR ? '/hr' : '/profile'} replace />
  return children
}

function App() {
  const { user: currentUser, roles, logout, login } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const topNav = useMemo(() => (
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, position: 'relative'}}>
          <nav style={{ display: 'flex', gap: 12, alignItems: 'center'}}>
            {currentUser?.role === roles.HR && (
             <>  
              <Link to="/hr">HR Dashboard</Link>
              <Link to="/leave-management">Leave Management</Link>
               <Link to="/policy">HR Policy</Link>
                 <Link to="/about">About</Link>

             </> 
            )}
            {currentUser?.role === roles.EMPLOYEE && (
             <>   
              <Link to="/profile">My Profile</Link>
              <Link to="/leave-request">Leave Request</Link>
               <Link to="/policy">HR Policy</Link>
                  <Link to="/about">About</Link>
             </> 
            )}
          </nav>
          <h1 style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', margin:0}}>HR Portal</h1>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {currentUser ? (
              <>
                <span style={{ fontSize: 14, color: '#555' }}>{currentUser.name} ({currentUser.role})</span>
                <button onClick={handleLogout}>Logout</button>
              </>
            ) : null}
          </div>
        </header>
      ), [currentUser])

  return (
    <>
      <div className="site-header">
        <img src={logo} alt="Company logo" className="site-logo" />
      </div>
      <div className="container">
        {topNav}
        <Routes>
          <Route path="/" element={
            currentUser ? <Navigate to={currentUser.role === roles.HR ? '/hr' : '/profile'} replace /> : <Navigate to="/login" replace />
          } />
          <Route path="/login" element={<Login onLogin={(u) => {
            // Keep local state in sync via context API
            login(u)
            navigate(u.role === roles.HR ? '/hr' : '/profile')
          }} goToSignup={() => navigate('/signup')} />} />
          <Route path="/signup" element={<Signup onSignup={(u) => {
            login(u)
            navigate(u.role === roles.HR ? '/hr' : '/profile')
          }} goToLogin={() => navigate('/login')} />} />
          <Route path="/hr" element={
            <Protected requireRole={roles.HR}>
              <HRDashboard />
            </Protected>
          } />
          <Route path="/leave-management" element={
            <Protected requireRole={roles.HR}>
              <LeaveManagement />
            </Protected>
          } />
          <Route path="/profile" element={
            <Protected requireRole={roles.EMPLOYEE}>
              <EmployeeProfileForm user={currentUser} />
            </Protected>
          } />
          <Route path="/leave-request" element={
            <Protected requireRole={roles.EMPLOYEE}>
              <LeaveRequest user={currentUser} />
            </Protected>
          } />
          <Route path="/policy" element={
                <Protected>
                  <HRPolicy />
                </Protected>
              } />
          <Route path="/about" element={
                    <Protected>
                      <About />
                    </Protected>
                  } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {!currentUser && (
          <p className="read-the-docs" style={{ marginTop: 24 }}>
            HR portal for Cyberdyne Systems.
          </p>
        )}
      </div>
    </>
  )
}

export default App
