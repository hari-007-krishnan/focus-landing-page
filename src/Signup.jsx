import "./signup.css"
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react"
function Signup() {
    const [password, setpassword] = useState("")
    const [confirmpassword, setconfirmpassword] = useState("")
    const [error, seterror] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        if (!confirmpassword) {
            seterror("");
            return;
        }
        if (password !== confirmpassword) {
            seterror("Password did not Match");
        } else {
            seterror("");
        }
    }, [password, confirmpassword]);

    return (
        <div className="container py-4">
            <div className="signinbox">
                <i
                    className="bi bi-arrow-left-square back-icon"
                    onClick={() => navigate(-1)}
                ></i>
                <h2 className='text-light text-center pt-2 mb-3'>Focus</h2>
                <label className='label fs-5  text-light pt-2'>Username</label>
                <input className='inputbox' type="name"></input>
                <label className='label fs-5  text-light pt-2'>EmailID</label>
                <input className='inputbox' type="email"></input>
                <label className='label fs-5  text-light pt-3'>Password</label>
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
                <label className='label fs-5  text-light pt-3'> Confirm Password</label>
                <div className="password-wrapper">
                    <input
                        className="inputbox"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmpassword}
                        onChange={(e) => setconfirmpassword(e.target.value)}
                    />
                    <i
                        className={`bi ${showConfirmPassword ? "bi-eye" : "bi-eye-slash"} eye-icon`}
                        onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                    ></i>
                </div>
                {error && (
                    <p className="text-danger mt-1 text-center">
                        {error}
                    </p>
                )}
                <div className='btn1'>
                    <button className=' btn btn-outline-light sign-btn1' disabled={!!error}>Sign in</button></div>
            </div>
        </div>
    )
}

export default Signup;