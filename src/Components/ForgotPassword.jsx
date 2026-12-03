import { useState } from 'react';
import '../Styles/App.css';

function ForgotPassword() {
    const [email, setEmail] = useState('');

    return (
        <form>
            <div className="ForgotPassword-container">
                <div className="heading1">FORGOT PASSWORD</div>
                <p className="paragraph1">Enter your email and we'll send you a link to reset your password</p>
                <div className="Form">
                    <div className="inputs">
                        <input className="email" type="text" value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="EMAIL" />
                    </div>
                    <button className="About-us" type="submit">SEND RESET LINK</button>
                </div>
            </div>
        </form>
    );
}

export default ForgotPassword;
