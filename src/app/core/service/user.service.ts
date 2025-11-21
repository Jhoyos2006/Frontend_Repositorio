import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CreateUserRequest {
  nombre: string;
  apellido: string;
  email: string;
  username: string;
  rol: string;
  status: string;
  password: string;
}

export interface UserResponse {
  id?: number;
  nombre: string;
  apellido: string;
  email: string;
  username: string;
  rol: string;
  status: string;
  createdAt?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/v1/users';

  /**
   * Register a new user
   * @param payload User registration data
   * @returns Observable with the created user data
   */
  createUser(payload: CreateUserRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.baseUrl}/register`, payload);
  }

  /**
   * Login user and get JWT token
   * @param credentials User credentials (username and password)
   * @returns Observable with login response containing tokens
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, credentials);
  }

  /**
   * Get current user profile
   * @returns Observable with user profile data
   */
  getProfile(): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.baseUrl}/profile`);
  }

  /**
   * Update user profile
   * @param userId User ID
   * @param userData Updated user data
   * @returns Observable with updated user data
   */
  updateProfile(userId: number, userData: Partial<UserResponse>): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.baseUrl}/${userId}`, userData);
  }

  /**
   * Change user password
   * @param userId User ID
   * @param currentPassword Current password
   * @param newPassword New password
   * @returns Observable with success status
   */
  changePassword(userId: number, currentPassword: string, newPassword: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/${userId}/change-password`, {
      currentPassword,
      newPassword
    });
  }

  /**
   * Request password reset
   * @param email User's email address
   * @returns Observable with success message
   */
  requestPasswordReset(email: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/forgot-password`, { email });
  }

  /**
   * Reset password with token
   * @param token Password reset token
   * @param newPassword New password
   * @returns Observable with success message
   */
  resetPassword(token: string, newPassword: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/reset-password`, {
      token,
      newPassword
    });
  }

  /**
   * Verify email with token
   * @param token Email verification token
   * @returns Observable with success message
   */
  verifyEmail(token: string): Observable<{ message: string }> {
    return this.http.get<{ message: string }>(`${this.baseUrl}/verify-email`, {
      params: { token }
    });
  }

  /**
   * Get user by ID (admin only)
   * @param userId User ID
   * @returns Observable with user data
   */
  getUserById(userId: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.baseUrl}/${userId}`);
  }

  /**
   * Get all users (admin only)
   * @returns Observable with list of users
   */
  getAllUsers(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(this.baseUrl);
  }

  /**
   * Update user status (admin only)
   * @param userId User ID
   * @param status New status (ACTIVE/INACTIVE)
   * @returns Observable with updated user data
   */
  updateUserStatus(userId: number, status: 'ACTIVE' | 'INACTIVE'): Observable<UserResponse> {
    return this.http.patch<UserResponse>(`${this.baseUrl}/${userId}/status`, { status });
  }

  /**
   * Delete user (admin only)
   * @param userId User ID
   * @returns Observable with success message
   */
  deleteUser(userId: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${userId}`);
  }
}
