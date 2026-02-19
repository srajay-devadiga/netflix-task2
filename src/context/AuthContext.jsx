import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('netflix_user_session');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        const storedUserJSON = localStorage.getItem('netflix_user');

        if (!storedUserJSON) {
            return { success: false, message: "No account found. Please register first." };
        }

        const storedUser = JSON.parse(storedUserJSON);

        if (storedUser.email !== email) {
            return { success: false, message: "No account found with this email." };
        }

        if (storedUser.password !== password) {
            return { success: false, message: "Incorrect password." };
        }

        // Create session
        const sessionUser = { ...storedUser, password: '' }; // Don't store password in session
        localStorage.setItem('netflix_user_session', JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { success: true };
    };

    const register = (userData) => {
        // Save to "database" (localStorage)
        localStorage.setItem('netflix_user', JSON.stringify(userData));

        // Auto login
        const sessionUser = { ...userData, password: '' };
        localStorage.setItem('netflix_user_session', JSON.stringify(sessionUser));
        setUser(sessionUser);
    };

    const logout = () => {
        localStorage.removeItem('netflix_user_session');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
