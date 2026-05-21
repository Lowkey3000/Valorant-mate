import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private readonly API = 'http://localhost:3000/api';

    private _token = signal<string | null>(localStorage.getItem('token'));
    private _user = signal<User | null>(null);

    isAuthenticated = computed(() => !!this._token());
    currentUser = this._user.asReadonly();
    token = this._token.asReadonly();

    constructor(private http: HttpClient, private router: Router) { }

    register(email: string, username: string, password: string) {
        return this.http.post<{ access_token: string }>(`${this.API}/auth/register`, {
            email, username, password
        }).pipe(tap(res => this.saveToken(res.access_token)));
    }

    login(email: string, password: string) {
        return this.http.post<{ access_token: string }>(`${this.API}/auth/login`, {
            email, password
        }).pipe(tap(res => this.saveToken(res.access_token)));
    }

    loadProfile() {
        return this.http.get<User>(`${this.API}/users/me`).pipe(
            tap(user => this._user.set(user))
        );
    }

    logout() {
        this._token.set(null);
        this._user.set(null);
        localStorage.removeItem('token');
        this.router.navigate(['/auth/login']);
    }

    private saveToken(token: string) {
        this._token.set(token);
        localStorage.setItem('token', token);
    }
}