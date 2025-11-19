import name from './assets/name.png'
import email from './assets/email.png'
import password from './assets/password.png'
import './Signup.css'
import { useState } from 'react'

function Signup() {

  const [action, setAction] = useState('Sign Up');

  return (
    <div className="container">
      <div className="header">
        <div className="title">{action}</div>
      </div>
      <div className="inputs">
        {action==="Login" ? <div></div> :
        <div className="input">
          <img src={name} alt="name-icon" className="input-icon" width={50}/>
          <input type="text" placeholder="Full Name" className="input-field" />
        </div>}
        
        <div className="input">
          <img src={email} alt="name-icon" className="input-icon" width={50}/>
          <input type="email" placeholder="Email" className="input-field" />
        </div>
        <div className="input">
          <img src={password} alt="name-icon" className="input-icon" width={50}/>
          <input type="Password" placeholder="Password" className="input-field" />
        </div>
      </div>
      {action==="Sign Up" ? <div></div> : <div className="forgot-password">Forgot Password?</div>}
      <div className="submit-container">
        <div className={action==="Login"?"submit gray":"submit"}
        onClick={()=>setAction('Sign Up')}>Sign Up</div>
        <div className={action==="Sign Up"?"submit gray":"submit"}
        onClick={()=>setAction('Login')}>Login</div>
      </div>
    </div>
  )
}
export default Signup