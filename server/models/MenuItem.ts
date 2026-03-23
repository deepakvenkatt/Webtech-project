import mysql from 'mysql2/promise';

export interface IMenuItem {
  id?: number;
  restaurantId: number;
  name: string;
  description?: string;
  imageUrl?: string;
  price: number;
  category?: string;
  isVegetarian?: boolean;
  isAvailable?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class MenuItemModel {
  private db: mysql.Pool;

  constructor(db: mysql.Pool) {
    this.db = db;
  }

  // Create menu items table
  async createTable(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS menu_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        restaurantId INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        imageUrl VARCHAR(500),
        price DECIMAL(8, 2) NOT NULL,
        category VARCHAR(100),
        isVegetarian BOOLEAN DEFAULT false,
        isAvailable BOOLEAN DEFAULT true,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (restaurantId) REFERENCES restaurants(id) ON DELETE CASCADE
      )
    `;
    await this.db.execute(query);
  }

  // Create menu item
  async create(itemData: Omit<IMenuItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<IMenuItem> {
    const { restaurantId, name, description, imageUrl, price, category, isVegetarian, isAvailable } = itemData;

    const query = `
      INSERT INTO menu_items (restaurantId, name, description, imageUrl, price, category, isVegetarian, isAvailable)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await this.db.execute(query, [
      restaurantId,
      name,
      description || '',
      imageUrl || '',
      price,
      category || 'General',
      isVegetarian ?? false,
      isAvailable ?? true
    ]);

    return {
      id: (result as any).insertId,
      restaurantId,
      name,
      description,
      imageUrl,
      price,
      category,
      isVegetarian,
      isAvailable,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  // Get items by restaurant ID
  async getByRestaurantId(restaurantId: number): Promise<IMenuItem[]> {
    const query = 'SELECT * FROM menu_items WHERE restaurantId = ? AND isAvailable = true';
    const [rows] = await this.db.execute(query, [restaurantId]);

    return (rows as any[]).map(item => ({
      id: item.id,
      restaurantId: item.restaurantId,
      name: item.name,
      description: item.description,
      imageUrl: item.imageUrl,
      price: item.price,
      category: item.category,
      isVegetarian: item.isVegetarian,
      isAvailable: item.isAvailable,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt
    }));
  }

  // Get item by ID
  async getById(id: number): Promise<IMenuItem | null> {
    const query = 'SELECT * FROM menu_items WHERE id = ?';
    const [rows] = await this.db.execute(query, [id]);

    if ((rows as any[]).length === 0) {
      return null;
    }

    const item = (rows as any[])[0];
    return {
      id: item.id,
      restaurantId: item.restaurantId,
      name: item.name,
      description: item.description,
      imageUrl: item.imageUrl,
      price: item.price,
      category: item.category,
      isVegetarian: item.isVegetarian,
      isAvailable: item.isAvailable,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt
    };
  }

  // Update menu item
  async update(id: number, itemData: Partial<IMenuItem>): Promise<IMenuItem | null> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(itemData).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'updatedAt') {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return this.getById(id);

    values.push(id);
    const query = `UPDATE menu_items SET ${fields.join(', ')} WHERE id = ?`;
    await this.db.execute(query, values);

    return this.getById(id);
  }

  // Delete menu item
  async delete(id: number): Promise<boolean> {
    const query = 'DELETE FROM menu_items WHERE id = ?';
    const [result] = await this.db.execute(query, [id]);
    return (result as any).affectedRows > 0;
  }
}
