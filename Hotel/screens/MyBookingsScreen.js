import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { getUserBookings } from '../database/database';
import { useFocusEffect } from '@react-navigation/native';

const MyBookingsScreen = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        React.useCallback(() => {
            loadBookings();
        }, [])
    );

    const loadBookings = () => {
        setLoading(true);
        if (user) {
            const userBookings = getUserBookings(user.id);
            setBookings(userBookings);
        }
        setLoading(false);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const calculateNights = (startDate, endDate) => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const getBookingStatus = (startDate, endDate) => {
        const now = new Date();
        const start = new Date(startDate);
        const end = new Date(endDate);

        if (now < start) {
            return { label: 'À venir', color: '#4A90E2' };
        } else if (now >= start && now <= end) {
            return { label: 'En cours', color: '#4CAF50' };
        } else {
            return { label: 'Terminé', color: '#999' };
        }
    };

    const renderBookingCard = ({ item }) => {
        const nights = calculateNights(item.start_date, item.end_date);
        const totalPrice = item.price * nights;
        const status = getBookingStatus(item.start_date, item.end_date);

        return (
            <View style={styles.bookingCard}>
                <Image source={{ uri: item.image }} style={styles.roomImage} />

                <View style={styles.bookingInfo}>
                    <View style={styles.header}>
                        <Text style={styles.roomType}>{item.type}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
                            <Text style={styles.statusText}>{status.label}</Text>
                        </View>
                    </View>

                    <View style={styles.dateRow}>
                        <Text style={styles.dateLabel}>Arrivée :</Text>
                        <Text style={styles.dateValue}>{formatDate(item.start_date)}</Text>
                    </View>

                    <View style={styles.dateRow}>
                        <Text style={styles.dateLabel}>Départ :</Text>
                        <Text style={styles.dateValue}>{formatDate(item.end_date)}</Text>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.nightsText}>{nights} nuit(s)</Text>
                        <Text style={styles.priceText}>{totalPrice}€</Text>
                    </View>
                </View>
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4A90E2" />
            </View>
        );
    }

    if (bookings.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>📅</Text>
                <Text style={styles.emptyTitle}>Aucune réservation</Text>
                <Text style={styles.emptyText}>
                    Vous n'avez pas encore de réservation.
                    Commencez par réserver une chambre !
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={bookings}
                renderItem={renderBookingCard}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
            />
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
    listContent: {
        padding: 15,
    },
    bookingCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    roomImage: {
        width: '100%',
        height: 150,
    },
    bookingInfo: {
        padding: 15,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    roomType: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    statusText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    dateRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    dateLabel: {
        fontSize: 14,
        color: '#666',
    },
    dateValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    nightsText: {
        fontSize: 14,
        color: '#666',
    },
    priceText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#4A90E2',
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
    },
});

export default MyBookingsScreen;
