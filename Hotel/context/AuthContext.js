import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createUser, getUserByCredentials, getUserById } from '../database/database';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUserSession();
    }, []);

    const checkUserSession = async () => {
        try {
            const userIdString = await AsyncStorage.getItem('userId');

            if (userIdString) {
                const userId = parseInt(userIdString);
                const userData = getUserById(userId);

                if (userData) {
                    setUser(userData);
                    setIsAuthenticated(true);
                } else {
                    await AsyncStorage.removeItem('userId');
                }
            }
        } catch (error) {
            console.error('Erreur lors de la vérification de la session:', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const userData = getUserByCredentials(email, password);

            if (userData) {
                await AsyncStorage.setItem('userId', userData.id.toString());

                setUser(userData);
                setIsAuthenticated(true);

                return { success: true };
            } else {
                return {
                    success: false,
                    error: 'Email ou mot de passe incorrect'
                };
            }
        } catch (error) {
            console.error('Erreur lors de la connexion:', error);
            return {
                success: false,
                error: 'Une erreur est survenue lors de la connexion'
            };
        }
    };

    const register = async (name, email, password) => {
        try {
            const result = createUser(name, email, password);

            if (result.success) {
                const userData = getUserById(result.userId);

                if (userData) {
                    await AsyncStorage.setItem('userId', userData.id.toString());

                    setUser(userData);
                    setIsAuthenticated(true);

                    return { success: true };
                }
            }

            return {
                success: false,
                error: result.error || 'Erreur lors de l\'inscription'
            };
        } catch (error) {
            console.error('Erreur lors de l\'inscription:', error);

            if (error.message && error.message.includes('UNIQUE')) {
                return {
                    success: false,
                    error: 'Cet email est déjà utilisé'
                };
            }

            return {
                success: false,
                error: 'Une erreur est survenue lors de l\'inscription'
            };
        }
    };

    const logout = async () => {
        try {
            await AsyncStorage.removeItem('userId');

            setUser(null);
            setIsAuthenticated(false);

            return { success: true };
        } catch (error) {
            console.error('Erreur lors de la déconnexion:', error);
            return {
                success: false,
                error: 'Une erreur est survenue lors de la déconnexion'
            };
        }
    };

    const value = {
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
    }

    return context;
};

export default AuthContext;
