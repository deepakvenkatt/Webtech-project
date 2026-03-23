const API_URL = (() => {
  const envUrl = (import.meta as any).env.VITE_API_URL;
  if (envUrl) return envUrl;
  
  // Fallback to localhost
  const isDev = typeof window !== 'undefined' && window.location.hostname === 'localhost';
  return isDev ? 'http://localhost:5000' : 'http://localhost:5000';
})();

console.log('API URL:', API_URL);

export interface AuthResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
  };
  message: string;
}

export interface AuthError {
  success: boolean;
  message: string;
}

// Register user
export const registerUser = async (fullName: string, email: string, password: string, phone?: string, address?: string): Promise<AuthResponse | AuthError> => {
  try {
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fullName, email, password, phone, address }),
    });

    const data = await response.json();
    return data;
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};

// Login user
export const loginUser = async (email: string, password: string): Promise<AuthResponse | AuthError> => {
  try {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    return data;
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};

// Get current user
export const getCurrentUser = async (token: string) => {
  try {
    const response = await fetch(`${API_URL}/api/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    return data;
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};

// Store token
export const setAuthToken = (token: string) => {
  localStorage.setItem('authToken', token);
};

// Get token
export const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Remove token
export const removeAuthToken = () => {
  localStorage.removeItem('authToken');
};
