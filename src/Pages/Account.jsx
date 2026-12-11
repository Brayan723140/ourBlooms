import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import '../Styles/App.css'

function Account() {
    const { user, loading, error, logOut } = useAuth()
    const [message, setMessage] = useState('')
    const [loggingOut, setLoggingOut] = useState(false)
    const navigate = useNavigate()

    async function handleLogOut() {
        setMessage('')
        setLoggingOut(true)

        try {
            const { error: logOutError } = await logOut()
            if (logOutError) {
                setMessage(`Could not log out: ${logOutError.message}`)
                return
            }
            navigate('/login', { replace: true })
        } catch (logOutError) {
            setMessage(`Could not log out: ${logOutError instanceof Error ? logOutError.message : 'Please try again.'}`)
        } finally {
            setLoggingOut(false)
        }
    }

    if (loading) {
        return <p role="status">Loading your account...</p>
    }

    if (error) {
        return <p role="alert">{error}</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    const name = user.user_metadata?.full_name
        || user.user_metadata?.username
        || user.email

    return (
        <div className="signup-page">
            <section className="Signup-container account-container">
                <h1 className="heading1">Your account</h1>
                <p className="paragraph1">Welcome, {name}</p>
                <p className="paragraph1">{user.email}</p>
                <button className="About-us" type="button" onClick={handleLogOut} disabled={loggingOut}>
                    {loggingOut ? 'LOGGING OUT...' : 'LOG OUT'}
                </button>
                {message && <p role="alert">{message}</p>}
                <Link to="/">Return to home</Link>
            </section>
        </div>
    )
}

export default Account
