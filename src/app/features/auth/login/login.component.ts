import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">

      <!-- FONDO ANIMADO -->
      <div class="bg">
        <div class="bg-grid"></div>
        <div class="bg-glow glow-1"></div>
        <div class="bg-glow glow-2"></div>
        <div class="particles">
          @for (p of particles; track p.id) {
            <div class="particle" [style]="p.style"></div>
          }
        </div>
      </div>

      <!-- PANEL IZQUIERDO -->
      <div class="left-panel">
        <div class="left-content">
          <div class="brand" (click)="goHome()">
            VALORANT<span class="accent">MATE</span>
          </div>
          <h2 class="left-title">
            Tu próximo<br/>
            <span class="accent">equipo</span><br/>
            te espera
          </h2>
          <p class="left-sub">Conecta con jugadores de tu rango y sube juntos</p>

          <div class="agent-showcase">
            @for (agent of agents; track agent.name; let i = $index) {
              <div class="agent-float" [style.animation-delay]="(i * 0.4) + 's'">
                <img [src]="agent.icon" [alt]="agent.name" (error)="onImgError($event)" />
              </div>
            }
          </div>
        </div>
      </div>

      <!-- PANEL DERECHO -->
      <div class="right-panel">
        <div class="form-card">
          <div class="form-header">
            <h1>Bienvenido</h1>
            <p>Inicia sesión para continuar</p>
          </div>

          <form (ngSubmit)="onSubmit()" class="form">

            <div class="input-group" [class.focused]="focusEmail" [class.has-value]="email">
              <div class="input-icon">✉</div>
              <input
                type="email"
                placeholder="Email"
                [(ngModel)]="email"
                name="email"
                required
                (focus)="focusEmail = true"
                (blur)="focusEmail = false"
              />
              <div class="input-line"></div>
            </div>

            <div class="input-group" [class.focused]="focusPass" [class.has-value]="password">
              <div class="input-icon">🔒</div>
              <input
                [type]="showPassword ? 'text' : 'password'"
                placeholder="Contraseña"
                [(ngModel)]="password"
                name="password"
                required
                (focus)="focusPass = true"
                (blur)="focusPass = false"
              />
              <button type="button" class="toggle-pass" (click)="showPassword = !showPassword">
                {{ showPassword ? '🙈' : '👁' }}
              </button>
              <div class="input-line"></div>
            </div>

            @if (error()) {
              <div class="error-box">
                <span>⚠</span> {{ error() }}
              </div>
            }

            <button type="submit" class="submit-btn" [class.loading]="loading()" [disabled]="loading()">
              <span class="btn-text">{{ loading() ? 'Entrando...' : 'Iniciar sesión' }}</span>
              <div class="btn-shine"></div>
              @if (loading()) {
                <div class="spinner"></div>
              }
            </button>

          </form>

          <div class="form-footer">
            <p>¿No tienes cuenta? <a routerLink="/auth/register">Regístrate gratis</a></p>
          </div>

          <div class="form-divider">
            <span>o continúa con</span>
          </div>

          <div class="riot-btn" (click)="goTo('/auth/register')">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Riot_Games_logo.svg/240px-Riot_Games_logo.svg.png"
              alt="Riot" (error)="onImgError($event)" />
            <span>Riot Games</span>
          </div>

        </div>
      </div>

    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      display: flex;
      background: #0f1923;
      color: #ece8e1;
      position: relative;
      overflow: hidden;
    }

    /* BG */
    .bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
    .bg-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(255,70,85,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,70,85,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
    }
    .bg-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
    }
    .glow-1 {
      width: 500px; height: 500px;
      background: #ff4655; opacity: 0.08;
      top: -200px; left: -100px;
    }
    .glow-2 {
      width: 400px; height: 400px;
      background: #7b5ea7; opacity: 0.07;
      bottom: -100px; right: -100px;
    }

    @keyframes particleFloat {
      0% { transform: translateY(100vh); opacity: 0; }
      10% { opacity: 0.6; }
      90% { opacity: 0.6; }
      100% { transform: translateY(-100px); opacity: 0; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-15px) rotate(5deg); }
    }
    @keyframes shine {
      from { left: -100%; }
      to { left: 200%; }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
    }

    .particles { position: absolute; inset: 0; overflow: hidden; }
    .particle {
      position: absolute;
      border-radius: 50%;
      animation: particleFloat linear infinite;
    }

    /* LEFT PANEL */
    .left-panel {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem;
      position: relative;
      z-index: 1;
      border-right: 1px solid rgba(255,70,85,0.1);
    }
    .left-content { max-width: 400px; }
    .brand {
      font-size: 1.3rem;
      font-weight: 900;
      letter-spacing: 3px;
      color: #ece8e1;
      margin-bottom: 3rem;
      cursor: pointer;
      display: inline-block;
    }
    .accent { color: #ff4655; }
    .left-title {
      font-size: 3.5rem;
      font-weight: 900;
      line-height: 1.1;
      text-transform: uppercase;
      letter-spacing: -1px;
      margin-bottom: 1rem;
      animation: fadeUp 0.8s ease forwards;
    }
    .left-sub {
      opacity: 0.5;
      font-size: 1rem;
      line-height: 1.6;
      margin-bottom: 3rem;
      animation: fadeUp 0.8s ease 0.2s forwards;
      opacity: 0;
    }
    .agent-showcase {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .agent-float {
      width: 56px; height: 56px;
      border-radius: 50%;
      background: rgba(255,70,85,0.1);
      border: 1px solid rgba(255,70,85,0.2);
      overflow: hidden;
      animation: float 4s ease-in-out infinite;
    }
    .agent-float img {
      width: 100%; height: 100%;
      object-fit: cover;
    }

    /* RIGHT PANEL */
    .right-panel {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem;
      position: relative;
      z-index: 1;
    }
    .form-card {
      width: 100%;
      max-width: 420px;
      animation: slideIn 0.6s ease forwards;
    }
    .form-header { margin-bottom: 2.5rem; }
    .form-header h1 {
      font-size: 2.2rem;
      font-weight: 900;
      margin-bottom: 0.4rem;
    }
    .form-header p { opacity: 0.5; font-size: 0.95rem; }

    /* INPUTS */
    .form { display: flex; flex-direction: column; gap: 1.25rem; }
    .input-group {
      position: relative;
      display: flex;
      align-items: center;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 4px;
      transition: all 0.3s;
      overflow: hidden;
    }
    .input-group.focused {
      border-color: rgba(255,70,85,0.5);
      background: rgba(255,70,85,0.05);
    }
    .input-icon {
      padding: 0 0.75rem 0 1rem;
      font-size: 0.9rem;
      opacity: 0.4;
      flex-shrink: 0;
    }
    .input-group input {
      flex: 1;
      padding: 1rem 0.75rem;
      background: transparent;
      border: none;
      color: #ece8e1;
      font-size: 0.95rem;
      outline: none;
    }
    .input-group input::placeholder { opacity: 0.35; }
    .input-line {
      position: absolute;
      bottom: 0; left: 0;
      height: 2px;
      width: 0;
      background: linear-gradient(90deg, #ff4655, #7b5ea7);
      transition: width 0.3s;
    }
    .input-group.focused .input-line { width: 100%; }
    .toggle-pass {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0 1rem;
      font-size: 1rem;
      opacity: 0.5;
      transition: opacity 0.2s;
    }
    .toggle-pass:hover { opacity: 1; }

    /* ERROR */
    .error-box {
      background: rgba(255,70,85,0.1);
      border: 1px solid rgba(255,70,85,0.3);
      color: #ff4655;
      padding: 0.75rem 1rem;
      border-radius: 4px;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* SUBMIT */
    .submit-btn {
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
      margin-top: 0.5rem;
    }
    .submit-btn:hover:not(:disabled) {
      background: #ff2233;
      box-shadow: 0 0 30px rgba(255,70,85,0.5);
      transform: translateY(-2px);
    }
    .submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
    .btn-shine {
      position: absolute;
      top: 0; left: -100%;
      width: 60%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
      animation: shine 2.5s infinite;
    }
    .spinner {
      width: 18px; height: 18px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    /* FOOTER */
    .form-footer {
      text-align: center;
      margin-top: 1.5rem;
      font-size: 0.9rem;
      opacity: 0.6;
    }
    .form-footer a { color: #ff4655; text-decoration: none; font-weight: 600; }
    .form-footer a:hover { text-decoration: underline; }
    .form-divider {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin: 1.5rem 0;
      opacity: 0.3;
      font-size: 0.8rem;
    }
    .form-divider::before, .form-divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: rgba(255,255,255,0.2);
    }

    /* RIOT BTN */
    .riot-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 0.9rem;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
      font-weight: 600;
      font-size: 0.9rem;
    }
    .riot-btn:hover {
      background: rgba(255,255,255,0.07);
      border-color: rgba(255,255,255,0.2);
    }
    .riot-btn img {
      width: 20px; height: 20px;
      object-fit: contain;
      filter: invert(1);
    }

    @media (max-width: 768px) {
      .left-panel { display: none; }
      .right-panel { padding: 2rem 1.5rem; }
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  showPassword = false;
  focusEmail = false;
  focusPass = false;
  loading = signal(false);
  error = signal('');

  particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    style: `
      width: ${Math.random() * 3 + 2}px;
      height: ${Math.random() * 3 + 2}px;
      left: ${Math.random() * 100}%;
      background: ${Math.random() > 0.5 ? '#ff4655' : '#7b5ea7'};
      opacity: ${Math.random() * 0.4 + 0.1};
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 5}s;
    `
  }));

  agents = [
    { name: 'Jett', icon: 'https://media.valorant-api.com/agents/add6443a-41bd-e864-e9b2-9278f9c52e5e/displayicon.png' },
    { name: 'Sage', icon: 'https://media.valorant-api.com/agents/569fdd95-4d10-43ab-ca70-79becc718b46/displayicon.png' },
    { name: 'Reyna', icon: 'https://media.valorant-api.com/agents/a3bfb853-43b2-7238-a4f1-ad90e9e46bcc/displayicon.png' },
    { name: 'Omen', icon: 'https://media.valorant-api.com/agents/8e253930-4c05-31dd-1b6c-968525494517/displayicon.png' },
    { name: 'Raze', icon: 'https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/displayicon.png' },
  ];

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.email || !this.password) {
      this.error.set('Por favor completa todos los campos');
      return;
    }
    this.loading.set(true);
    this.error.set('');

    this.authService.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/discover']),
      error: () => {
        this.error.set('Email o contraseña incorrectos');
        this.loading.set(false);
      }
    });
  }

  goTo(path: string) { this.router.navigate([path]); }
  goHome() { this.router.navigate(['/']); }
  onImgError(event: Event) {
    (event.target as HTMLImageElement).style.display = 'none';
  }
}