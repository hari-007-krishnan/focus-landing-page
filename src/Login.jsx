import React from "react"
import "./login.css"
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState} from "react"
function Login() {
    const[password,setpassword]=useState("")
    const[showPassword, setShowPassword]=useState("")
    const navigate = useNavigate();
    return (
        <div className="container loginpage py-5">
            <div className="loginbox">
                <i
                    className="bi bi-arrow-left-square back-icon"
                    onClick={() => navigate(-1)}
                ></i>
                <h2 className='text-light text-center pt-2 mb-3'>Focus</h2>
                <label className='label fs-5  text-light pt-2'>Username</label>
                <input className='inputbox' type="name"></input>
                <label className='label fs-5  text-light pt-3 '>Password</label>
                <div className="password-wrapper">
                    <input
                        className="inputbox"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                    />
                    <i
                        className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"} eye-icon`}
                        onClick={() => setShowPassword(!showPassword)}
                    ></i>
                </div>
                <div className='btn1'>
                    <button className=' btn btn-outline-light log-btn1'>Log in</button></div>
                <p className='pt-2 fs-5 text-light text-center'>new user ? sign up.</p>
                <div className='btn2'>
                    <Link to="/signup" className='btn btn-outline-light log-btn2 mx-auto'>Sign up</Link>
                </div>
            </div>
        </div>
    )
}

export default Login