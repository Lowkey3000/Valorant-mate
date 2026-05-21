import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatchService } from '../../core/services/match.service';
import { AuthService } from '../../core/services/auth.service';
import { Match } from '../../core/models/match.model';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="matches-page">

      <!-- NAVBAR -->
      <nav class="navbar">
        <div class="nav-logo" (click)="goTo('/')">
          VALORANT<span class="accent">MATE</span>
        </div>
        <div class="nav-links">
          <button class="nav-btn" (click)="goTo('/discover')">🃏 Discover</button>
          <button class="nav-btn" (click)="goTo('/feed')">📰 Feed</button>
          <button class="nav-btn active">💬 Matches</button>
          <button class="nav-btn" (click)="goTo('/profile')">👤 Perfil</button>
        </div>
      </nav>

      <!-- BG -->
      <div class="bg">
        <div class="bg-grid"></div>
        <div class="bg-glow"></div>
      </div>

      <div class="content">
        <div class="page-header">
          <h1>Mis <span class="accent">Matches</span></h1>
          <p>{{ matches().length }} conexiones activas</p>
        </div>

        @if (loading()) {
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Cargando matches...</p>
          </div>
        } @else if (matches().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">💔</div>
            <h2>Sin matches aún</h2>
            <p>Sigue descubriendo jugadores y haciendo swipe</p>
            <button class="btn-primary" (click)="goTo('/discover')">
              🃏 Ir a Discover
            </button>
          </div>
        } @else {
          <div class="matches-grid">
            @for (match of matches(); track match.id) {
              <div class="match-card" (click)="openChat(match)">
                <div class="match-card-bg"></div>

                <div class="match-avatar">
                  {{ getOtherUser(match).username ? getOtherUser(match).username!.charAt(0).toUpperCase() : '?' }}
                </div>

                <div class="match-info">
                  <h3>{{ getOtherUser(match).username }}</h3>
                  <div class="match-rank">
                    <img
                      [src]="getRankIcon(getOtherUser(match).rank || 'IRON')"
                      [alt]="getOtherUser(match).rank"
                      class="rank-img"
                      (error)="onImgError($event)"
                    />
                    <span>{{ getOtherUser(match).rank }}</span>
                  </div>
                </div>

                <div class="match-actions">
                  <button class="chat-btn">
                    <span>💬</span>
                    Chat
                  </button>
                </div>

                <div class="match-indicator"></div>
              </div>
            }
          </div>
        }
      </div>

    </div>
  `,
  styles: [`
    .matches-page {
      min-height: 100vh;
      background: #0f1923;
      color: #ece8e1;
      position: relative;
      overflow: hidden;
    }

    /* NAVBAR */
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: rgba(15,25,35,0.9);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255,70,85,0.15);
      position: sticky;
      top: 0;
      z-index: 50;
    }
    .nav-logo {
      font-size: 1.2rem;
      font-weight: 900;
      letter-spacing: 2px;
      cursor: pointer;
    }
    .accent { color: #ff4655; }
    .nav-links { display: flex; gap: 0.5rem; }
    .nav-btn {
      background: transparent;
      border: 1px solid transparent;
      color: #ece8e1;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85rem;
      font-weight: 600;
      opacity: 0.5;
      transition: all 0.2s;
    }
    .nav-btn:hover, .nav-btn.active {
      opacity: 1;
      border-color: rgba(255,70,85,0.3);
      background: rgba(255,70,85,0.08);
      color: #ff4655;
    }

    /* BG */
    .bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
    .bg-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(255,70,85,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,70,85,0.03) 1px, transparent 1px);
      background-size: 50px 50px;
    }
    .bg-glow {
      position: absolute;
      width: 500px; height: 500px;
      background: #7b5ea7;
      border-radius: 50%;
      filter: blur(150px);
      opacity: 0.05;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
    }

    /* CONTENT */
    .content {
      position: relative;
      z-index: 1;
      padding: 3rem 2rem;
      max-width: 1000px;
      margin: 0 auto;
    }
    .page-header { margin-bottom: 3rem; }
    .page-header h1 {
      font-size: 2.5rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 0.4rem;
    }
    .page-header p { opacity: 0.4; font-size: 0.9rem; }

    /* STATES */
    .loading-state, .empty-state {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      margin-top: 4rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .spinner {
      width: 40px; height: 40px;
      border: 3px solid rgba(255,70,85,0.2);
      border-top-color: #ff4655;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    .empty-icon { font-size: 4rem; }
    .empty-state h2 { font-size: 1.5rem; font-weight: 700; }
    .empty-state p { opacity: 0.5; }
    .btn-primary {
      background: #ff4655;
      color: white;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 2px;
      font-weight: 700;
      cursor: pointer;
      clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
      transition: all 0.2s;
      font-size: 0.9rem;
    }
    .btn-primary:hover { background: #ff2233; transform: translateY(-2px); }

    /* MATCHES GRID */
    .matches-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.25rem;
    }
    .match-card {
      background: #1a2634;
      border: 1px solid #1e2a36;
      border-radius: 8px;
      padding: 1.5rem;
      cursor: pointer;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 1rem;
      position: relative;
      overflow: hidden;
    }
    .match-card:hover {
      border-color: rgba(255,70,85,0.3);
      transform: translateY(-3px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .match-card:hover .match-card-bg { opacity: 1; }
    .match-card-bg {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,70,85,0.05), transparent);
      opacity: 0;
      transition: opacity 0.3s;
    }
    .match-avatar {
      width: 52px; height: 52px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ff4655, #7b5ea7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      font-weight: 900;
      color: white;
      flex-shrink: 0;
      position: relative;
      z-index: 1;
    }
    .match-info {
      flex: 1;
      position: relative;
      z-index: 1;
    }
    .match-info h3 {
      margin: 0 0 0.4rem;
      font-size: 1rem;
      font-weight: 700;
    }
    .match-rank {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.75rem;
      opacity: 0.5;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .rank-img {
      width: 18px; height: 18px;
      object-fit: contain;
    }
    .match-actions { position: relative; z-index: 1; }
    .chat-btn {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      background: rgba(255,70,85,0.1);
      border: 1px solid rgba(255,70,85,0.2);
      color: #ff4655;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.85rem;
      transition: all 0.2s;
    }
    .chat-btn:hover {
      background: #ff4655;
      color: white;
    }
    .match-indicator {
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 3px;
      background: linear-gradient(to bottom, #ff4655, #7b5ea7);
      border-radius: 8px 0 0 8px;
    }

    @media (max-width: 480px) {
      .content { padding: 2rem 1rem; }
      .matches-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class MatchesComponent implements OnInit {
  matches = signal<Match[]>([]);
  loading = signal(true);
  currentUserId = '';

  rankIcons: Record<string, string> = {
    IRON: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/3/largeicon.png',
    BRONZE: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/6/largeicon.png',
    SILVER: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/9/largeicon.png',
    GOLD: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/12/largeicon.png',
    PLATINUM: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/15/largeicon.png',
    DIAMOND: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/18/largeicon.png',
    ASCENDANT: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/21/largeicon.png',
    IMMORTAL: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/24/largeicon.png',
    RADIANT: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/27/largeicon.png',
  };

  constructor(
    private matchService: MatchService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.loadProfile().subscribe(user => {
      this.currentUserId = user.id;
    });
    this.matchService.getMatches().subscribe({
      next: (matches) => { this.matches.set(matches); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  getOtherUser(match: Match) {
    return match.senderId === this.currentUserId ? match.receiver : match.sender;
  }

  getRankIcon(rank: string): string {
    return this.rankIcons[rank] || '';
  }

  openChat(match: Match) {
    if (match.chatRoom) this.router.navigate(['/chat', match.chatRoom.id]);
  }

  onImgError(event: Event) {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  goTo(path: string) { this.router.navigate([path]); }
}