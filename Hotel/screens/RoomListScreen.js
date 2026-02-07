import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    ActivityIndicator,
} from 'react-native';
import { getAvailableRooms } from '../database/database';

const RoomListScreen = ({ route, navigation }) => {
    const { startDate, endDate, startDateDisplay, endDateDisplay } = route.params;

    const [rooms, setRooms] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAvailableRooms();
    }, []);

    const loadAvailableRooms = () => {
        setLoading(true);

        const availableRooms = getAvailableRooms(startDate, endDate);

        setRooms(availableRooms);
        setLoading(false);
    };


    const renderRoomCard = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('RoomDetails', {
                room: item,
                startDate,
                endDate,
                startDateDisplay,
                endDateDisplay,
            })}
        >
            <Image source={{ uri: item.image }} style={styles.roomImage} />

            <View style={styles.cardContent}>
                <Text style={styles.roomType}>{item.type}</Text>

                <Text style={styles.roomDescription} numberOfLines={2}>
                    {item.description}
                </Text>

                <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>À partir de</Text>
                    <Text style={styles.price}>{item.price}€ / nuit</Text>
                </View>

                <View style={styles.buttonContainer}>
                    <Text style={styles.viewDetailsButton}>Voir les détails →</Text>
                </View>
            </View>
        </TouchableOpacity>
    );


    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4A90E2" />
                <Text style={styles.loadingText}>Recherche des chambres disponibles...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>
                    {startDateDisplay} → {endDateDisplay}
                </Text>
                <Text style={styles.headerSubtext}>
                    {rooms.length} chambre(s) disponible(s)
                </Text>
            </View>

            {rooms.length > 0 ? (
                <FlatList
                    data={rooms}
                    renderItem={renderRoomCard}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyIcon}>😔</Text>
                    <Text style={styles.emptyTitle}>Aucune chambre disponible</Text>
                    <Text style={styles.emptyText}>
                        Désolé, toutes nos chambres sont réservées pour ces dates.
                        Veuillez essayer d'autres dates.
                    </Text>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backButtonText}>Choisir d'autres dates</Text>
                    </TouchableOpacity>
                </View>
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
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    header: {
        backgroundColor: '#fff',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    headerText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    headerSubtext: {
        fontSize: 14,
        color: '#4A90E2',
        marginTop: 5,
    },
    listContent: {
        padding: 15,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 15,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    roomImage: {
        width: '100%',
        height: 200,
    },
    cardContent: {
        padding: 15,
    },
    roomType: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    roomDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
    },
    priceContainer: {
        marginBottom: 15,
    },
    priceLabel: {
        fontSize: 12,
        color: '#999',
    },
    price: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4A90E2',
    },
    buttonContainer: {
        alignItems: 'flex-end',
    },
    viewDetailsButton: {
        fontSize: 16,
        color: '#4A90E2',
        fontWeight: '600',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyIcon: {
        fontSize: 60,
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    backButton: {
        backgroundColor: '#4A90E2',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 30,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default RoomListScreen;
