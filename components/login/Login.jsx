import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Basic validation
        if (!formData.email || !formData.password) {
            setError('Please fill in all fields');
            return;
        }

        // Mock authentication - replace with real API call
        if (formData.email === 'test@example.com' && formData.password === 'password123') {
            // Save auth state (in real app, use context/Redux/store token)
            localStorage.setItem('isAuthenticated', 'true');
            
            // Redirect to dashboard
            navigate('/dashboard');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="login-container">
            <div className="header">
                <div className="header-section">
                    <h2 className="login-title">Login</h2>
                </div>

                <form className="form" onSubmit={handleSubmit}>
                    <div className="form-filling">
                        {error && <div className="error-message">{error}</div>}
                        
                        <div className="input-section">
                            <div className="inputs">
                                <label htmlFor="email">Email:</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your Email Here"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-section">
                            <div className="inputs">
                                <label htmlFor="password">Password:</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Enter your Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                    </div>
                    <div className="button-container">
                        <button type="submit" className="login-button">Login</button>
                        <p className="IDHA">I Don't have An Account</p>
                        <button 
                            type="button" 
                            className="register-button"
                            onClick={() => navigate('/signup')}
                        >
                            Create Account
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;