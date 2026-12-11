import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../Styles/App.css'
import { supabase } from '../database/supabase.js'

function NewPass() {
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [updated, setUpdated] = useState(false)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.')
            return
        }

        setMessage('')
        setLoading(true)

        try {
            const { error } = await supabase.auth.updateUser({ password })

            if (error) {
                setMessage(`Could not update your password: ${error.message}`)
                return
            }

            setUpdated(true)
            setMessage('Your password has been updated.')
        } catch (error) {
            setMessage(`Could not update your password: ${error instanceof Error ? error.message : 'Please try again.'}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="Signup-container">
                <h1 className="heading1">NEW PASSWORD</h1>
                <p className="paragraph1">Enter your new password below.</p>
                {!updated && (
                    <div className="Form">
                        <div className="inputs">
                            <input
                                className="new-password"
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="NEW PASSWORD"
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />
                            <input
                                className="confirm-password"
                                type="password"
                                value={confirmPassword}
                                onChange={(event) => setConfirmPassword(event.target.value)}
                                placeholder="CONFIRM PASSWORD"
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />
                        </div>
                        <button className="About-us" type="submit" disabled={loading}>
                            {loading ? 'UPDATING...' : 'UPDATE PASSWORD'}
                        </button>
                    </div>
                )}
                {message && <p role="status" aria-live="polite">{message}</p>}
                {updated && <Link to="/login">Go to login</Link>}
            </div>
        </form>
    )
}

export default NewPass
