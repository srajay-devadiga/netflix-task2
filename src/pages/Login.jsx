import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }

        const result = login(email, password);

        if (!result.success) {
            // Check for specific error messages to handle navigation if needed
            if (result.message.includes("No account found")) {
                alert(result.message);
                navigate('/register');
                return;
            }

            console.error("Authentication failed:", result.message);
            setError(result.message);
            return;
        }

        // Success
        console.log("Logged in with:", email);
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
            </header>

            {/* Login Form Container */}
            <div className="relative z-10 flex justify-center items-center min-h-[80vh]">
                <div className="bg-black/75 p-8 md:p-16 rounded-md w-full max-w-md text-white">
                    <h2 className="text-3xl font-bold mb-8">Sign In</h2>
                    {error && <div className="bg-orange-500 p-3 rounded text-sm mb-4">{error}</div>}

                    <form onSubmit={handleLogin} className="flex flex-col gap-6">
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email or phone number"
                                className="w-full bg-[#333] rounded px-5 py-4 text-white focus:outline-none focus:bg-[#454545] placeholder-gray-400"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) setError('');
                                }}
                            />
                        </div>
                        <div className="relative">
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full bg-[#333] rounded px-5 py-4 text-white focus:outline-none focus:bg-[#454545] placeholder-gray-400"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (error) setError('');
                                }}
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-netflix-red text-white font-bold py-3 rounded mt-4 hover:bg-red-700 transition duration-200"
                        >
                            Sign In
                        </button>

                        <div className="flex justify-between text-[#b3b3b3] text-sm mt-2">
                            <div className="flex items-center gap-1">
                                <input type="checkbox" id="remember" className="accent-gray-500" />
                                <label htmlFor="remember">Remember me</label>
                            </div>
                            <span className="hover:underline cursor-pointer">Need help?</span>
                        </div>
                    </form>

                    <div className="mt-10 text-[#737373]">
                        <p>
                            New to Netflix? <span className="text-white hover:underline cursor-pointer" onClick={() => navigate('/register')}>Sign up now.</span>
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

export default Login;
