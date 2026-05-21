import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UsersService } from '../../core/services/users.service';
import { MatchService } from '../../core/services/match.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-discover',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="discover-page">

      <!-- NAVBAR -->
      <nav class="navbar">
        <div class="nav-logo" (click)="goTo('/')">
          VALORANT<span class="accent">MATE</span>
        </div>
        <div class="nav-links">
          <button class="nav-btn active">🃏 Discover</button>
          <button class="nav-btn" (click)="goTo('/feed')">📰 Feed</button>
          <button class="nav-btn" (click)="goTo('/matches')">💬 Matches</button>
          <button class="nav-btn" (click)="goTo('/profile')">👤 Perfil</button>
        </div>
      </nav>

      <!-- BG -->
      <div class="bg">
        <div class="bg-grid"></div>
        <div class="bg-glow"></div>
      </div>

      <div class="content">

        @if (loading()) {
          <div class="loading-state">
            <div class="spinner-large"></div>
            <p>Buscando jugadores...</p>
          </div>
        } @else if (users().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">🎮</div>
            <h2>No hay más jugadores</h2>
            <p>Has visto todos los jugadores disponibles por ahora</p>
            <button class="btn-primary" (click)="loadUsers()">Recargar</button>
          </div>
        } @else {
          <div class="swipe-area">

            <!-- STACK DE CARTAS -->
            <div class="cards-stack">
              @for (user of users().slice(0, 3); track user.id; let i = $index) {
                <div class="card-wrapper" [style.z-index]="3 - i" [class.card-0]="i === 0" [class.card-1]="i === 1" [class.card-2]="i === 2">
                  <div class="player-card" [class.swipe-left]="swipeDir() === 'left' && i === 0" [class.swipe-right]="swipeDir() === 'right' && i === 0">

                    <!-- HEADER CARD -->
                    <div class="card-header">
  @if (user.photo1 || user.photo2 || user.photo3) {
    <img
      [src]="user.photo1 || user.photo2 || user.photo3"
      [alt]="user.username"
      class="card-photo"
      (error)="onImgError($event)"
    />
    <div class="card-photo-overlay"></div>
  } @else {
    <div class="card-no-photo">
      <div class="avatar-circle">
        {{ user.username.charAt(0).toUpperCase() }}
      </div>
    </div>
  }
  <div class="card-agent">
    @if (user.mainAgent) {
      <div class="agent-badge">🎯 {{ user.mainAgent }}</div>
    }
  </div>
  <div class="card-rank-badge rank-{{ user.rank.toLowerCase() }}">
    <img [src]="getRankIcon(user.rank)" [alt]="user.rank" class="rank-img" (error)="onImgError($event)" />
    {{ user.rank }}
  </div>
</div>

                    <!-- BODY CARD -->
                    <div class="card-body">
                      <div class="card-name">
                        <h2>{{ user.username }}</h2>
                        @if (user.riotId) {
                          <span class="riot-id">{{ user.riotId }}</span>
                        }
                      </div>

                      @if (user.bio) {
                        <p class="card-bio">"{{ user.bio }}"</p>
                      }

                      @if (user.stats) {
                        <div class="card-stats">
                          <div class="stat-box">
                            <span class="stat-val">{{ user.stats.kd.toFixed(2) }}</span>
                            <span class="stat-lbl">K/D</span>
                          </div>
                          <div class="stat-box">
                            <span class="stat-val">{{ user.stats.winRate.toFixed(0) }}%</span>
                            <span class="stat-lbl">Win Rate</span>
                          </div>
                          <div class="stat-box">
                            <span class="stat-val">{{ user.stats.headshot.toFixed(0) }}%</span>
                            <span class="stat-lbl">Headshot</span>
                          </div>
                        </div>
                      }
                    </div>

                    <!-- SWIPE INDICATORS -->
                    <div class="like-indicator" [class.visible]="swipeDir() === 'right' && i === 0">
                      <span>LIKE</span>
                    </div>
                    <div class="nope-indicator" [class.visible]="swipeDir() === 'left' && i === 0">
                      <span>NOPE</span>
                    </div>

                  </div>
                </div>
              }
            </div>

            <!-- ACCIONES -->
            <div class="actions">
              <button class="action-btn nope-btn" (click)="swipe(false)" title="Skip">
                <span>✕</span>
              </button>
              <div class="action-info">
                <span>{{ users().length }} jugadores</span>
              </div>
              <button class="action-btn like-btn" (click)="swipe(true)" title="Like">
                <span>♥</span>
              </button>
            </div>

          </div>
        }

      </div>

      <!-- MATCH TOAST -->
      @if (matchMessage()) {
        <div class="match-toast">
          <div class="toast-content">
            <div class="toast-icon">🎉</div>
            <div class="toast-text">
              <strong>¡Es un Match!</strong>
              <span>Ahora puedes chatear con este jugador</span>
            </div>
            <button class="toast-close" (click)="matchMessage.set(false)">✕</button>
          </div>
        </div>
      }

    </div>
  `,
  styles: [`
    .discover-page {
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
      width: 600px; height: 600px;
      background: #ff4655;
      border-radius: 50%;
      filter: blur(150px);
      opacity: 0.05;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
    }

    /* CONTENT */
    .content {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 65px);
      padding: 2rem;
      position: relative;
      z-index: 1;
    }

    /* LOADING */
    .loading-state, .empty-state {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }
    .spinner-large {
      width: 48px; height: 48px;
      border: 3px solid rgba(255,70,85,0.2);
      border-top-color: #ff4655;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .loading-state p, .empty-state p { opacity: 0.5; }
    .empty-icon { font-size: 4rem; }
    .empty-state h2 { font-size: 1.5rem; font-weight: 700; }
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
    }
    .btn-primary:hover { background: #ff2233; transform: translateY(-2px); }

    /* SWIPE AREA */
    .swipe-area {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
    }

    /* CARDS STACK */
    .cards-stack {
      position: relative;
      width: 360px;
      height: 500px;
    }
    .card-wrapper {
      position: absolute;
      inset: 0;
      transition: transform 0.3s ease;
    }
    .card-1 { transform: rotate(3deg) translateY(8px) scale(0.97); }
    .card-2 { transform: rotate(-2deg) translateY(16px) scale(0.94); }

    @keyframes swipeLeft {
      to { transform: translateX(-150%) rotate(-20deg); opacity: 0; }
    }
    @keyframes swipeRight {
      to { transform: translateX(150%) rotate(20deg); opacity: 0; }
    }
    .swipe-left { animation: swipeLeft 0.4s ease forwards; }
    .swipe-right { animation: swipeRight 0.4s ease forwards; }

    /* PLAYER CARD */
    .player-card {
      width: 100%;
      height: 100%;
      background: #1a2634;
      border-radius: 12px;
      border: 1px solid #1e2a36;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 60px rgba(0,0,0,0.4);
      position: relative;
      transition: box-shadow 0.3s;
    }
    .player-card:hover { box-shadow: 0 25px 80px rgba(0,0,0,0.5); }

    /* CARD HEADER */
    .card-header {
  height: 220px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0f1923, #1a2634);
}
.card-photo {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: top;
}
.card-photo-overlay {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 80px;
  background: linear-gradient(transparent, #1a2634);
}
.card-no-photo {
  width: 100%; height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.card-agent {
  position: absolute;
  top: 1rem; left: 1rem;
  z-index: 2;
}
.agent-badge {
  background: rgba(255,70,85,0.15);
  border: 1px solid rgba(255,70,85,0.3);
  color: #ff4655;
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
}
.avatar-circle {
  width: 90px; height: 90px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff4655, #7b5ea7);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: 900;
  color: white;
  box-shadow: 0 8px 30px rgba(255,70,85,0.3);
}
.card-rank-badge {
  position: absolute;
  bottom: 1rem; right: 1rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(15,25,35,0.8);
  border: 1px solid rgba(255,255,255,0.1);
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  z-index: 2;
}
.rank-img {
  width: 20px; height: 20px;
  object-fit: contain;
}

    /* CARD BODY */
    .card-body {
      flex: 1;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .card-name h2 { margin: 0; font-size: 1.4rem; font-weight: 900; }
    .riot-id { font-size: 0.8rem; opacity: 0.4; }
    .card-bio {
      font-size: 0.85rem;
      opacity: 0.6;
      line-height: 1.5;
      font-style: italic;
      flex: 1;
    }
    .card-stats {
      display: flex;
      gap: 0.5rem;
      padding-top: 0.75rem;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .stat-box {
      flex: 1;
      text-align: center;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 6px;
      padding: 0.5rem;
    }
    .stat-val {
      display: block;
      font-size: 1.1rem;
      font-weight: 900;
      color: #ff4655;
    }
    .stat-lbl { font-size: 0.65rem; opacity: 0.4; text-transform: uppercase; letter-spacing: 1px; }

    /* SWIPE INDICATORS */
    .like-indicator, .nope-indicator {
      position: absolute;
      top: 2rem;
      padding: 0.5rem 1.5rem;
      border-radius: 4px;
      font-weight: 900;
      font-size: 1.5rem;
      letter-spacing: 3px;
      opacity: 0;
      transition: opacity 0.2s;
      pointer-events: none;
    }
    .like-indicator {
      left: 1.5rem;
      border: 3px solid #00b09b;
      color: #00b09b;
      transform: rotate(-15deg);
    }
    .nope-indicator {
      right: 1.5rem;
      border: 3px solid #ff4655;
      color: #ff4655;
      transform: rotate(15deg);
    }
    .like-indicator.visible, .nope-indicator.visible { opacity: 1; }

    /* ACTIONS */
    .actions {
      display: flex;
      align-items: center;
      gap: 2rem;
    }
    .action-btn {
      width: 64px; height: 64px;
      border-radius: 50%;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 20px rgba(0,0,0,0.3);
    }
    .nope-btn {
      background: #1a2634;
      border: 2px solid #383e47;
      color: #ece8e1;
    }
    .nope-btn:hover {
      transform: scale(1.1) rotate(-10deg);
      border-color: #ff4655;
      color: #ff4655;
    }
    .like-btn {
      background: #ff4655;
      border: 2px solid #ff4655;
      color: white;
      width: 72px; height: 72px;
      font-size: 1.75rem;
    }
    .like-btn:hover {
      transform: scale(1.1);
      box-shadow: 0 8px 30px rgba(255,70,85,0.5);
    }
    .action-info { font-size: 0.75rem; opacity: 0.3; text-align: center; }

    /* MATCH TOAST */
    .match-toast {
      position: fixed;
      top: 5rem; right: 1.5rem;
      z-index: 100;
      animation: slideInRight 0.4s ease forwards;
    }
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(100px); }
      to { opacity: 1; transform: translateX(0); }
    }
    .toast-content {
      display: flex;
      align-items: center;
      gap: 1rem;
      background: #1a2634;
      border: 1px solid rgba(255,70,85,0.4);
      border-left: 4px solid #ff4655;
      padding: 1rem 1.25rem;
      border-radius: 8px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.4);
      min-width: 300px;
    }
    .toast-icon { font-size: 2rem; }
    .toast-text { flex: 1; display: flex; flex-direction: column; gap: 0.2rem; }
    .toast-text strong { font-weight: 700; color: #ff4655; }
    .toast-text span { font-size: 0.8rem; opacity: 0.6; }
    .toast-close {
      background: none;
      border: none;
      color: #ece8e1;
      cursor: pointer;
      opacity: 0.4;
      font-size: 1rem;
      transition: opacity 0.2s;
    }
    .toast-close:hover { opacity: 1; }

    @media (max-width: 480px) {
      .cards-stack { width: 310px; height: 450px; }
      .nav-links { gap: 0.25rem; }
      .nav-btn { padding: 0.4rem 0.6rem; font-size: 0.75rem; }
    }
  `]
})
export class DiscoverComponent implements OnInit {
  users = signal<User[]>([]);
  loading = signal(true);
  matchMessage = signal(false);
  swipeDir = signal<'left' | 'right' | null>(null);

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
    private usersService: UsersService,
    private matchService: MatchService,
    private router: Router
  ) {}

  ngOnInit() { this.loadUsers(); }

  loadUsers() {
    this.loading.set(true);
    this.usersService.getDiscover().subscribe({
      next: (users) => { this.users.set(users); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  swipe(liked: boolean) {
    const user = this.users()[0];
    if (!user) return;

    this.swipeDir.set(liked ? 'right' : 'left');

    setTimeout(() => {
      this.matchService.swipe(user.id, liked).subscribe({
        next: (res) => {
          if (res.matched) {
            this.matchMessage.set(true);
            setTimeout(() => this.matchMessage.set(false), 5000);
          }
        }
      });
      this.users.update(u => u.slice(1));
      this.swipeDir.set(null);
    }, 400);
  }

  getRankIcon(rank: string): string {
    return this.rankIcons[rank] || '';
  }

  onImgError(event: Event) {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  goTo(path: string) { this.router.navigate([path]); }
}