import google from '../assets/google.png'
import {useState} from 'react';
import '../Styles/App.css'
import { Link } from 'react-router-dom'
import { supabase } from '../database/supabase.js'

function Signup(){
    const [username, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [agreed, setAgreed] = useState(false)
    const [googleSignInLoading, setGoogleSignInLoading] = useState(false)

    async function handleGoogleSignIn() {
        setMessage('')
        setGoogleSignInLoading(true)

        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: window.location.origin },
        })

        if (error) {
            setMessage(`Google sign-in failed: ${error.message}`)
            setGoogleSignInLoading(false)
        }
    }


    async function handleSubmit(event) {
        event.preventDefault()
        const normalizedUsername = username.trim()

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

        const { error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { username: normalizedUsername },
            },
        })

        if (signUpError) {
            setMessage(`Sign-up failed: ${signUpError.message}`)
            return
        }

        const { error: submissionError } = await supabase
            .from('signup_submissions')
            .insert({ username: normalizedUsername, email: email.trim() })

        if (submissionError) {
            console.error('Saving sign-up details failed:', submissionError.message)
            setMessage('Your account was created, but saving the signup record failed.')
            return
        }

        setMessage('Account created. ')

    }

    return(
    <form onSubmit={handleSubmit}>
        <div className="Signup-container">
            <div className="heading1">SIGN UP</div>
            <div className="Sign-in-with-button">
                <button className="Sign-in-with-google" type="button" onClick={handleGoogleSignIn} disabled={googleSignInLoading}>
                    {googleSignInLoading ? 'Redirecting...' : 'Sign in with Google'}
                </button>
                <div className="google">
                    <img src={google} alt="google"></img>
                </div>
            </div>
            <div className="heading1">OR</div>
            <div className="Form">
                <div className="inputs">
                    <input className="username" type="text" value={username}
                        maxLength={50} required
                        onChange={(event) => setUserName(event.target.value)}
                        placeholder="USERNAME" />
                    <input className="email" type="email" value={email}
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
                <button className="About-us" type="submit">SUBMIT</button>
                {message && <p role="status">{message}</p>}
                <div className="paragraph1">Already have an account? <Link to="/login">Log in</Link></div>
            </div>
        </div>
    </form>
    )
}
export default Signup