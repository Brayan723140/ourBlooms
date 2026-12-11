import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../Styles/App.css'
import { supabase } from '../database/supabase.js'

function LogIn() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')
        setLoading(true)

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password,
            })

            if (error) {
                setMessage(`Login failed: ${error.message}`)
                return
            }

            navigate('/account')
        } catch (error) {
            setMessage(`Login failed: ${error instanceof Error ? error.message : 'Please try again.'}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="LogIn-container">
                <h1 className="heading1">LOGIN</h1>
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
                        <input
                            className="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="PASSWORD"
                            autoComplete="current-password"
                            required
                        />
                    </div>
                    <div className="LogLink">
                        <div className="paragraph1"><Link to="/forgot">Forgot your password?</Link></div>
                        <div className="paragraph1">Don't have an account? <Link to="/signup">Create one</Link></div>
                    </div>
                    <button className="About-us" type="submit" disabled={loading}>
                        {loading ? 'LOGGING IN...' : 'LOGIN'}
                    </button>
                    {message && <p role="alert">{message}</p>}
                </div>
            </div>
        </form>
    )
}

export default LogIn
