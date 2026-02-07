import React, { createContext, useState, useContext } from 'react';
import { createOrder } from '../database/database';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useAuth();

    const addToCart = (item) => {
        setCartItems(prevItems => {
            const existingItemIndex = prevItems.findIndex(i => i.id === item.id);

            if (existingItemIndex !== -1) {
                const updatedItems = [...prevItems];
                updatedItems[existingItemIndex].quantity += 1;
                return updatedItems;
            } else {
                return [...prevItems, { ...item, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (itemId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const increaseQuantity = (itemId) => {
        setCartItems(prevItems => {
            return prevItems.map(item => {
                if (item.id === itemId) {
                    return { ...item, quantity: item.quantity + 1 };
                }
                return item;
            });
        });
    };

    const decreaseQuantity = (itemId) => {
        setCartItems(prevItems => {
            return prevItems.map(item => {
                if (item.id === itemId && item.quantity > 1) {
                    return { ...item, quantity: item.quantity - 1 };
                }
                return item;
            }).filter(item => item.quantity > 0);
        });
    };

    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            setCartItems(prevItems => {
                return prevItems.map(item => {
                    if (item.id === itemId) {
                        return { ...item, quantity: newQuantity };
                    }
                    return item;
                });
            });
        }
    };

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => {
            return total + item.quantity;
        }, 0);
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const checkout = async () => {
        try {
            if (!user) {
                return {
                    success: false,
                    error: 'Vous devez être connecté pour passer une commande'
                };
            }

            if (cartItems.length === 0) {
                return {
                    success: false,
                    error: 'Votre panier est vide'
                };
            }

            const totalPrice = getTotalPrice();

            const result = createOrder(user.id, cartItems, totalPrice);

            if (result.success) {
                clearCart();

                return {
                    success: true,
                    orderId: result.orderId,
                    message: 'Commande passée avec succès !'
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Erreur lors de la création de la commande'
                };
            }
        } catch (error) {
            console.error('Erreur lors de la validation de la commande:', error);
            return {
                success: false,
                error: 'Une erreur est survenue lors de la validation de la commande'
            };
        }
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        updateQuantity,
        getTotalPrice,
        getTotalItems,
        clearCart,
        checkout
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useCart doit être utilisé à l\'intérieur d\'un CartProvider');
    }

    return context;
};

export default CartContext;
