import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
} from 'react-native';

const RoomDetailsScreen = ({ route, navigation }) => {
    const { room, startDate, endDate, startDateDisplay, endDateDisplay } = route.params;

    const calculateNights = () => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const nights = calculateNights();
    const totalPrice = room.price * nights;

    const handleBooking = () => {
        navigation.navigate('BookingSummary', {
            room,
            startDate,
            endDate,
            startDateDisplay,
            endDateDisplay,
            nights,
            totalPrice,
        });
    };

    return (
        <View style={styles.container}>
            <ScrollView>
                <Image source={{ uri: room.image }} style={styles.roomImage} />

                <View style={styles.content}>
                    <Text style={styles.roomType}>{room.type}</Text>

                    <View style={styles.priceContainer}>
                        <Text style={styles.pricePerNight}>{room.price}€</Text>
                        <Text style={styles.priceLabel}> / nuit</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.description}>{room.description}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Équipements</Text>
                        <View style={styles.amenitiesList}>
                            <View style={styles.amenityItem}>
                                <Text style={styles.amenityIcon}>🛏️</Text>
                                <Text style={styles.amenityText}>Lit confortable</Text>
                            </View>
                            <View style={styles.amenityItem}>
                                <Text style={styles.amenityIcon}>📺</Text>
                                <Text style={styles.amenityText}>TV écran plat</Text>
                            </View>
                            <View style={styles.amenityItem}>
                                <Text style={styles.amenityIcon}>❄️</Text>
                                <Text style={styles.amenityText}>Climatisation</Text>
                            </View>
                            <View style={styles.amenityItem}>
                                <Text style={styles.amenityIcon}>🚿</Text>
                                <Text style={styles.amenityText}>Salle de bain privée</Text>
                            </View>
                            <View style={styles.amenityItem}>
                                <Text style={styles.amenityIcon}>📶</Text>
                                <Text style={styles.amenityText}>WiFi gratuit</Text>
                            </View>
                            <View style={styles.amenityItem}>
                                <Text style={styles.amenityIcon}>☕</Text>
                                <Text style={styles.amenityText}>Mini-bar</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    {/* Résumé de la réservation */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Votre séjour</Text>
                        <View style={styles.stayInfo}>
                            <View style={styles.stayRow}>
                                <Text style={styles.stayLabel}>Arrivée :</Text>
                                <Text style={styles.stayValue}>{startDateDisplay}</Text>
                            </View>
                            <View style={styles.stayRow}>
                                <Text style={styles.stayLabel}>Départ :</Text>
                                <Text style={styles.stayValue}>{endDateDisplay}</Text>
                            </View>
                            <View style={styles.stayRow}>
                                <Text style={styles.stayLabel}>Durée :</Text>
                                <Text style={styles.stayValue}>{nights} nuit(s)</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Footer avec prix total et bouton de réservation */}
            <View style={styles.footer}>
                <View style={styles.totalContainer}>
                    <Text style={styles.totalLabel}>Prix total</Text>
                    <Text style={styles.totalPrice}>{totalPrice}€</Text>
                </View>
                <TouchableOpacity style={styles.bookButton} onPress={handleBooking}>
                    <Text style={styles.bookButtonText}>Réserver maintenant</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    roomImage: {
        width: '100%',
        height: 300,
    },
    content: {
        padding: 20,
        paddingBottom: 100,
    },
    roomType: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 20,
    },
    pricePerNight: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#4A90E2',
    },
    priceLabel: {
        fontSize: 16,
        color: '#666',
    },
    divider: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 20,
    },
    section: {
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    description: {
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
    },
    amenitiesList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    amenityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '50%',
        marginBottom: 12,
    },
    amenityIcon: {
        fontSize: 20,
        marginRight: 8,
    },
    amenityText: {
        fontSize: 15,
        color: '#666',
    },
    stayInfo: {
        backgroundColor: '#f9f9f9',
        borderRadius: 10,
        padding: 15,
    },
    stayRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    stayLabel: {
        fontSize: 16,
        color: '#666',
    },
    stayValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    totalLabel: {
        fontSize: 16,
        color: '#666',
    },
    totalPrice: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#4A90E2',
    },
    bookButton: {
        backgroundColor: '#4A90E2',
        borderRadius: 10,
        padding: 18,
        alignItems: 'center',
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default RoomDetailsScreen;
