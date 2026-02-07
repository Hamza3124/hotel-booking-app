import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Platform,
    Alert,
    Image,
    ScrollView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const HomeScreen = ({ navigation }) => {
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date(Date.now() + 86400000));
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);

    const onStartDateChange = (event, selectedDate) => {
        setShowStartPicker(Platform.OS === 'ios');
        if (selectedDate) {
            setStartDate(selectedDate);

            if (selectedDate >= endDate) {
                const newEndDate = new Date(selectedDate);
                newEndDate.setDate(newEndDate.getDate() + 1);
                setEndDate(newEndDate);
            }
        }
    };

    const onEndDateChange = (event, selectedDate) => {
        setShowEndPicker(Platform.OS === 'ios');
        if (selectedDate) {
            setEndDate(selectedDate);
        }
    };

    const handleSearchRooms = () => {
        if (startDate >= endDate) {
            Alert.alert('Erreur', 'La date de départ doit être après la date d\'arrivée');
            return;
        }

        const formatDate = (date) => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        };

        navigation.navigate('RoomList', {
            startDate: formatDate(startDate),
            endDate: formatDate(endDate),
            startDateDisplay: startDate.toLocaleDateString('fr-FR'),
            endDateDisplay: endDate.toLocaleDateString('fr-FR'),
        });
    };

    const formatDisplayDate = (date) => {
        return date.toLocaleDateString('fr-FR', {
            weekday: 'short',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const calculateNights = () => {
        const diffTime = Math.abs(endDate - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <ScrollView style={styles.container}>
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800' }}
                style={styles.headerImage}
            />

            {/* Contenu principal */}
            <View style={styles.content}>
                <Text style={styles.title}>Réservez votre séjour</Text>
                <Text style={styles.subtitle}>
                    Choisissez vos dates et découvrez nos chambres disponibles
                </Text>

                {/* Sélection de la date d'arrivée */}
                <View style={styles.dateSection}>
                    <Text style={styles.label}>Date d'arrivée</Text>
                    <TouchableOpacity
                        style={styles.dateButton}
                        onPress={() => setShowStartPicker(true)}
                    >
                        <Text style={styles.dateText}>{formatDisplayDate(startDate)}</Text>
                    </TouchableOpacity>

                    {showStartPicker && (
                        <DateTimePicker
                            value={startDate}
                            mode="date"
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={onStartDateChange}
                            minimumDate={new Date()}
                        />
                    )}
                </View>

                {/* Sélection de la date de départ */}
                <View style={styles.dateSection}>
                    <Text style={styles.label}>Date de départ</Text>
                    <TouchableOpacity
                        style={styles.dateButton}
                        onPress={() => setShowEndPicker(true)}
                    >
                        <Text style={styles.dateText}>{formatDisplayDate(endDate)}</Text>
                    </TouchableOpacity>

                    {showEndPicker && (
                        <DateTimePicker
                            value={endDate}
                            mode="date"
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={onEndDateChange}
                            minimumDate={new Date(startDate.getTime() + 86400000)}
                        />
                    )}
                </View>

                {/* Résumé du séjour */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryText}>
                        Durée du séjour : <Text style={styles.summaryBold}>{calculateNights()} nuit(s)</Text>
                    </Text>
                </View>

                {/* Bouton de recherche */}
                <TouchableOpacity style={styles.searchButton} onPress={handleSearchRooms}>
                    <Text style={styles.searchButtonText}>Rechercher des chambres</Text>
                </TouchableOpacity>

                {/* Informations supplémentaires */}
                <View style={styles.infoSection}>
                    <Text style={styles.infoTitle}>Pourquoi nous choisir ?</Text>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoIcon}>✓</Text>
                        <Text style={styles.infoText}>Annulation gratuite jusqu'à 24h avant</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoIcon}>✓</Text>
                        <Text style={styles.infoText}>Meilleur prix garanti</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoIcon}>✓</Text>
                        <Text style={styles.infoText}>Service client 24/7</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    headerImage: {
        width: '100%',
        height: 200,
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
    },
    dateSection: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 10,
    },
    dateButton: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    dateText: {
        fontSize: 16,
        color: '#333',
    },
    summaryCard: {
        backgroundColor: '#E3F2FD',
        borderRadius: 10,
        padding: 15,
        marginBottom: 20,
    },
    summaryText: {
        fontSize: 16,
        color: '#333',
    },
    summaryBold: {
        fontWeight: 'bold',
        color: '#4A90E2',
    },
    searchButton: {
        backgroundColor: '#4A90E2',
        borderRadius: 10,
        padding: 18,
        alignItems: 'center',
        marginBottom: 30,
    },
    searchButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    infoSection: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    infoIcon: {
        fontSize: 18,
        color: '#4CAF50',
        marginRight: 10,
    },
    infoText: {
        fontSize: 15,
        color: '#666',
    },
});

export default HomeScreen;
