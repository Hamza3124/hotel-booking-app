import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { createBooking } from '../database/database';

const BookingSummaryScreen = ({ route, navigation }) => {
    const { room, startDate, endDate, startDateDisplay, endDateDisplay, nights, totalPrice } = route.params;
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleConfirmBooking = async () => {
        setLoading(true);

        const result = await createBooking(user.id, room.id, startDate, endDate);

        setLoading(false);

        if (result.success) {
            Alert.alert(
                'Réservation confirmée !',
                'Votre réservation a été enregistrée avec succès.',
                [
                    {
                        text: 'Voir mes réservations',
                        onPress: () => navigation.navigate('Mes Réservations'),
                    },
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Home'),
                    },
                ]
            );
        } else {
            Alert.alert('Erreur', 'Une erreur est survenue lors de la réservation. Veuillez réessayer.');
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView style={styles.content}>
                <Text style={styles.title}>Récapitulatif de votre réservation</Text>

                {/* Carte de la chambre */}
                <View style={styles.roomCard}>
                    <Image source={{ uri: room.image }} style={styles.roomImage} />
                    <View style={styles.roomInfo}>
                        <Text style={styles.roomType}>{room.type}</Text>
                        <Text style={styles.roomPrice}>{room.price}€ / nuit</Text>
                    </View>
                </View>

                {/* Détails du séjour */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Détails du séjour</Text>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Arrivée</Text>
                        <Text style={styles.detailValue}>{startDateDisplay}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Départ</Text>
                        <Text style={styles.detailValue}>{endDateDisplay}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Nombre de nuits</Text>
                        <Text style={styles.detailValue}>{nights}</Text>
                    </View>
                </View>

                {/* Informations du client */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Informations du client</Text>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Nom</Text>
                        <Text style={styles.detailValue}>{user.name}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Email</Text>
                        <Text style={styles.detailValue}>{user.email}</Text>
                    </View>
                </View>

                {/* Résumé des prix */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Résumé des prix</Text>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>{room.price}€ × {nights} nuit(s)</Text>
                        <Text style={styles.detailValue}>{totalPrice}€</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.detailRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{totalPrice}€</Text>
                    </View>
                </View>

                {/* Politique d'annulation */}
                <View style={styles.policySection}>
                    <Text style={styles.policyTitle}>Politique d'annulation</Text>
                    <Text style={styles.policyText}>
                        Annulation gratuite jusqu'à 24 heures avant la date d'arrivée.
                        Après ce délai, des frais d'annulation peuvent s'appliquer.
                    </Text>
                </View>
            </ScrollView>

            {/* Bouton de confirmation */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.confirmButton, loading && styles.buttonDisabled]}
                    onPress={handleConfirmBooking}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.confirmButtonText}>Confirmer la réservation</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },
    roomCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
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
    roomInfo: {
        padding: 15,
    },
    roomType: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    roomPrice: {
        fontSize: 16,
        color: '#4A90E2',
    },
    section: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    detailLabel: {
        fontSize: 15,
        color: '#666',
    },
    detailValue: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
    },
    divider: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 10,
    },
    totalLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    totalValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4A90E2',
    },
    policySection: {
        backgroundColor: '#FFF3E0',
        borderRadius: 12,
        padding: 15,
        marginBottom: 100,
    },
    policyTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#F57C00',
        marginBottom: 10,
    },
    policyText: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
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
    },
    confirmButton: {
        backgroundColor: '#4CAF50',
        borderRadius: 10,
        padding: 18,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#ccc',
    },
    confirmButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default BookingSummaryScreen;
