import { API_CONFIG, getAuthHeaders } from '../config/api.config';
import { User, ApiResponse } from '../types';

export class AuthService {
  static async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGIN}`, {
        method: 'POST',
        headers: API_CONFIG.HEADERS,
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      return {
        success: true,
        data,
        message: 'Login successful',
      };
    } catch (error) {
      return {
        success: false,
        data: null as any,
        message: 'Login failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  static async logout(): Promise<ApiResponse<void>> {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGOUT}`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Logout failed');
      }

      return {
        success: true,
        data: undefined,
        message: 'Logout successful',
      };
    } catch (error) {
      return {
        success: false,
        data: undefined,
        message: 'Logout failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  static async getUserData(): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.GET_DATA}`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }

      const data = await response.json();
      return {
        success: true,
        data,
        message: 'User data fetched successfully',
      };
    } catch (error) {
      return {
        success: false,
        data: null as any,
        message: 'Failed to fetch user data',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  static async updateProfile(updates: Partial<User>): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.UPDATE_PROFILE}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const data = await response.json();
      return {
        success: true,
        data,
        message: 'Profile updated successfully',
      };
    } catch (error) {
      return {
        success: false,
        data: null as any,
        message: 'Failed to update profile',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}
