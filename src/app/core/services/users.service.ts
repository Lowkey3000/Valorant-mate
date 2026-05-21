import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
    private readonly API = 'http://localhost:3000/api';

    constructor(private http: HttpClient) { }

    getDiscover() {
        return this.http.get<User[]>(`${this.API}/users/discover`);
    }

    getProfile(id: string) {
        return this.http.get<User>(`${this.API}/users/${id}`);
    }

    updateProfile(data: Partial<User>) {
        return this.http.patch<User>(`${this.API}/users/me`, data);
    }
}