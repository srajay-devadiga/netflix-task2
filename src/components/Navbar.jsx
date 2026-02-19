import React, { useState, useEffect } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onSearch }) => {
    const { user, logout } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        if (onSearch) onSearch(e.target.value);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-netflix-deepBlack/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
            <div className="px-6 md:px-12 py-5 flex items-center justify-between">

                {/* Left: Logo */}
                <h1 className="text-netflix-red text-2xl font-black tracking-widest cursor-pointer" onClick={() => navigate('/')}>NETFLIX</h1>

                {/* Right: Actions */}
                <div className="flex items-center gap-4 md:gap-6">
                    {user ? (
                        <>
                            <div className="relative group">
                                <Search className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors cursor-pointer" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="absolute right-0 top-1/2 -translate-y-1/2 w-0 group-hover:w-48 focus:w-48 bg-netflix-black/90 border border-white/10 rounded-full px-4 py-1.5 text-xs text-white focus:outline-none focus:border-white/30 transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 pointer-events-none group-hover:pointer-events-auto focus:pointer-events-auto pl-10"
                                    style={{ right: '-10px' }}
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                />
                            </div>

                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                                alt="Profile"
                                className="w-8 h-8 rounded-full border border-white/10 hover:border-white/50 transition-colors cursor-pointer hidden md:block"
                            />

                            <button
                                onClick={handleLogout}
                                className="bg-netflix-red text-white hover:bg-[#c11119] transition-colors duration-200 px-4 py-2 rounded text-sm font-medium"
                            >
                                Logout
                            </button>

                            <Menu className="md:hidden w-6 h-6 text-white cursor-pointer" onClick={() => setIsMobileMenuOpen(true)} />
                        </>
                    ) : (
                        <button
                            onClick={() => navigate('/login')}
                            className="bg-netflix-red text-white hover:bg-[#c11119] transition-colors duration-200 px-4 py-2 rounded text-sm font-medium"
                        >
                            Sign In
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-netflix-deepBlack z-50 flex flex-col p-8 md:hidden animate-fadeIn">
                    <div className="flex justify-between items-center mb-12">
                        <h1 className="text-netflix-red text-2xl font-black tracking-widest">NETFLIX</h1>
                        <X className="w-8 h-8 text-gray-400 cursor-pointer hover:text-white" onClick={() => setIsMobileMenuOpen(false)} />
                    </div>

                    {user ? (
                        <div className="flex flex-col gap-8 items-center justify-center flex-1">
                            <div className="text-center space-y-2">
                                <p className="text-xs tracking-[0.2em] text-netflix-red uppercase">Current Project</p>
                                <h2 className="text-2xl font-bold text-white">UI/UX Redesign</h2>
                            </div>
                            <div className="w-12 h-0.5 bg-gray-800"></div>
                            <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-white text-lg font-medium">Logout</button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-8 items-center justify-center flex-1">
                            <button onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }} className="text-white text-lg font-medium">Sign In</button>
                            <button onClick={() => { navigate('/register'); setIsMobileMenuOpen(false); }} className="text-white text-lg font-medium">Sign Up</button>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
