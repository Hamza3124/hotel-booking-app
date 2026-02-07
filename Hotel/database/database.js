import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('hotel.db');

export const resetDatabase = () => {
    try {
        console.log('🔄 Réinitialisation de la base de données...');

        db.execSync('DROP TABLE IF EXISTS order_items;');
        db.execSync('DROP TABLE IF EXISTS orders;');
        db.execSync('DROP TABLE IF EXISTS bookings;');
        db.execSync('DROP TABLE IF EXISTS menu_items;');
        db.execSync('DROP TABLE IF EXISTS rooms;');
        db.execSync('DROP TABLE IF EXISTS users;');

        console.log('✅ Tables supprimées avec succès');

        initDatabase();
    } catch (error) {
        console.error('❌ Erreur lors de la réinitialisation:', error);
    }
};

export const initDatabase = () => {
    try {
        db.execSync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
      );
    `);

        db.execSync(`
      CREATE TABLE IF NOT EXISTS rooms (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        price REAL NOT NULL,
        description TEXT,
        image TEXT
      );
    `);

        db.execSync(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        room_id INTEGER NOT NULL,
        start_date TEXT NOT NULL,
        end_date TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (room_id) REFERENCES rooms(id)
      );
    `);

        db.execSync(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        price REAL NOT NULL,
        image TEXT
      );
    `);

        db.execSync(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total_price REAL NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
    `);

        db.execSync(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        menu_item_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
      );
    `);

        console.log('✅ Base de données initialisée avec succès');

        seedData();
    } catch (error) {
        console.error('❌ Erreur lors de l\'initialisation de la base de données:', error);
    }
};

const seedData = () => {
    try {
        const roomsCount = db.getFirstSync('SELECT COUNT(*) as count FROM rooms');

        if (roomsCount.count === 0) {
            const rooms = [
                {
                    type: 'Chambre Simple',
                    price: 80,
                    description: 'Chambre confortable avec lit simple, parfaite pour les voyageurs solo.',
                    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800'
                },
                {
                    type: 'Chambre Double',
                    price: 120,
                    description: 'Chambre spacieuse avec lit double et vue sur la ville.',
                    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
                },
                {
                    type: 'Suite Deluxe',
                    price: 200,
                    description: 'Suite luxueuse avec salon séparé et balcon privé.',
                    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800'
                },
                {
                    type: 'Chambre Familiale',
                    price: 150,
                    description: 'Grande chambre avec deux lits doubles, idéale pour les familles.',
                    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800'
                },
                {
                    type: 'Suite Présidentielle',
                    price: 350,
                    description: 'Notre suite la plus luxueuse avec jacuzzi et vue panoramique.',
                    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'
                }
            ];

            rooms.forEach(room => {
                db.runSync(
                    'INSERT INTO rooms (type, price, description, image) VALUES (?, ?, ?, ?)',
                    [room.type, room.price, room.description, room.image]
                );
            });

            console.log('✅ Chambres insérées avec succès');
        }

        const menuCount = db.getFirstSync('SELECT COUNT(*) as count FROM menu_items');

        if (menuCount.count === 0) {
            const menuItems = [
                {
                    name: 'Steak Grillé',
                    category: 'Plats',
                    price: 25,
                    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400'
                },
                {
                    name: 'Saumon Atlantique',
                    category: 'Plats',
                    price: 28,
                    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400'
                },
                {
                    name: 'Pasta Carbonara',
                    category: 'Plats',
                    price: 18,
                    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400'
                },
                {
                    name: 'Pizza Margherita',
                    category: 'Plats',
                    price: 15,
                    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'
                },
                {
                    name: 'Jus d\'Orange Frais',
                    category: 'Boissons',
                    price: 5,
                    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400'
                },
                {
                    name: 'Café Espresso',
                    category: 'Boissons',
                    price: 4,
                    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400'
                },
                {
                    name: 'Thé Glacé',
                    category: 'Boissons',
                    price: 4,
                    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400'
                },
                {
                    name: 'Tiramisu',
                    category: 'Desserts',
                    price: 8,
                    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400'
                },
                {
                    name: 'Crème Brûlée',
                    category: 'Desserts',
                    price: 9,
                    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400'
                },
                {
                    name: 'Tarte aux Fruits',
                    category: 'Desserts',
                    price: 7,
                    image: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=400'
                }
            ];

            menuItems.forEach(item => {
                db.runSync(
                    'INSERT INTO menu_items (name, category, price, image) VALUES (?, ?, ?, ?)',
                    [item.name, item.category, item.price, item.image]
                );
            });

            console.log('✅ Articles du menu insérés avec succès');
        }
    } catch (error) {
        console.error('❌ Erreur lors de l\'insertion des données de test:', error);
    }
};

export const createUser = (name, email, password) => {
    try {
        const result = db.runSync(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, password]
        );
        return { success: true, userId: result.lastInsertRowId };
    } catch (error) {
        console.error('Erreur lors de la création de l\'utilisateur:', error);
        return { success: false, error: error.message };
    }
};

export const getUserByCredentials = (email, password) => {
    try {
        const user = db.getFirstSync(
            'SELECT * FROM users WHERE email = ? AND password = ?',
            [email, password]
        );
        return user || null;
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        return null;
    }
};

export const getUserById = (userId) => {
    try {
        const user = db.getFirstSync('SELECT * FROM users WHERE id = ?', [userId]);
        return user || null;
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        return null;
    }
};
export const getAllRooms = () => {
    try {
        const rooms = db.getAllSync('SELECT * FROM rooms');
        return rooms;
    } catch (error) {
        console.error('Erreur lors de la récupération des chambres:', error);
        return [];
    }
};

export const getAvailableRooms = (startDate, endDate) => {
    try {
        const query = `
      SELECT * FROM rooms
      WHERE id NOT IN (
        SELECT room_id FROM bookings
        WHERE (start_date < ? AND end_date > ?)
           OR (start_date >= ? AND start_date < ?)
           OR (end_date > ? AND end_date <= ?)
      )
    `;

        const rooms = db.getAllSync(query, [endDate, startDate, startDate, endDate, startDate, endDate]);
        return rooms;
    } catch (error) {
        console.error('Erreur lors de la récupération des chambres disponibles:', error);
        return [];
    }
};

export const getRoomById = (roomId) => {
    try {
        const room = db.getFirstSync('SELECT * FROM rooms WHERE id = ?', [roomId]);
        return room || null;
    } catch (error) {
        console.error('Erreur lors de la récupération de la chambre:', error);
        return null;
    }
};
export const createBooking = (userId, roomId, startDate, endDate) => {
    try {
        const result = db.runSync(
            'INSERT INTO bookings (user_id, room_id, start_date, end_date) VALUES (?, ?, ?, ?)',
            [userId, roomId, startDate, endDate]
        );
        return { success: true, bookingId: result.lastInsertRowId };
    } catch (error) {
        console.error('Erreur lors de la création de la réservation:', error);
        return { success: false, error: error.message };
    }
};

export const getUserBookings = (userId) => {
    try {
        const query = `
      SELECT 
        bookings.id,
        bookings.start_date,
        bookings.end_date,
        rooms.type,
        rooms.price,
        rooms.image
      FROM bookings
      INNER JOIN rooms ON bookings.room_id = rooms.id
      WHERE bookings.user_id = ?
      ORDER BY bookings.start_date DESC
    `;

        const bookings = db.getAllSync(query, [userId]);
        return bookings;
    } catch (error) {
        console.error('Erreur lors de la récupération des réservations:', error);
        return [];
    }
};
export const getAllMenuItems = () => {
    try {
        const items = db.getAllSync('SELECT * FROM menu_items');
        return items;
    } catch (error) {
        console.error('Erreur lors de la récupération des articles du menu:', error);
        return [];
    }
};

export const getMenuItemsByCategory = (category) => {
    try {
        const items = db.getAllSync(
            'SELECT * FROM menu_items WHERE category = ?',
            [category]
        );
        return items;
    } catch (error) {
        console.error('Erreur lors de la récupération des articles par catégorie:', error);
        return [];
    }
};
export const createOrder = (userId, cartItems, totalPrice) => {
    try {
        const orderResult = db.runSync(
            'INSERT INTO orders (user_id, total_price) VALUES (?, ?)',
            [userId, totalPrice]
        );

        const orderId = orderResult.lastInsertRowId;

        cartItems.forEach(item => {
            db.runSync(
                'INSERT INTO order_items (order_id, menu_item_id, quantity) VALUES (?, ?, ?)',
                [orderId, item.id, item.quantity]
            );
        });

        return { success: true, orderId };
    } catch (error) {
        console.error('Erreur lors de la création de la commande:', error);
        return { success: false, error: error.message };
    }
};

export const getUserOrders = (userId) => {
    try {
        const orders = db.getAllSync(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        return orders;
    } catch (error) {
        console.error('Erreur lors de la récupération des commandes:', error);
        return [];
    }
};

export default db;
