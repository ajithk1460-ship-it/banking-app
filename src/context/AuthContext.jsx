import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check localStorage on mount
        const storedUser = localStorage.getItem('banking_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Trim whitespace and make username case-insensitive
                const trimmedUsername = username.trim().toLowerCase();
                const trimmedPassword = password.trim();

                if (trimmedUsername === 'user' && trimmedPassword === 'password') {
                    const userData = { name: 'Rahul Sharma', username: trimmedUsername, email: 'rahul@example.com' };
                    setUser(userData);
                    localStorage.setItem('banking_user', JSON.stringify(userData));
                    resolve(userData);
                } else {
                    reject(new Error('Invalid username or password. Please try again.'));
                }
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('banking_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
