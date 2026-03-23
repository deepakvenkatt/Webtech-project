import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

export interface IUser {
  id?: number;
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class UserModel {
  private db: mysql.Pool;

  constructor(db: mysql.Pool) {
    this.db = db;
  }

  // Create users table if it doesn't exist
  async createTable(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullName VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        address TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    await this.db.execute(query);
  }

  // Create user
  async create(userData: Omit<IUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<IUser> {
    const { fullName, email, password, phone, address } = userData;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const query = `
      INSERT INTO users (fullName, email, password, phone, address)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await this.db.execute(query, [fullName, email, hashedPassword, phone || '', address || '']);

    return {
      id: (result as any).insertId,
      fullName,
      email,
      password: hashedPassword,
      phone,
      address,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  // Find user by email
  async findByEmail(email: string): Promise<IUser | null> {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await this.db.execute(query, [email]);

    if ((rows as any[]).length === 0) {
      return null;
    }

    const user = (rows as any[])[0];
    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      password: user.password,
      phone: user.phone,
      address: user.address,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }

  // Find user by ID
  async findById(id: number): Promise<IUser | null> {
    const query = 'SELECT * FROM users WHERE id = ?';
    const [rows] = await this.db.execute(query, [id]);

    if ((rows as any[]).length === 0) {
      return null;
    }

    const user = (rows as any[])[0];
    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      password: user.password,
      phone: user.phone,
      address: user.address,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }

  // Check password
  async matchPassword(enteredPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(enteredPassword, hashedPassword);
  }
}
