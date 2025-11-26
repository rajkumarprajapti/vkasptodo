  import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  
   const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Backend API call
      await axios.post('http://localhost:5000/api/auth/register', formData);
      alert('Registration Successful! Please Login.');
       navigate('/login');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || 'Registration Failed');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
        <div>
            <h2>CREATE YOUR ACCOUNT </h2>


            <form onSubmit={handleSubmit} style={{margin:'20px', padding: '20px'}}>
              Name:   <input type='text' name='username' placeholder='please enter your name '  onChange={handleChange} required />     <br />  <br />
                Email:  <input type='email' name ='email' placeholder='please enter your email '  onChange={handleChange} required /> <br /> <br />
                Password:  <input type='password' name="password" placeholder='please enter your password '  onChange={handleChange} required />  <br />  <br />
                <button type='submit' disabled={loading}>{loading ? 'Registering...' : 'Register'}</button> <br />  <br />
            </form>
            
        <p>
          Already have an account?
            <Link to="/login" >Login here</Link> 
        </p>

        </div>
        
    </div>
  )


}

export default Register;