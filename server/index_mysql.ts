import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import { UserModel } from './models/User';
import { RestaurantModel } from './models/Restaurant';
import { MenuItemModel } from './models/MenuItem';
import authRoutes from './routes/auth_mysql';

dotenv.config({
  path: '.env.local',
});

const app: Express = express();
const PORT = 5000;

async function seedRestaurantsAndItems(restaurantModel: RestaurantModel, menuItemModel: MenuItemModel) {
  try {
    // Check if restaurants already exist
    const existingRestaurants = await restaurantModel.getAll();
    if (existingRestaurants.length > 0) {
      console.log('✅ Restaurants and menu items already seeded');
      return;
    }

    // Create sample restaurants
    const biryani = await restaurantModel.create({
      name: 'Biryani House',
      description: 'Authentic Indian biryani and kebab restaurant',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-0b4b5ff8f0b5?w=500',
      rating: 4.5,
      deliveryTime: '30-40 mins',
      deliveryFee: 50,
      minOrder: 300,
      cuisineType: 'Indian',
      address: '123 Main St',
      phone: '555-0001',
      isOpen: true
    });

    const pizzaHub = await restaurantModel.create({
      name: 'Pizza Hub',
      description: 'Delicious wood-fired pizzas',
      imageUrl: 'https://images.unsplash.com/photo-1585238341710-4dd9e42a1e23?w=500',
      rating: 4.3,
      deliveryTime: '20-30 mins',
      deliveryFee: 40,
      minOrder: 250,
      cuisineType: 'Italian',
      address: '456 Oak Ave',
      phone: '555-0002',
      isOpen: true
    });

    const sushiPlace = await restaurantModel.create({
      name: 'Sushi Express',
      description: 'Fresh and authentic Japanese sushi',
      imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500',
      rating: 4.8,
      deliveryTime: '25-35 mins',
      deliveryFee: 60,
      minOrder: 400,
      cuisineType: 'Japanese',
      address: '789 Pine Rd',
      phone: '555-0003',
      isOpen: true
    });

    // Add menu items for Biryani House
    if (biryani.id) {
      await menuItemModel.create({
        restaurantId: biryani.id,
        name: 'Chicken Biryani',
        description: 'Fragrant basmati rice with marinated chicken',
        imageUrl: 'https://images.unsplash.com/photo-1584868547122-f378754b4c16?w=500',
        price: 350,
        category: 'Biryani',
        isVegetarian: false,
        isAvailable: true
      });

      await menuItemModel.create({
        restaurantId: biryani.id,
        name: 'Mutton Biryani',
        description: 'Tender mutton pieces in aromatic rice',
        imageUrl: 'https://images.unsplash.com/photo-1606787620484-453498b5bfca?w=500',
        price: 450,
        category: 'Biryani',
        isVegetarian: false,
        isAvailable: true
      });

      await menuItemModel.create({
        restaurantId: biryani.id,
        name: 'Veggie Biryani',
        description: 'Mixed vegetables in fragrant rice',
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
        price: 280,
        category: 'Biryani',
        isVegetarian: true,
        isAvailable: true
      });

      await menuItemModel.create({
        restaurantId: biryani.id,
        name: 'Seekh Kebab',
        description: 'Grilled marinated meat on skewers',
        imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561404?w=500',
        price: 250,
        category: 'Appetizers',
        isVegetarian: false,
        isAvailable: true
      });
    }

    // Add menu items for Pizza Hub
    if (pizzaHub.id) {
      await menuItemModel.create({
        restaurantId: pizzaHub.id,
        name: 'Margherita Pizza',
        description: 'Fresh mozzarella, tomato, and basil',
        imageUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500',
        price: 320,
        category: 'Pizza',
        isVegetarian: true,
        isAvailable: true
      });

      await menuItemModel.create({
        restaurantId: pizzaHub.id,
        name: 'Pepperoni Pizza',
        description: 'Classic pizza with pepperoni slices',
        imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=500',
        price: 380,
        category: 'Pizza',
        isVegetarian: false,
        isAvailable: true
      });

      await menuItemModel.create({
        restaurantId: pizzaHub.id,
        name: 'Garlic Bread',
        description: 'Crispy bread with garlic butter',
        imageUrl: 'https://images.unsplash.com/photo-1599599810694-b3ee1b85e08e?w=500',
        price: 150,
        category: 'Sides',
        isVegetarian: true,
        isAvailable: true
      });
    }

    // Add menu items for Sushi Express
    if (sushiPlace.id) {
      await menuItemModel.create({
        restaurantId: sushiPlace.id,
        name: 'California Roll',
        description: 'Crab, avocado, and cucumber',
        imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500',
        price: 450,
        category: 'Sushi Rolls',
        isVegetarian: false,
        isAvailable: true
      });

      await menuItemModel.create({
        restaurantId: sushiPlace.id,
        name: 'Salmon Sashimi',
        description: 'Fresh raw salmon slices',
        imageUrl: 'https://images.unsplash.com/photo-1553621042-f6e147245dc1?w=500',
        price: 550,
        category: 'Sashimi',
        isVegetarian: false,
        isAvailable: true
      });

      await menuItemModel.create({
        restaurantId: sushiPlace.id,
        name: 'Vegetable Tempura',
        description: 'Crispy fried vegetables',
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
        price: 320,
        category: 'Appetizers',
        isVegetarian: true,
        isAvailable: true
      });
    }

    console.log('✅ Sample restaurants and menu items created');
  } catch (error) {
    console.error('⚠️  Seeding error (may already exist):', error);
  }
}

async function initializeDatabase() {
  try {
    // Create connection pool
    const pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'quickbite',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // Test connection
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL');
    connection.release();

    // Create all tables
    const userModel = new UserModel(pool);
    const restaurantModel = new RestaurantModel(pool);
    const menuItemModel = new MenuItemModel(pool);

    await userModel.createTable();
    console.log('✅ Users table created/verified');

    await restaurantModel.createTable();
    console.log('✅ Restaurants table created/verified');

    await menuItemModel.createTable();
    console.log('✅ Menu items table created/verified');

    // Seed sample data
    await seedRestaurantsAndItems(restaurantModel, menuItemModel);

    // Middleware
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Make models available to routes
    app.set('db', pool);
    app.set('userModel', userModel);
    app.set('restaurantModel', restaurantModel);
    app.set('menuItemModel', menuItemModel);

    // Routes
    app.use('/api/auth', authRoutes);

    // Restaurant routes
    app.get('/api/restaurants', async (req, res) => {
      try {
        const restaurants = await restaurantModel.getAll();
        res.json({ success: true, data: restaurants });
      } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch restaurants' });
      }
    });

    app.get('/api/restaurants/:id', async (req, res) => {
      try {
        const restaurant = await restaurantModel.getById(parseInt(req.params.id));
        if (!restaurant) {
          return res.status(404).json({ success: false, error: 'Restaurant not found' });
        }
        res.json({ success: true, data: restaurant });
      } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch restaurant' });
      }
    });

    // Menu items routes
    app.get('/api/restaurants/:id/menu', async (req, res) => {
      try {
        const restaurantId = parseInt(req.params.id);
        const items = await menuItemModel.getByRestaurantId(restaurantId);
        res.json({ success: true, data: items });
      } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch menu items' });
      }
    });

    // Health check
    app.get('/api/health', (req, res) => {
      res.status(200).json({ success: true, message: 'Server is running' });
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Database connection error:', error);
    process.exit(1);
  }
}

initializeDatabase();
