import '../Styles/App.css'
import { Link } from 'react-router-dom'

function Confirmed() {
    const searchParams = new URLSearchParams(window.location.search)
    const hashParams = new URLSearchParams(window.location.hash.slice(1))
    const error = searchParams.get('error_description')
        || searchParams.get('error')
        || hashParams.get('error_description')
        || hashParams.get('error')
    const confirmationFailed = Boolean(error)

    return (
        <div className="signup-page">
            <div className="Signup-container">
                <h1 className="heading1">
                    {confirmationFailed ? 'Confirmation link expired' : 'Email confirmed'}
                </h1>
                <p className="paragraph1">
                    {confirmationFailed
                        ? `This confirmation link is invalid or expired${error ? `: ${error}` : '.'} You can request a new link from the sign-up page.`
                        : 'Your email is confirmed. Your account is ready.'}
                </p>
                <Link className="About-us" to={confirmationFailed ? '/signup' : '/login'}>
                    {confirmationFailed ? 'Back to sign up' : 'Go to login'}
                </Link>
            </div>
        </div>
    )
}

export default Confirmed