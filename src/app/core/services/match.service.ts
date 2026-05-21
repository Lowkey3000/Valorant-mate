import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Match } from '../models/match.model';

@Injectable({ providedIn: 'root' })
export class MatchService {
    private readonly API = 'http://localhost:3000/api';

    constructor(private http: HttpClient) { }

    swipe(receiverId: string, liked: boolean) {
        return this.http.post<{ matched: boolean; chatRoomId?: string }>(
            `${this.API}/match/swipe`,
            { receiverId, liked }
        );
    }

    getMatches() {
        return this.http.get<Match[]>(`${this.API}/match`);
    }
}