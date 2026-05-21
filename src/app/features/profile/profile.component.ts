import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UsersService } from '../../core/services/users.service';
import { UploadService } from '../../core/services/upload.service';
import { User, Rank } from '../../core/models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="profile-page">

      <!-- NAVBAR -->
      <nav class="navbar">
        <div class="nav-logo" (click)="goTo('/')">
          VALORANT<span class="accent">MATE</span>
        </div>
        <div class="nav-links">
          <button class="nav-btn" (click)="goTo('/discover')">🃏 Discover</button>
          <button class="nav-btn" (click)="goTo('/feed')">📰 Feed</button>
          <button class="nav-btn" (click)="goTo('/matches')">💬 Matches</button>
          <button class="nav-btn active">👤 Perfil</button>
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
            <div class="spinner"></div>
            <p>Cargando perfil...</p>
          </div>
        } @else {

          <!-- HERO PERFIL -->
<div class="profile-hero">
  <div class="hero-bg-line"></div>
  <div class="profile-avatar-wrapper">
    @if (photoSlots[0].url || photoSlots[0].preview) {
      <img
        [src]="photoSlots[0].url || photoSlots[0].preview"
        class="profile-avatar profile-avatar-img"
        alt="avatar"
      />
    } @else {
      <div class="profile-avatar">
        {{ user().username ? user().username!.charAt(0).toUpperCase() : '?' }}
      </div>
    }
    <div class="avatar-ring"></div>
  </div>
  <div class="profile-hero-info">
    <h1>{{ user().username }}</h1>
    <p class="profile-email">{{ user().email }}</p>
    @if (user().riotId) {
      <div class="riot-id-badge">
        <span>⚡</span> {{ user().riotId }}
      </div>
    }
    @if (user().rank) {
      <div class="rank-display">
        <img
          [src]="getRankIcon(user().rank)"
          [alt]="user().rank"
          class="rank-img"
          (error)="onImgError($event)"
        />
        <span class="rank-name">{{ user().rank }}</span>
      </div>
    }
  </div>
  <button class="logout-btn" (click)="logout()">Cerrar sesión</button>
</div>

          <!-- FOTOS -->
          <div class="profile-form" style="margin-bottom: 1.5rem;">
            <div class="section-tag">FOTOS DE PERFIL</div>
            <p class="photos-hint">Sube hasta 3 fotos para mostrar en tu perfil</p>
            <div class="photos-grid">
              @for (slot of photoSlots; track slot.index) {
                <div class="photo-slot" (click)="triggerUpload(slot.index)">
                  @if (slot.preview || slot.url) {
                    <img [src]="slot.preview || slot.url" [alt]="'Foto ' + (slot.index + 1)" class="photo-preview" />
                    <div class="photo-overlay">
                      <button class="photo-delete" (click)="deletePhoto($event, slot.index)">✕</button>
                      <span>Cambiar</span>
                    </div>
                  } @else {
                    <div class="photo-empty">
                      <span class="photo-plus">+</span>
                      <span>Foto {{ slot.index + 1 }}</span>
                    </div>
                  }
                  @if (slot.uploading) {
                    <div class="photo-uploading">
                      <div class="upload-spinner"></div>
                    </div>
                  }
                  <input
                    type="file"
                    accept="image/*"
                    [id]="'photo-input-' + slot.index"
                    style="display: none"
                    (change)="onPhotoSelected($event, slot.index)"
                  />
                </div>
              }
            </div>
          </div>

          <!-- FORM -->
          <div class="profile-form">
            <div class="form-section">
              <div class="section-tag">INFORMACIÓN DE JUEGO</div>

              <div class="form-grid">
                <div class="form-group">
                  <label>Riot ID</label>
                  <div class="input-wrapper" [class.focused]="focusRiot">
                    <span class="input-prefix">⚡</span>
                    <input
                      type="text"
                      placeholder="TuNombre#TAG"
                      [(ngModel)]="form.riotId"
                      (focus)="focusRiot = true"
                      (blur)="focusRiot = false"
                    />
                    <div class="input-line"></div>
                  </div>
                </div>

                <div class="form-group">
                  <label>Agente principal</label>
                  <div class="input-wrapper" [class.focused]="focusAgent">
                    <span class="input-prefix">🎯</span>
                    <input
                      type="text"
                      placeholder="Jett, Sage, Omen..."
                      [(ngModel)]="form.mainAgent"
                      (focus)="focusAgent = true"
                      (blur)="focusAgent = false"
                    />
                    <div class="input-line"></div>
                  </div>
                </div>
              </div>

              <div class="form-group full">
                <label>Rango actual</label>
                <div class="rank-selector">
                  @for (rank of ranks; track rank.name) {
                    <div
                      class="rank-option"
                      [class.selected]="form.rank === rank.name"
                      (click)="form.rank = rank.name"
                      [style.border-color]="form.rank === rank.name ? rank.color : 'transparent'"
                      [style.background]="form.rank === rank.name ? rank.color + '20' : 'rgba(255,255,255,0.03)'"
                    >
                      <img [src]="rank.icon" [alt]="rank.name" (error)="onImgError($event)" />
                      <span [style.color]="form.rank === rank.name ? rank.color : ''">{{ rank.name }}</span>
                    </div>
                  }
                </div>
              </div>

              <div class="form-group full">
                <label>Bio</label>
                <div class="textarea-wrapper" [class.focused]="focusBio">
                  <textarea
                    placeholder="Cuéntanos sobre tu estilo de juego, rol favorito, horarios..."
                    [(ngModel)]="form.bio"
                    rows="3"
                    (focus)="focusBio = true"
                    (blur)="focusBio = false"
                  ></textarea>
                  <div class="input-line"></div>
                </div>
              </div>

            </div>

            @if (saved()) {
              <div class="success-banner">
                <span>✅</span> Perfil actualizado correctamente
              </div>
            }

            <button class="save-btn" (click)="saveProfile()" [disabled]="saving()">
              <span>{{ saving() ? 'Guardando...' : 'Guardar cambios' }}</span>
              <div class="btn-shine"></div>
              @if (saving()) {
                <div class="btn-spinner"></div>
              }
            </button>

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
      overflow-x: hidden;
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
      margin-bottom: 2rem;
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
      width: 80px; height: 80px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ff4655, #7b5ea7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2.2rem;
      font-weight: 900;
      color: white;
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
    .profile-hero-info { flex: 1; }
    .profile-hero-info h1 { font-size: 1.8rem; font-weight: 900; margin-bottom: 0.25rem; }
    .profile-email { opacity: 0.4; font-size: 0.85rem; margin-bottom: 0.75rem; }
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
      margin-bottom: 0.5rem;
    }
    .rank-display { display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem; }
    .rank-img { width: 28px; height: 28px; object-fit: contain; }
    .rank-name { font-size: 0.8rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; opacity: 0.6; }
    .logout-btn {
      background: transparent;
      border: 1px solid rgba(255,255,255,0.1);
      color: #ece8e1;
      padding: 0.5rem 1.25rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85rem;
      opacity: 0.5;
      transition: all 0.2s;
      flex-shrink: 0;
    }
    .logout-btn:hover { opacity: 1; border-color: #ff4655; color: #ff4655; }
    .profile-form {
      background: #1a2634;
      border: 1px solid #1e2a36;
      border-radius: 12px;
      padding: 2rem;
    }
    .section-tag {
      font-size: 0.7rem;
      letter-spacing: 4px;
      color: #ff4655;
      font-weight: 700;
      margin-bottom: 1.5rem;
    }

    /* FOTOS */
    .photos-hint { font-size: 0.85rem; opacity: 0.4; margin-bottom: 1.25rem; margin-top: -0.75rem; }
    .photos-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
    .photo-slot {
      aspect-ratio: 3/4;
      border-radius: 8px;
      border: 1px dashed rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.02);
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: all 0.2s;
    }
    .photo-slot:hover { border-color: rgba(255,70,85,0.4); background: rgba(255,70,85,0.05); }
    .photo-empty {
      width: 100%; height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      opacity: 0.3;
    }
    .photo-plus { font-size: 2rem; line-height: 1; }
    .photo-empty span:last-child { font-size: 0.75rem; font-weight: 600; letter-spacing: 1px; }
    .photo-preview { width: 100%; height: 100%; object-fit: cover; }
    .photo-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      opacity: 0;
      transition: opacity 0.2s;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .photo-slot:hover .photo-overlay { opacity: 1; }
    .photo-delete {
      background: #ff4655;
      border: none;
      color: white;
      width: 28px; height: 28px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 0.8rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .photo-uploading {
      position: absolute;
      inset: 0;
      background: rgba(0,0,0,0.6);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    @keyframes spin2 { to { transform: rotate(360deg); } }
    .upload-spinner {
      width: 32px; height: 32px;
      border: 3px solid rgba(255,70,85,0.3);
      border-top-color: #ff4655;
      border-radius: 50%;
      animation: spin2 0.8s linear infinite;
    }

    .form-section { display: flex; flex-direction: column; }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
      margin-bottom: 1.25rem;
    }
    .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .form-group.full { margin-bottom: 1.25rem; }
    label { font-size: 0.8rem; opacity: 0.5; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }
    .input-wrapper {
      display: flex;
      align-items: center;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 4px;
      position: relative;
      overflow: hidden;
      transition: border-color 0.3s;
    }
    .input-wrapper.focused { border-color: rgba(255,70,85,0.4); }
    .input-prefix { padding: 0 0.75rem; opacity: 0.4; font-size: 0.9rem; flex-shrink: 0; }
    .input-wrapper input {
      flex: 1;
      padding: 0.85rem 0.75rem 0.85rem 0;
      background: transparent;
      border: none;
      color: #ece8e1;
      font-size: 0.9rem;
      outline: none;
    }
    .input-wrapper input::placeholder { opacity: 0.3; }
    .textarea-wrapper {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 4px;
      position: relative;
      overflow: hidden;
      transition: border-color 0.3s;
    }
    .textarea-wrapper.focused { border-color: rgba(255,70,85,0.4); }
    .textarea-wrapper textarea {
      width: 100%;
      padding: 0.85rem 1rem;
      background: transparent;
      border: none;
      color: #ece8e1;
      font-size: 0.9rem;
      outline: none;
      resize: vertical;
      font-family: inherit;
      box-sizing: border-box;
      min-height: 90px;
    }
    .textarea-wrapper textarea::placeholder { opacity: 0.3; }
    .input-line {
      position: absolute;
      bottom: 0; left: 0;
      height: 2px;
      width: 0;
      background: linear-gradient(90deg, #ff4655, #7b5ea7);
      transition: width 0.3s;
    }
    .input-wrapper.focused .input-line,
    .textarea-wrapper.focused .input-line { width: 100%; }
    .rank-selector { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .rank-option {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.3rem;
      padding: 0.6rem 0.75rem;
      border-radius: 6px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s;
      min-width: 64px;
    }
    .rank-option:hover { background: rgba(255,255,255,0.05) !important; }
    .rank-option img { width: 32px; height: 32px; object-fit: contain; }
    .rank-option span { font-size: 0.6rem; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; opacity: 0.6; }
    .rank-option.selected span { opacity: 1; }
    .success-banner {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(0,176,155,0.1);
      border: 1px solid rgba(0,176,155,0.3);
      color: #00b09b;
      padding: 0.75rem 1rem;
      border-radius: 4px;
      font-size: 0.9rem;
      margin-bottom: 1rem;
    }
    .save-btn {
      width: 100%;
      padding: 1rem;
      background: #ff4655;
      color: white;
      border: none;
      border-radius: 2px;
      font-size: 1rem;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
      transition: all 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }
    .save-btn:hover:not(:disabled) {
      background: #ff2233;
      box-shadow: 0 0 30px rgba(255,70,85,0.4);
      transform: translateY(-2px);
    }
    .save-btn:disabled { opacity: 0.6; cursor: not-allowed; }
    @keyframes shine { from { left: -100%; } to { left: 200%; } }
    .btn-shine {
      position: absolute;
      top: 0; left: -100%;
      width: 60%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
      animation: shine 2.5s infinite;
    }
      .profile-avatar-img {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      object-fit: cover;
      object-position: top;
    }
    .btn-spinner {
      width: 18px; height: 18px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @media (max-width: 600px) {
      .profile-hero { flex-direction: column; text-align: center; }
      .form-grid { grid-template-columns: 1fr; }
      .rank-selector { justify-content: center; }
      .content { padding: 1.5rem 1rem; }
    }
  `]
})
export class ProfileComponent implements OnInit {
  user = signal<User>({} as User);
  loading = signal(true);
  saving = signal(false);
  saved = signal(false);
  focusRiot = false;
  focusAgent = false;
  focusBio = false;

  photoSlots: { index: number; url: string; preview: string; uploading: boolean }[] = [
    { index: 0, url: '', preview: '', uploading: false },
    { index: 1, url: '', preview: '', uploading: false },
    { index: 2, url: '', preview: '', uploading: false },
  ];

  ranks = [
    { name: 'IRON' as Rank, color: '#8d8d8d', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/3/largeicon.png' },
    { name: 'BRONZE' as Rank, color: '#a0522d', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/6/largeicon.png' },
    { name: 'SILVER' as Rank, color: '#c0c0c0', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/9/largeicon.png' },
    { name: 'GOLD' as Rank, color: '#ffd700', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/12/largeicon.png' },
    { name: 'PLATINUM' as Rank, color: '#00b4d8', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/15/largeicon.png' },
    { name: 'DIAMOND' as Rank, color: '#7b5ea7', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/18/largeicon.png' },
    { name: 'ASCENDANT' as Rank, color: '#00b09b', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/21/largeicon.png' },
    { name: 'IMMORTAL' as Rank, color: '#ff4655', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/24/largeicon.png' },
    { name: 'RADIANT' as Rank, color: '#fffad1', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/27/largeicon.png' },
  ];

  form = {
    riotId: '',
    rank: 'IRON' as Rank,
    mainAgent: '',
    bio: '',
  };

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
    private authService: AuthService,
    private usersService: UsersService,
    private uploadService: UploadService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.loadProfile().subscribe({
      next: (user) => {
        this.user.set(user);
        this.form.riotId = user.riotId || '';
        this.form.rank = user.rank || 'IRON';
        this.form.mainAgent = user.mainAgent || '';
        this.form.bio = user.bio || '';
        this.photoSlots[0].url = user.photo1 || '';
        this.photoSlots[1].url = user.photo2 || '';
        this.photoSlots[2].url = user.photo3 || '';
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  saveProfile() {
    this.saving.set(true);
    this.usersService.updateProfile(this.form).subscribe({
      next: (user) => {
        this.user.set(user);
        this.saving.set(false);
        this.saved.set(true);
        setTimeout(() => this.saved.set(false), 3000);
      },
      error: () => this.saving.set(false)
    });
  }

  triggerUpload(index: number) {
    const input = document.getElementById(`photo-input-${index}`) as HTMLInputElement;
    input?.click();
  }

  async onPhotoSelected(event: Event, index: number) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      this.photoSlots[index].preview = e.target?.result as string;
    };
    reader.readAsDataURL(file);

    this.photoSlots[index].uploading = true;
    try {
      const url = await this.uploadService.uploadPhoto(file, this.user().id, index);
      this.photoSlots[index].url = url;
      this.photoSlots[index].preview = '';
      const photoData: any = {};
      photoData[`photo${index + 1}`] = url;
      this.usersService.updateProfile(photoData).subscribe();
    } catch (err) {
      console.error('Error subiendo foto:', err);
      this.photoSlots[index].preview = '';
    } finally {
      this.photoSlots[index].uploading = false;
    }
  }

  async deletePhoto(event: Event, index: number) {
    event.stopPropagation();
    const url = this.photoSlots[index].url;
    if (url) await this.uploadService.deletePhoto(url);
    this.photoSlots[index].url = '';
    this.photoSlots[index].preview = '';
    const photoData: any = {};
    photoData[`photo${index + 1}`] = null;
    this.usersService.updateProfile(photoData).subscribe();
  }

  getRankIcon(rank: string): string { return this.rankIcons[rank] || ''; }
  logout() { this.authService.logout(); }
  goTo(path: string) { this.router.navigate([path]); }
  onImgError(event: Event) { (event.target as HTMLImageElement).style.display = 'none'; }
}