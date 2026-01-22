import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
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

        // Validation
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Please fill in all fields');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Mock signup API call - replace with real API
        console.log('Signup data:', formData);
        
        // Save user data (in real app, send to backend)
        localStorage.setItem('user', JSON.stringify({
            username: formData.username,
            email: formData.email
        }));
        
        // Redirect to login or dashboard
        navigate('/login');
        
        // OR if you want to auto-login:
        // localStorage.setItem('isAuthenticated', 'true');
        // navigate('/dashboard');
    };

    return (
        <div className="signup-container">
            <div className="header">
                <div className="header-section">
                    <h2 className="signup-title">Create Account</h2>
                    <p className="signup-subtitle">Join our community today</p>
                </div>

                <form className="form" onSubmit={handleSubmit}>
                    <div className="form-filling">
                        {error && <div className="error-message">{error}</div>}
                        
                        <div className="input-section">
                            <div className="inputs">
                                <label htmlFor="username">Username:</label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    placeholder="Enter your username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-section">
                            <div className="inputs">
                                <label htmlFor="email">Email:</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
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
                                    placeholder="Create a strong password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-section">
                            <div className="inputs">
                                <label htmlFor="confirmPassword">Confirm Password:</label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    placeholder="Re-enter your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                    </div>
                    <div className="button-container">
                        <button type="submit" className="signup-button">Sign Up</button>
                        
                        <div className="login-redirect">
                            <p>Already have an account?</p>
                            <Link to="/login" className="login-link">Login here</Link>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Signup;