import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { Observable, of } from 'rxjs';
// --------------------------------------------------------
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  private tokenKey = 'jwt_token';
  private roleKey = 'user_role';

  constructor(private api: ApiService, private router: Router) {}

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.api.post('Auth/login', credentials).pipe(
      tap((res: any) => {
        if (res.token) {
          const decodedToken = this.decodeToken(res.token);
          localStorage.setItem(this.tokenKey, res.token);
          localStorage.setItem(this.roleKey, decodedToken.role);

          // localStorage.setItem('token', token);
          localStorage.setItem('username', decodedToken.sub);
          // localStorage.setItem('role', decodedToken.role);
          localStorage.setItem('userId', decodedToken.userId);
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.clear();
    this.router.navigate(['/authentication/login']);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  getRole() {
    return localStorage.getItem(this.roleKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch {
      return null;
    }
  }

  forgotPassword(email: string): Observable<any> {
    return this.api.post('Auth/forgot-password', { email });
  }

  resetPassword(data: {
    email: string;
    otp: string;
    newPassword: string;
  }): Observable<any> {
    return this.api.post('Auth/reset-password', data);
  }

  getAllUsers(): Observable<any> {
    return this.api.get('Auth/all-users');
  }
}

// export class AuthenticationService {

//   private baseUrl = `${environment.apiBaseUrl}/auth`;

//   constructor(private http: HttpClient) {}

//   private decodeToken(token: string): any {
//     try {
//       const payload = JSON.parse(atob(token.split('.')[1]));
//       console.log('Decoded JWT payload: ', payload);
//       return payload;
//     } catch (error) {
//       console.error('Token decode failed', error);
//       return {};
//     }
//   }

//   login(username: string, password: string): Observable<any> {
//     return this.http.post(`${this.baseUrl}/login`, { username, password }).pipe(
//       tap((response: any) => {
//         if (response && response.token) {
//           localStorage.setItem('token', response.token);
//           const payload = this.decodeToken(response.token);
//           localStorage.setItem('role', payload['role']);
//           localStorage.setItem('username', payload['sub']);
//           // localStorage.setItem('role', payload.role);
//           // localStorage.setItem('username', payload.sub);
//         }
//       })
//     );
//   }

//   logout() {
//     localStorage.removeItem('token');
//     localStorage.removeItem('role');
//     localStorage.removeItem('username');
//   }

//   getToken(): string | null {
//     return localStorage.getItem('token');
//   }

//   getUserRole(): string | null {
//     return localStorage.getItem('role');
//   }

//   isLoggedIn(): boolean {
//     return !!localStorage.getItem('token');
//   }
// }
