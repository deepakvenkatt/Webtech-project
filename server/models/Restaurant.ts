import mysql from 'mysql2/promise';

export interface IRestaurant {
  id?: number;
  name: string;
  description?: string;
  imageUrl?: string;
  rating?: number;
  deliveryTime?: string;
  deliveryFee?: number;
  minOrder?: number;
  cuisineType?: string;
  address?: string;
  phone?: string;
  isOpen?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class RestaurantModel {
  private db: mysql.Pool;

  constructor(db: mysql.Pool) {
    this.db = db;
  }

  // Create restaurants table
  async createTable(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS restaurants (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        imageUrl VARCHAR(500),
        rating DECIMAL(3, 1) DEFAULT 4.5,
        deliveryTime VARCHAR(50) DEFAULT '30-40 mins',
        deliveryFee DECIMAL(6, 2) DEFAULT 50.00,
        minOrder DECIMAL(6, 2) DEFAULT 200.00,
        cuisineType VARCHAR(100),
        address TEXT,
        phone VARCHAR(20),
        isOpen BOOLEAN DEFAULT true,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    await this.db.execute(query);
  }

  // Create restaurant
  async create(restaurantData: Omit<IRestaurant, 'id' | 'createdAt' | 'updatedAt'>): Promise<IRestaurant> {
    const { name, description, imageUrl, rating, deliveryTime, deliveryFee, minOrder, cuisineType, address, phone, isOpen } = restaurantData;

    const query = `
      INSERT INTO restaurants (name, description, imageUrl, rating, deliveryTime, deliveryFee, minOrder, cuisineType, address, phone, isOpen)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await this.db.execute(query, [
      name,
      description || '',
      imageUrl || '',
      rating || 4.5,
      deliveryTime || '30-40 mins',
      deliveryFee || 50,
      minOrder || 200,
      cuisineType || '',
      address || '',
      phone || '',
      isOpen ?? true
    ]);

    return {
      id: (result as any).insertId,
      name,
      description,
      imageUrl,
      rating,
      deliveryTime,
      deliveryFee,
      minOrder,
      cuisineType,
      address,
      phone,
      isOpen,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  // Get all restaurants
  async getAll(): Promise<IRestaurant[]> {
    const query = 'SELECT * FROM restaurants WHERE isOpen = true ORDER BY rating DESC';
    const [rows] = await this.db.execute(query);

    return (rows as any[]).map(r => ({
      id: r.id,
      name: r.name,
      description: r.description,
      imageUrl: r.imageUrl,
      rating: r.rating,
      deliveryTime: r.deliveryTime,
      deliveryFee: r.deliveryFee,
      minOrder: r.minOrder,
      cuisineType: r.cuisineType,
      address: r.address,
      phone: r.phone,
      isOpen: r.isOpen,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt
    }));
  }

  // Get restaurant by ID
  async getById(id: number): Promise<IRestaurant | null> {
    const query = 'SELECT * FROM restaurants WHERE id = ?';
    const [rows] = await this.db.execute(query, [id]);

    if ((rows as any[]).length === 0) {
      return null;
    }

    const r = (rows as any[])[0];
    return {
      id: r.id,
      name: r.name,
      description: r.description,
      imageUrl: r.imageUrl,
      rating: r.rating,
      deliveryTime: r.deliveryTime,
      deliveryFee: r.deliveryFee,
      minOrder: r.minOrder,
      cuisineType: r.cuisineType,
      address: r.address,
      phone: r.phone,
      isOpen: r.isOpen,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt
    };
  }

  // Update restaurant
  async update(id: number, restaurantData: Partial<IRestaurant>): Promise<IRestaurant | null> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(restaurantData).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'updatedAt') {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return this.getById(id);

    values.push(id);
    const query = `UPDATE restaurants SET ${fields.join(', ')} WHERE id = ?`;
    await this.db.execute(query, values);

    return this.getById(id);
  }
}
