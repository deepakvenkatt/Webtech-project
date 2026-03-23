import { Database } from 'sqlite';
import bcrypt from 'bcryptjs';

export interface IUser {
  id?: number;
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}

export class UserModel {
  private db: Database;

  constructor(db: Database) {
    this.db = db;
  }

  // Create user
  async create(userData: Omit<IUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<IUser> {
    const { fullName, email, password, phone, address } = userData;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const result = await this.db.run(
      'INSERT INTO users (fullName, email, password, phone, address) VALUES (?, ?, ?, ?, ?)',
      [fullName, email, hashedPassword, phone || '', address || '']
    );

    return {
      id: result.lastID,
      fullName,
      email,
      password: hashedPassword,
      phone,
      address,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  // Find user by email
  async findByEmail(email: string): Promise<IUser | null> {
    const user = await this.db.get('SELECT * FROM users WHERE email = ?', [email]);

    if (!user) return null;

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
    const user = await this.db.get('SELECT * FROM users WHERE id = ?', [id]);

    if (!user) return null;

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