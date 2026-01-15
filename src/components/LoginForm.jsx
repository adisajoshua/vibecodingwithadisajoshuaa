import React, { useState } from 'react';
import './LoginForm.css';

const LoginForm = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const validate = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError(null);

        if (!validate()) return;

        setIsLoading(true);

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                }),
            });

            // SIMULATION FOR DEMO:
            await new Promise(resolve => setTimeout(resolve, 1500));

            if (formData.email === 'test@example.com' && formData.password === 'password123') {
                console.log('Login successful');
                setShowSuccessModal(true);
            } else {
                throw new Error('Invalid email or password');
            }

        } catch (err) {
            setApiError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleContinue = () => {
        window.location.href = '/dashboard';
    };

    return (
        <div className="login-wrapper">
            {/* Left Panel - Visuals */}
            <div className="login-visual" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop)' }}>
                <div className="visual-overlay-card" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1000&auto=format&fit=crop)' }}>
                    <div className="text-overlay">
                        <h3>WHETHER YOU'RE DREAMING OF SUN-SOAKED BEACHES, BUSTLING CITYSCAPES, OR SERENE MOUNTAIN RETREATS, YOUR ADVENTURE STARTS HERE.</h3>
                    </div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="login-form-container">
                {showSuccessModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h3 className="modal-title">Welcome back!</h3>
                            <p className="modal-message">You have successfully logged in.</p>
                            <button className="modal-button" onClick={handleContinue}>
                                Continue to Dashboard
                            </button>
                        </div>
                    </div>
                )}

                <div className="login-content">
                    <h1 className="login-title">YOUR GATEWAY TO<br />UNFORGETTABLE JOURNEYS</h1>
                    <p className="login-subtitle">
                        Ready to embark on your next adventure? Log in now and let Traveler take you there. Your dream destination is just a click away!
                    </p>

                    <form onSubmit={handleSubmit} noValidate>
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className={`form-input ${errors.email ? 'error' : ''}`}
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Input email"
                                disabled={isLoading}
                            />
                            {errors.email && <span className="validation-error">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                className={`form-input ${errors.password ? 'error' : ''}`}
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                disabled={isLoading}
                            />
                            {errors.password && <span className="validation-error">{errors.password}</span>}
                        </div>

                        <div className="form-header-extras">
                            <span>New to Traveler? <a href="/register" className="create-account-link">Create an Account</a></span>
                        </div>

                        <div className="form-extras">
                            <label className="remember-me">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                />
                                Remember me
                            </label>
                            <a href="/forgot-password" className="forgot-password">Forgot your password?</a>
                        </div>

                        <button type="submit" className="login-button main-button" disabled={isLoading}>
                            {isLoading ? <div className="spinner"></div> : 'Login - Continue Exploring and Planning'}
                        </button>

                        {apiError && <div className="error-message">{apiError}</div>}

                        <div className="divider">
                            <span>Or</span>
                        </div>

                        <div className="social-buttons">
                            <button type="button" className="social-button google">
                                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="20" />
                                Sign in with Google
                            </button>
                            <button type="button" className="social-button apple">
                                <img src="https://www.svgrepo.com/show/511330/apple-173.svg" alt="Apple" width="20" className="apple-icon" />
                                Sign in with Apple
                            </button>
                            <button type="button" className="social-button facebook">
                                <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" width="20" />
                                Sign in with Facebook
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
