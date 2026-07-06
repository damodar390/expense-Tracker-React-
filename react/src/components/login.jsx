import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const loginUser = (e) => {

        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (!user) {
            toast.error("Invalid Email or Password");
            return;
        }

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        navigate("/verify");
    };

    return (

        <div className="login-container">

            <div className="card auth-card shadow">

                <h2 className="text-center mb-4">
                    Expense Tracker
                </h2>

                <form onSubmit={loginUser}>

                    <div className="mb-3">

                        <label>Email</label>

                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label>Password</label>

                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <button className="btn btn-primary w-100">

                        Login

                    </button>

                </form>

                <hr />

                <p className="text-center">

                    Don't have an account?

                    <Link to="/signup">

                        Signup

                    </Link>

                </p>

            </div>

        </div>

    );
}

export default Login;