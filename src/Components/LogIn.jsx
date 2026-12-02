import {useState} from 'react';
import '../Styles/App.css'
import { Link } from 'react-router-dom'
function LogIn(){
const [username, setUserName] = useState('')
    const [password, setPassword] = useState('')
      return(
    <form>
            <div className="LogIn-container">
                <div className="heading1">LOGIN</div>

                <div className="Form">
                    <div className="inputs">
                        <input className="username" type="text" value={username}
                            onChange={(event) => setUserName(event.target.value)}
                            placeholder="USERNAME" />

                        <input className="password" type="password" value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="PASSWORD" />
                    </div>
                    <button className="About-us" type="submit">LOGIN</button>
                    <div className="paragraph1">Dont have an account? <Link to="/signup">Sign up</Link></div>

                    <div className="paragraph1">Dont have an account? <Link to="/signup">Sign up</Link></div>

                </div>
            </div>
        </form>
    )
}
export default LogIn