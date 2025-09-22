    import React, { useState, useEffect } from 'react';
    import { useDispatch, useSelector } from 'react-redux';
    import { login, clearError } from './loginSlice';
    import { useNavigate } from 'react-router-dom';

    function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, error } = useSelector(state => state.login);

    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        if (error) dispatch(clearError());
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(login(formData));
    };

    useEffect(() => {
        if (isAuthenticated) {
        navigate('/home');  
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="col-md-6 col-lg-4">
            <div className="card shadow-lg p-4 rounded-4 border-0">
            <div className="text-center mb-4">
                <h3 className="fw-bold">Welcome Back!</h3>
                <p className="text-muted small">Please login to your account</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <input
                    type="text"
                    className="form-control rounded-3"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                />
                </div>

                <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                    type="password"
                    className="form-control rounded-3"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                />
                </div>

                {error && <div className="alert alert-danger py-2">{error}</div>}

                <button type="submit" className="btn btn-primary w-100 rounded-3 py-2 fw-bold">
                Login
                </button>
            </form>
            
            <div className="text-center mt-3">
                <small className="text-muted">Don't have an account? <a href="#">Register</a></small>
            </div>
            </div>
        </div>
        </div>
    );
    }

    export default Login;
