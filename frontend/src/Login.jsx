import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';



const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
 const navigate = useNavigate();
 // aagar pehle se login hai to seedha dashboard par chhaalla gayehah
  useEffect(() => {
    if(localStorage.getItem('token')){
      navigate('/dashboard');
    }
  }, [navigate]);


    const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

//   yeh submit walah he function 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // token save hoo gayegha apne local storagee me
      localStorage.setItem('token', res.data.token);
      
      alert('Login Successful!');
      // Dashboard par redirect karo
      navigate('/dashboard'); 
    } catch (err) {
      console.error(err);
      alert('Invalid Credentials');
    }
  }
  return (
    <div>
        <div>
            <h2>LOGIN TO YOUR ACCOUNT </h2>

            <form onSubmit={handleSubmit} >
                
        Email:  <input type="email" name="email" placeholder="Email Address"  onChange={handleChange} required />

         Password : <input type="password" name="password" placeholder="Password"  onChange={handleChange} required />
                
                <button type='Submit'>Login </button>  
                </form>   
          <p >
          create your accound ==== <Link to="/register">Create Account</Link>
        </p>

            </div>
            </div>

)
}

export default Login;