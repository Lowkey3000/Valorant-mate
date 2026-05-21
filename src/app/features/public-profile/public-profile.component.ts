import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-public-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page">

      <nav class="navbar">
        <div class="nav-logo" (click)="goBack()">
          VALORANT<span class="accent">MATE</span>
        </div>
        <button class="btn-back" (click)="goBack()">← Volver</button>
      </nav>

      <div class="bg">
        <div class="bg-grid"></div>
        <div class="bg-glow"></div>
      </div>

      <div class="content">
        @if (loading()) {
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Cargando perfil...</p>
          </div>
        } @else if (user()) {

          <!-- HERO -->
          <div class="profile-hero">
            <div class="hero-bg-line"></div>
            <div class="profile-avatar-wrapper">
              @if (user()!.photo1) {
                <img [src]="user()!.photo1" class="profile-avatar profile-avatar-img" alt="avatar" />
              } @else {
                <div class="profile-avatar">
                  {{ user()!.username.charAt(0).toUpperCase() }}
                </div>
              }
              <div class="avatar-ring"></div>
            </div>
            <div class="profile-hero-info">
              <h1>{{ user()!.username }}</h1>
              @if (user()!.riotId) {
                <div class="riot-id-badge">⚡ {{ user()!.riotId }}</div>
              }
              @if (user()!.rank) {
                <div class="rank-display">
                  <img [src]="getRankIcon(user()!.rank)" [alt]="user()!.rank" class="rank-img" (error)="onImgError($event)" />
                  <span class="rank-name">{{ user()!.rank }}</span>
                </div>
              }
              @if (user()!.mainAgent) {
                <div class="agent-badge">🎯 {{ user()!.mainAgent }}</div>
              }
            </div>
          </div>

          <!-- BIO -->
          @if (user()!.bio) {
            <div class="profile-section">
              <div class="section-tag">BIO</div>
              <p class="bio-text">"{{ user()!.bio }}"</p>
            </div>
          }

          <!-- STATS -->
          @if (user()!.stats) {
            <div class="profile-section">
              <div class="section-tag">ESTADÍSTICAS</div>
              <div class="stats-grid">
                <div class="stat-card">
                  <span class="stat-val">{{ user()!.stats!.kd.toFixed(2) }}</span>
                  <span class="stat-lbl">K/D Ratio</span>
                </div>
                <div class="stat-card">
                  <span class="stat-val">{{ user()!.stats!.winRate.toFixed(0) }}%</span>
                  <span class="stat-lbl">Win Rate</span>
                </div>
                <div class="stat-card">
                  <span class="stat-val">{{ user()!.stats!.headshot.toFixed(0) }}%</span>
                  <span class="stat-lbl">Headshot</span>
                </div>
                @if (user()!.stats!.topAgent) {
                  <div class="stat-card">
                    <span class="stat-val">{{ user()!.stats!.topAgent }}</span>
                    <span class="stat-lbl">Top Agente</span>
                  </div>
                }
              </div>
            </div>
          }

          <!-- FOTOS -->
          @if (user()!.photo1 || user()!.photo2 || user()!.photo3) {
            <div class="profile-section">
              <div class="section-tag">FOTOS</div>
              <div class="photos-grid">
                @if (user()!.photo1) {
                  <img [src]="user()!.photo1" class="photo-item" alt="foto 1" />
                }
                @if (user()!.photo2) {
                  <img [src]="user()!.photo2" class="photo-item" alt="foto 2" />
                }
                @if (user()!.photo3) {
                  <img [src]="user()!.photo3" class="photo-item" alt="foto 3" />
                }
              </div>
            </div>
          }

        } @else {
          <div class="empty-state">
            <p>Usuario no encontrado</p>
            <button class="btn-primary" (click)="goBack()">Volver</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .profile-page {
      min-height: 100vh;
      background: #0f1923;
      color: #ece8e1;
      position: relative;
    }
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
    .nav-logo { font-size: 1.2rem; font-weight: 900; letter-spacing: 2px; cursor: pointer; }
    .accent { color: #ff4655; }
    .btn-back {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      color: #ece8e1;
      padding: 0.5rem 1.25rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85rem;
      transition: all 0.2s;
    }
    .btn-back:hover { border-color: #ff4655; color: #ff4655; }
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
      opacity: 0.06;
      top: 0; right: 0;
    }
    .content {
      position: relative;
      z-index: 1;
      max-width: 800px;
      margin: 0 auto;
      padding: 3rem 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      margin-top: 4rem;
      opacity: 0.5;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .spinner {
      width: 40px; height: 40px;
      border: 3px solid rgba(255,70,85,0.2);
      border-top-color: #ff4655;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    .profile-hero {
      display: flex;
      align-items: center;
      gap: 2rem;
      background: #1a2634;
      border: 1px solid #1e2a36;
      border-radius: 12px;
      padding: 2rem;
      position: relative;
      overflow: hidden;
    }
    .hero-bg-line {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, #ff4655, #7b5ea7, #00b4d8);
    }
    .profile-avatar-wrapper { position: relative; flex-shrink: 0; }
    .profile-avatar {
      width: 90px; height: 90px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ff4655, #7b5ea7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2.5rem;
      font-weight: 900;
      color: white;
    }
    .profile-avatar-img {
      width: 90px; height: 90px;
      border-radius: 50%;
      object-fit: cover;
      object-position: top;
    }
    .avatar-ring {
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 2px solid rgba(255,70,85,0.3);
      animation: pulse 3s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 0.3; }
      50% { transform: scale(1.05); opacity: 0.6; }
    }
    .profile-hero-info { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
    .profile-hero-info h1 { font-size: 1.8rem; font-weight: 900; margin: 0; }
    .riot-id-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: rgba(255,70,85,0.1);
      border: 1px solid rgba(255,70,85,0.2);
      color: #ff4655;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 700;
      width: fit-content;
    }
    .rank-display { display: flex; align-items: center; gap: 0.5rem; }
    .rank-img { width: 28px; height: 28px; object-fit: contain; }
    .rank-name { font-size: 0.8rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; opacity: 0.6; }
    .agent-badge {
      display: inline-flex;
      align-items: center;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      width: fit-content;
    }
    .profile-section {
      background: #1a2634;
      border: 1px solid #1e2a36;
      border-radius: 12px;
      padding: 1.5rem 2rem;
    }
    .section-tag {
      font-size: 0.7rem;
      letter-spacing: 4px;
      color: #ff4655;
      font-weight: 700;
      margin-bottom: 1rem;
    }
    .bio-text {
      font-style: italic;
      opacity: 0.7;
      line-height: 1.6;
      font-size: 0.95rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 1rem;
    }
    .stat-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 8px;
      padding: 1rem;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .stat-val {
      font-size: 1.5rem;
      font-weight: 900;
      color: #ff4655;
    }
    .stat-lbl {
      font-size: 0.7rem;
      opacity: 0.4;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .photos-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
    .photo-item {
      width: 100%;
      aspect-ratio: 3/4;
      object-fit: cover;
      border-radius: 8px;
    }
    .empty-state {
      text-align: center;
      padding: 4rem;
      opacity: 0.5;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }
    .btn-primary {
      background: #ff4655;
      color: white;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 4px;
      font-weight: 700;
      cursor: pointer;
    }
    @media (max-width: 600px) {
      .profile-hero { flex-direction: column; text-align: center; }
      .content { padding: 1.5rem 1rem; }
    }
  `]
})
export class PublicProfileComponent implements OnInit {
  user = signal<User | null>(null);
  loading = signal(true);
  private readonly API = 'http://localhost:3000/api';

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

  constructor(private route: ActivatedRoute, private router: Router, private http: HttpClient) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.loading.set(false); return; }
    this.http.get<User>(`${this.API}/users/${id}`).subscribe({
      next: (user) => { this.user.set(user); this.loading.set(false); },
      error: () => { this.loading.set(false); }
    });
  }

  getRankIcon(rank: string): string { return this.rankIcons[rank] || ''; }
  onImgError(event: Event) { (event.target as HTMLImageElement).style.display = 'none'; }
  goBack() { this.router.navigate(['/feed']); }
}