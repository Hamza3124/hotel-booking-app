import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getAllMenuItems } from '../database/database';
import { useCart } from '../context/CartContext';

const MenuScreen = ({ navigation }) => {
    const [menuItems, setMenuItems] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('Tous');
    const [loading, setLoading] = useState(true);
    const { addToCart, getTotalItems } = useCart();

    const categories = ['Tous', 'Plats', 'Boissons', 'Desserts'];

    useEffect(() => {
        loadMenuItems();
    }, []);

    const loadMenuItems = () => {
        setLoading(true);
        const items = getAllMenuItems();
        setMenuItems(items);
        setLoading(false);
    };

    const filteredItems = selectedCategory === 'Tous'
        ? menuItems
        : menuItems.filter(item => item.category === selectedCategory);

    const handleAddToCart = (item) => {
        addToCart(item);
    };

    const renderCategoryButton = (category) => (
        <TouchableOpacity
            key={category}
            style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category)}
        >
            <Text
                style={[
                    styles.categoryButtonText,
                    selectedCategory === category && styles.categoryButtonTextActive,
                ]}
            >
                {category}
            </Text>
        </TouchableOpacity>
    );

    const renderMenuItem = ({ item }) => (
        <View style={styles.menuCard}>
            <Image source={{ uri: item.image }} style={styles.menuImage} />

            <View style={styles.menuInfo}>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text style={styles.menuCategory}>{item.category}</Text>

                <View style={styles.bottomRow}>
                    <Text style={styles.menuPrice}>{item.price}€</Text>

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => handleAddToCart(item)}
                    >
                        <Ionicons name="add-circle" size={32} color="#4A90E2" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4A90E2" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Catégories */}
            <View style={styles.categoriesContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {categories.map(renderCategoryButton)}
                </ScrollView>
            </View>

            {/* Liste des articles */}
            <FlatList
                data={filteredItems}
                renderItem={renderMenuItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                numColumns={2}
                columnWrapperStyle={styles.row}
            />

            {/* Bouton flottant du panier */}
            {getTotalItems() > 0 && (
                <TouchableOpacity
                    style={styles.cartButton}
                    onPress={() => navigation.navigate('Cart')}
                >
                    <Ionicons name="cart" size={24} color="#fff" />
                    <Text style={styles.cartButtonText}>
                        Voir le panier ({getTotalItems()})
                    </Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    categoriesContainer: {
        backgroundColor: '#fff',
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    categoryButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        marginHorizontal: 5,
    },
    categoryButtonActive: {
        backgroundColor: '#4A90E2',
    },
    categoryButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    categoryButtonTextActive: {
        color: '#fff',
    },
    listContent: {
        padding: 10,
        paddingBottom: 100,
    },
    row: {
        justifyContent: 'space-between',
    },
    menuCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 15,
        width: '48%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    menuImage: {
        width: '100%',
        height: 120,
    },
    menuInfo: {
        padding: 12,
    },
    menuName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    menuCategory: {
        fontSize: 12,
        color: '#999',
        marginBottom: 10,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    menuPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4A90E2',
    },
    addButton: {
        padding: 5,
    },
    cartButton: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: '#4A90E2',
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 8,
    },
    cartButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
});

export default MenuScreen;
