import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Login = () => {
    const [ data,setData ] = useState ({
        UserName: '',
        Password: ''
    });
    const navigate = useNavigate();
    const handleChange = (e) => {
        setData({ ...data,[e.target.name]: e.target.value})
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
    
    try {
        const response = await axios.post("http://localhost:3000/api/login",data);
        console.log(response.data.message)
        if(response.data.message === 'Login succesfull') {
            alert('Login successful')
        navigate('/post')
    } else {
        alert(response.data.message || 'Invalid credentials')
    }

    } catch (error) {
        console.log(error)
        alert('Failed')
    }
}
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-400"> 
        <div className="bg-white p-8 rounded shadow-md w-96">
            <h1>Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col">
                <div>
                <label htmlFor="">UserName</label>
                <input type="text" name="UserName" className="text-white" value={data.UserName} onChange={handleChange} required/>
                </div>
                <div>
                    <label htmlFor="">Password</label>
                    <input type="password" name="Password" className="text-white" value={data.Password} onChange={handleChange}  required/>
                </div>
                <br />
                <button className="bg-amber-400">Login</button>
                <div>
                <Link to="/register" className="text-black">Don't have an account? <p className="hover:underline text-blue-400">Signup</p></Link>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login