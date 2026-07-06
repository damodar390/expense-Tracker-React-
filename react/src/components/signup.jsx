import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

function Signup() {

    const navigate = useNavigate();

    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const registerUser=(e)=>{

        e.preventDefault();

        let users=JSON.parse(localStorage.getItem("users"))||[];

        const exists=users.find(u=>u.email===email);

        if(exists){

            totoast.warning("Email already exists");

            return;
        }

        users.push({

            name,
            email,
            password

        });

        localStorage.setItem("users",JSON.stringify(users));

        toast.success("Signup Successful");

        navigate("/");

    }

    return(

<div className="login-container">

<div className="card auth-card shadow">

<h2 className="text-center mb-4">

Create Account

</h2>

<form onSubmit={registerUser}>

<div className="mb-3">

<label>Name</label>

<input
className="form-control"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

</div>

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

<button className="btn btn-success w-100">

Signup

</button>

</form>

<hr/>

<p className="text-center">

Already have an account?

<Link to="/">

 Login

</Link>

</p>

</div>

</div>

    );

}

export default Signup;