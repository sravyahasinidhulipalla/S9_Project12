import { useState } from 'react'
import './App.css'

function Dashboard({ onLogout }) {
  return (
    <div className="dashboard">
      <h2>Welcome to Dashboard!</h2>
      <button onClick={onLogout}>Logout</button>
    </div>
  )
}

function App() {
  const [openModal, setOpenModal] = useState(null) // 'login', 'register', null
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = () => {
    setIsLoggedIn(true)      // ✅ user logged in
    setOpenModal(null)       // ✅ close login modal
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  if (isLoggedIn) {
    return <Dashboard onLogout={handleLogout} />
  }

  return (
    <>
      <button onClick={() => setOpenModal('login')}>
        Open Login
      </button>
      <button onClick={() => setOpenModal('register')}>
        Open Registration
      </button>

      {/* Login Modal */}
      {openModal === 'login' && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /><br />
            <input type="password" placeholder="Password" />

            <div className="actions">
              <button onClick={() => setOpenModal(null)}>Cancel</button>
              <button onClick={handleLogin}>Login</button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {openModal === 'register' && (
        <div className="overlay">
          <div className="modal">
            <h2>Registration</h2>
            <input type="text" placeholder="Username" /><br />
            <input type="email" placeholder="Email" /><br />
            <input type="password" placeholder="Password" />

            <div className="actions">
              <button onClick={() => setOpenModal(null)}>Cancel</button>
              <button>Register</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App