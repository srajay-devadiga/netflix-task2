import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { register } = useAuth();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = (e) => {
        e.preventDefault();
        setError('');

        const { name, email, password, confirmPassword } = formData;

        if (!name || !email || !password || !confirmPassword) {
            setError('All fields are required.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (password.length < 4) {
            setError('Password must be at least 4 characters.');
            return;
        }

        // Use AuthContext to register
        register({ name, email, password });

        console.log("Registered user:", { name, email });
        navigate('/');
    };

    return (
        <div className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed"
            style={{ backgroundImage: `url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')` }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 md:bg-black/60 z-0"></div>

            {/* Header (Logo) */}
            <header className="relative z-10 px-6 py-6 md:px-12 flex justify-between items-center">
                <h1 className="text-netflix-red text-3xl md:text-4xl font-black tracking-widest cursor-pointer" onClick={() => navigate('/')}>
                    NETFLIX
                </h1>
                <button
                    onClick={() => navigate('/login')}
                    className="text-white hover:underline font-medium text-sm md:text-base"
                >
                    Sign In
                </button>
            </header>

            {/* Register Form Container */}
            <div className="relative z-10 flex justify-center items-center min-h-[80vh] py-10">
                <div className="bg-black/75 p-8 md:p-16 rounded-md w-full max-w-md text-white">
                    <h2 className="text-3xl font-bold mb-8">Sign Up</h2>
                    {error && <div className="bg-orange-500 p-3 rounded text-sm mb-4">{error}</div>}

                    <form onSubmit={handleRegister} className="flex flex-col gap-6">
                        <div className="relative">
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                className="w-full bg-[#333] rounded px-5 py-4 text-white focus:outline-none focus:bg-[#454545] placeholder-gray-400"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email address"
                                className="w-full bg-[#333] rounded px-5 py-4 text-white focus:outline-none focus:bg-[#454545] placeholder-gray-400"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                className="w-full bg-[#333] rounded px-5 py-4 text-white focus:outline-none focus:bg-[#454545] placeholder-gray-400"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                className="w-full bg-[#333] rounded px-5 py-4 text-white focus:outline-none focus:bg-[#454545] placeholder-gray-400"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-netflix-red text-white font-bold py-3 rounded mt-4 hover:bg-red-700 transition duration-200"
                        >
                            Register
                        </button>
                    </form>

                    <div className="mt-10 text-[#737373]">
                        <p>
                            Already have an account? <span className="text-white hover:underline cursor-pointer" onClick={() => navigate('/login')}>Sign in now.</span>
                        </p>
                        <p className="text-xs mt-4">
                            This page is protected by Google reCAPTCHA to ensure you're not a bot. <a href="#" className="text-blue-500 hover:underline">Learn more.</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
