import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Register = () => {
    const [ data,setData ] = useState({
        UserName: '',
        Password: ''
    });
    const navigate = useNavigate();
    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value});
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const response = await axios.post("http://localhost:3000/api/register",data);
            console.log(response.data.message);
            if(response.data.message === 'Successful') {
                alert('Login successul')
            navigate('/login')
        } else {
            alert(response.data.message || 'Invalid credentials')
        } 
        } catch(error) {
            console.log(error.response?.data)
            alert(error.response?.data?.message)
        }
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-400">
        <div className="bg-white p-8 rounded shadow-md w-96">
            <h1>Register</h1>
            <form onSubmit={handleSubmit} className="flex flex-col">
                <div>
                <label htmlFor="">UserName</label>
                <input type="text" name="UserName" className="text-white" value={data.UserName} onChange={handleChange}/>
                </div>
                <div>
                    <label htmlFor="">Password</label>
                    <input type="password" name="Password" className="text-white" value={data.Password} onChange={handleChange} />
                </div>
                <button className="bg-amber-400">Register </button>
                <div>
                    <Link to="/login" className="text-black"> Already have an account? <p className="hove:underline text-blue-400">Login</p></Link>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Register