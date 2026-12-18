import {useState} from 'react';
import '../Styles/App.css'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../database/supabase.js'

function Signup(){
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [username, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [agreed, setAgreed] = useState(false)
    const [canResendConfirmation, setCanResendConfirmation] = useState(false)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()
        const normalizedFirstName = firstName.trim()
        const normalizedLastName = lastName.trim()
        const normalizedUsername = username.trim()
        const normalizedEmail = email.trim()

        if (!normalizedFirstName || !normalizedLastName) {
            setMessage('Please enter your first and last name.')
            return
        }
        if (normalizedUsername.length < 1 || normalizedUsername.length > 50) {
            setMessage('Username must be between 1 and 50 characters.')
            return
        }
        if (password !== confirmPassword) {
            setMessage('Passwords do not match.')
            return
            }

        if (!agreed) {
            setMessage('You must agree to the terms to sign up.')
            return
}

        setMessage('')
setCanResendConfirmation(false)
        setLoading(true)

        try {
            const { data, error: signUpError } = await supabase.auth.signUp({
                email: normalizedEmail,
                password,
                options: {
                    data: {
                        first_name: normalizedFirstName,
                        last_name: normalizedLastName,
                        username: normalizedUsername,
                    },
                    emailRedirectTo: `${window.location.origin}/confirmed`,
                },
            })

            if (signUpError) {
                setCanResendConfirmation(/confirmation email/i.test(signUpError.message))
                setMessage(`Sign-up failed: ${signUpError.message}`)
                return
            }

            const { error: submissionError } = await supabase
                .from('signup_submissions')
                .insert({ username: normalizedUsername, email: normalizedEmail })

            setCanResendConfirmation(!data.session)
            if (submissionError) {
                console.error('Saving sign-up details failed:', submissionError.message)
                setMessage(
                    data.session
                        ? 'Your account was created, but saving the signup record failed.'
                        : 'Your account was created and a confirmation email was sent, but saving the signup record failed.'
                )
                if (data.session) navigate('/account')
                return
            }

            setMessage(
                data.session
                    ? 'Account created successfully.'
                    : 'Account created. Check your email for a confirmation link before logging in.'
            )
            if (data.session) navigate('/account')
        } catch (error) {
            setMessage(`Sign-up failed: ${error instanceof Error ? error.message : 'Please try again.'}`)
        } finally {
            setLoading(false)
        }
    }

    async function handleResendConfirmation() {
        setMessage('')
        setLoading(true)

        try {
            const { error } = await supabase.auth.resend({
                type: 'signup',
                email: email.trim(),
                options: { emailRedirectTo: `${window.location.origin}/confirmed` },
            })

            if (error) {
                setMessage(`Could not resend confirmation email: ${error.message}`)
                return
            }

            setMessage('If an unconfirmed account exists for this email, a new confirmation link has been sent.')
        } catch (error) {
            setMessage(`Could not resend confirmation email: ${error instanceof Error ? error.message : 'Please try again.'}`)
        } finally {
            setLoading(false)
        }

    }

    return(
    <form onSubmit={handleSubmit}>
        <div className="Signup-container">
            <div className="heading1">SIGN UP</div>

            <div className="Form">
                <div className="inputs">
                    <input
                        className="username"
                        type="text"
                        value={firstName}
                        autoComplete="given-name"
                        aria-label="First name"
                        required
                        onChange={(event) => setFirstName(event.target.value)}
                        placeholder="FIRST NAME"
                    />
                    <input
                        className="username"
                        type="text"
                        value={lastName}
                        autoComplete="family-name"
                        aria-label="Last name"
                        required
                        onChange={(event) => setLastName(event.target.value)}
                        placeholder="LAST NAME"
                    />
                    <input className="username" type="text" value={username}
                        maxLength={50} required
                        onChange={(event) => setUserName(event.target.value)}
                        placeholder="USERNAME" />
                    <input className="email" type="email" value={email}
                        required
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="EMAIL" />
                    <input className="password" type="password" value={password} required
              onChange={(event) => setPassword(event.target.value)}
              placeholder="PASSWORD"
            />
            <input
              className="password"type="password" value={confirmPassword} required
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="CONFIRM PASSWORD"

            />
            <label className="checkbox-label">

            <input type="checkbox" checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                />
                <div className="paragraph"> I accept the terms and conditions  </div>
                 </label>
                </div>
                <button className="About-us" type="submit" disabled={loading}>
                    {loading ? 'PLEASE WAIT...' : 'SUBMIT'}
                </button>
                {message && <p role="status" aria-live="polite">{message}</p>}
                {canResendConfirmation && (
                    <button className="About-us" type="button" onClick={handleResendConfirmation} disabled={loading}>
                        RESEND CONFIRMATION EMAIL
                    </button>
                )}
                <div className="paragraph1">Already have an account? <Link to="/login">Log in</Link></div>
            </div>
        </div>
    </form>
    )
}
export default Signup