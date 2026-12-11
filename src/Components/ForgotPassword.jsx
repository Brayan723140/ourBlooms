import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../Styles/App.css'
import { supabase } from '../database/supabase.js'

function ForgotPassword() {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')
        setLoading(true)

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
                redirectTo: `${window.location.origin}/newpass`,
            })

            if (error) {
                setMessage(`Could not send the password reset email: ${error.message}`)
                return
            }

            setMessage('If an account exists for this email, a password reset link has been sent.')
        } catch (error) {
            setMessage(`Could not send the password reset email: ${error instanceof Error ? error.message : 'Please try again.'}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="ForgotPassword-container">
                <h1 className="heading1">FORGOT PASSWORD</h1>
                <p className="paragraph1">Enter your email and we'll send you a link to reset your password.</p>
                <div className="Form">
                    <div className="inputs">
                        <input
                            className="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="EMAIL"
                            autoComplete="email"
                            required
                        />
                    </div>
                    <button className="About-us" type="submit" disabled={loading}>
                        {loading ? 'SENDING...' : 'SEND RESET LINK'}
                    </button>
                    {message && <p role="status" aria-live="polite">{message}</p>}
                    <Link to="/login">Back to login</Link>
                </div>
            </div>
        </form>
    )
}

export default ForgotPassword
