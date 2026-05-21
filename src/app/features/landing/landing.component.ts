import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
    selector: 'app-landing',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="landing" #landing>

      <!-- NAVBAR -->
      <nav class="navbar" #navbar>
        <div class="nav-logo">
          <span class="logo-text">VALORANT<span class="logo-accent">MATE</span></span>
        </div>
        <div class="nav-actions">
          <button class="btn-ghost" (click)="goTo('/auth/login')">Iniciar sesión</button>
          <button class="btn-primary" (click)="goTo('/auth/register')">Comenzar</button>
        </div>
      </nav>

      <!-- HERO -->
      <section class="hero">
        <div class="hero-bg">
          <div class="grid-overlay"></div>
          <div class="glow glow-1"></div>
          <div class="glow glow-2"></div>
          <div class="glow glow-3"></div>
          <div class="particles">
            @for (p of particles; track p.id) {
              <div class="particle" [style]="p.style"></div>
            }
          </div>
        </div>

        <div class="hero-content" #heroContent>
          <div class="hero-badge animate-fade-up" style="animation-delay: 0.1s">
            <span class="badge-dot"></span>
            🎮 Para jugadores de Valorant
          </div>
          <h1 class="hero-title animate-fade-up" style="animation-delay: 0.2s">
            Encuentra tu<br/>
            <span class="title-accent glitch" data-text="EQUIPO IDEAL">EQUIPO IDEAL</span>
          </h1>
          <p class="hero-subtitle animate-fade-up" style="animation-delay: 0.3s">
            Conecta con jugadores de tu rango, encuentra compañeros de equipo
            y sube en el ranking juntos.
          </p>
          <div class="hero-actions animate-fade-up" style="animation-delay: 0.4s">
            <button class="btn-primary btn-large btn-glow" (click)="goTo('/auth/register')">
              <span>Encontrar equipo</span>
              <div class="btn-shine"></div>
            </button>
            <button class="btn-ghost btn-large" (click)="goTo('/auth/login')">
              Ya tengo cuenta
            </button>
          </div>

          <div class="hero-stats animate-fade-up" style="animation-delay: 0.5s">
            <div class="stat-item">
              <span class="stat-num" data-target="10000">0</span>
              <span class="stat-desc">Jugadores</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-num" data-target="5000">0</span>
              <span class="stat-desc">Matches</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-num" data-target="9">0</span>
              <span class="stat-desc">Rangos</span>
            </div>
          </div>
        </div>

        <div class="hero-visual animate-fade-left" style="animation-delay: 0.3s">
          <div class="card-preview">
            <div class="preview-card card-back">
              <div class="preview-rank">DIAMOND</div>
              <div class="preview-name">ShadowBlade</div>
            </div>
            <div class="preview-card card-front">
              <div class="preview-avatar-container">
                <img
                  src="https://media.valorant-api.com/agents/add6443a-41bd-e864-e9b2-9278f9c52e5e/displayicon.png"
                  alt="Jett"
                  class="agent-img"
                  (error)="onImgError($event)"
                />
                <div class="avatar-overlay"></div>
              </div>
              <div class="preview-info">
                <div class="preview-username">JettMain#TAG</div>
                <div class="preview-rank-badge">⬥ IMMORTAL</div>
                <div class="preview-agent">🎯 Jett</div>
                <div class="preview-stats">
                  <div class="ps-item"><span>2.4</span><small>K/D</small></div>
                  <div class="ps-item"><span>58%</span><small>Win</small></div>
                  <div class="ps-item"><span>34%</span><small>HS</small></div>
                </div>
              </div>
              <div class="preview-actions">
                <button class="pa-no">✕</button>
                <button class="pa-yes pulse">♥</button>
              </div>
            </div>
          </div>

          <div class="floating-badges">
            <div class="fb fb-1 animate-float">💬 ¡Match!</div>
            <div class="fb fb-2 animate-float-delay">🏆 Radiant</div>
            <div class="fb fb-3 animate-float">⚡ Online</div>
          </div>
        </div>
      </section>

      <!-- AGENTS BANNER -->
      <section class="agents-banner">
        <div class="banner-title">AGENTES DISPONIBLES</div>
        <div class="agents-track">
          <div class="agents-slide">
            @for (agent of agents; track agent.name) {
              <div class="agent-chip">
                <img [src]="agent.icon" [alt]="agent.name" (error)="onImgError($event)" />
                <span>{{ agent.name }}</span>
              </div>
            }
            @for (agent of agents; track agent.name + '_dup') {
              <div class="agent-chip">
                <img [src]="agent.icon" [alt]="agent.name" (error)="onImgError($event)" />
                <span>{{ agent.name }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- FEATURES -->
      <section class="features">
        <div class="features-header">
          <div class="section-tag">CÓMO FUNCIONA</div>
          <h2>Tres pasos para tu<br/><span class="title-accent">equipo perfecto</span></h2>
        </div>

        <div class="features-grid">
          @for (feature of features; track feature.title; let i = $index) {
            <div class="feature-card" [style.animation-delay]="(i * 0.1) + 's'">
              <div class="feature-number">0{{ i + 1 }}</div>
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.desc }}</p>
              <div class="feature-line"></div>
            </div>
          }
        </div>
      </section>

      <!-- RANKS -->
      <section class="ranks-section">
        <div class="section-tag">RANGOS</div>
        <h2>Desde <span class="title-accent">Hierro</span> hasta <span class="title-accent">Radiant</span></h2>
        <p>Encuentra jugadores exactamente de tu nivel</p>
        <div class="ranks-grid">
  @for (rank of ranks; track rank.name) {
    <div class="rank-card"
      (mouseenter)="onRankHover($event, rank.color)"
      (mouseleave)="onRankLeave($event)">
      <div class="rank-card-glow" [style.background]="rank.color"></div>
      <img [src]="rank.icon" [alt]="rank.name" class="rank-icon" (error)="onImgError($event)" />
      <span class="rank-name" [style.color]="rank.color">{{ rank.name }}</span>
    </div>
  }
</div>
      </section>

      <!-- CTA -->
      <section class="cta-section">
        <div class="cta-glow"></div>
        <div class="cta-grid-overlay"></div>
        <div class="section-tag">ÚNETE AHORA</div>
        <h2>¿Listo para encontrar<br/>tu <span class="title-accent">equipo ideal</span>?</h2>
        <p>Únete a miles de jugadores que ya están conectando en ValorantMate</p>
        <button class="btn-primary btn-large btn-glow" (click)="goTo('/auth/register')">
          <span>Crear cuenta gratis</span>
          <div class="btn-shine"></div>
        </button>
      </section>

      <!-- FOOTER -->
      <footer class="footer">
        <span class="logo-text">VALORANT<span class="logo-accent">MATE</span></span>
        <p>By JorByte Solutions</p>
      </footer>

    </div>
  `,
    styles: [`
    .landing {
      background: #0f1923;
      color: #ece8e1;
      min-height: 100vh;
      font-family: 'Segoe UI', sans-serif;
      overflow-x: hidden;
    }

    /* ANIMATIONS */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeLeft {
      from { opacity: 0; transform: translateX(50px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    @keyframes floatDelay {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-14px); }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,70,85,0.4); }
      50% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(255,70,85,0); }
    }
    @keyframes shine {
      from { left: -100%; }
      to { left: 200%; }
    }
    @keyframes scroll {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }
    @keyframes glowPulse {
      0%, 100% { opacity: 0.15; }
      50% { opacity: 0.25; }
    }
    @keyframes particleFloat {
      0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100px) rotate(720deg); opacity: 0; }
    }
    @keyframes glitch {
      0%, 100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
      20% { clip-path: inset(20% 0 60% 0); transform: translate(-3px, 2px); }
      40% { clip-path: inset(50% 0 30% 0); transform: translate(3px, -2px); }
      60% { clip-path: inset(80% 0 5% 0); transform: translate(-2px, 1px); }
      80% { clip-path: inset(10% 0 80% 0); transform: translate(2px, -1px); }
    }
    @keyframes countUp {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .animate-fade-up {
      opacity: 0;
      animation: fadeUp 0.7s ease forwards;
    }
    .animate-fade-left {
      opacity: 0;
      animation: fadeLeft 0.8s ease forwards;
    }
    .animate-float { animation: float 3s ease-in-out infinite; }
    .animate-float-delay { animation: floatDelay 4s ease-in-out infinite; }

    /* GLITCH */
    .glitch { position: relative; }
    .glitch::before,
    .glitch::after {
      content: attr(data-text);
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      color: #ff4655;
    }
    .glitch::before {
      animation: glitch 4s infinite;
      color: #7b5ea7;
      opacity: 0.6;
    }
    .glitch::after {
      animation: glitch 4s infinite reverse;
      color: #ff4655;
      opacity: 0.4;
    }

    /* NAVBAR */
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.25rem 4rem;
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 100;
      background: rgba(15, 25, 35, 0.85);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 70, 85, 0.2);
      animation: fadeUp 0.5s ease forwards;
    }
    .logo-text {
      font-size: 1.4rem;
      font-weight: 900;
      letter-spacing: 2px;
      color: #ece8e1;
    }
    .logo-accent { color: #ff4655; }
    .nav-actions { display: flex; gap: 0.75rem; align-items: center; }

    /* BUTTONS */
    .btn-primary {
      background: #ff4655;
      color: white;
      border: none;
      padding: 0.6rem 1.5rem;
      border-radius: 2px;
      font-weight: 700;
      font-size: 0.85rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.2s;
      clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
      position: relative;
      overflow: hidden;
    }
    .btn-primary:hover { background: #ff2233; transform: translateY(-2px); }
    .btn-glow { box-shadow: 0 0 20px rgba(255,70,85,0.4); }
    .btn-glow:hover { box-shadow: 0 0 40px rgba(255,70,85,0.6); }
    .btn-shine {
      position: absolute;
      top: 0; left: -100%;
      width: 60%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      animation: shine 2.5s infinite;
    }
    .btn-ghost {
      background: transparent;
      color: #ece8e1;
      border: 1px solid rgba(236, 232, 225, 0.3);
      padding: 0.6rem 1.5rem;
      border-radius: 2px;
      font-weight: 600;
      font-size: 0.85rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-ghost:hover { border-color: #ff4655; color: #ff4655; transform: translateY(-2px); }
    .btn-large { padding: 0.9rem 2.5rem; font-size: 1rem; }

    /* HERO */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 8rem 4rem 4rem;
      position: relative;
      overflow: hidden;
      gap: 4rem;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
    }
    .grid-overlay {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,70,85,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,70,85,0.05) 1px, transparent 1px);
      background-size: 50px 50px;
    }
    .glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      animation: glowPulse 4s ease-in-out infinite;
    }
    .glow-1 {
      width: 600px; height: 600px;
      background: #ff4655;
      opacity: 0.12;
      top: -200px; left: -100px;
    }
    .glow-2 {
      width: 400px; height: 400px;
      background: #7b5ea7;
      opacity: 0.1;
      bottom: -100px; right: 200px;
      animation-delay: 2s;
    }
    .glow-3 {
      width: 300px; height: 300px;
      background: #00b4d8;
      opacity: 0.07;
      top: 50%; right: 10%;
      animation-delay: 1s;
    }

    /* PARTICLES */
    .particles { position: absolute; inset: 0; overflow: hidden; }
    .particle {
      position: absolute;
      border-radius: 50%;
      animation: particleFloat linear infinite;
    }

    .hero-content {
      flex: 1;
      position: relative;
      z-index: 1;
      max-width: 580px;
    }
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255,70,85,0.1);
      border: 1px solid rgba(255,70,85,0.35);
      color: #ff4655;
      padding: 0.4rem 1rem;
      border-radius: 2px;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }
    .badge-dot {
      width: 6px; height: 6px;
      background: #ff4655;
      border-radius: 50%;
      animation: pulse 2s infinite;
      display: inline-block;
    }
    .hero-title {
      font-size: 4rem;
      font-weight: 900;
      line-height: 1.1;
      letter-spacing: -1px;
      margin-bottom: 1.5rem;
      text-transform: uppercase;
    }
    .title-accent { color: #ff4655; }
    .hero-subtitle {
      font-size: 1.1rem;
      opacity: 0.7;
      line-height: 1.6;
      margin-bottom: 2.5rem;
      max-width: 460px;
    }
    .hero-actions { display: flex; gap: 1rem; margin-bottom: 3rem; flex-wrap: wrap; }
    .hero-stats { display: flex; align-items: center; gap: 2rem; }
    .stat-item { text-align: center; }
    .stat-num {
      display: block;
      font-size: 1.75rem;
      font-weight: 900;
      color: #ff4655;
    }
    .stat-desc { font-size: 0.75rem; opacity: 0.5; text-transform: uppercase; letter-spacing: 1px; }
    .stat-divider { width: 1px; height: 40px; background: rgba(255,255,255,0.1); }

    /* HERO VISUAL */
    .hero-visual {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      z-index: 1;
    }
    .card-preview {
      position: relative;
      width: 320px;
      height: 460px;
    }
    .preview-card {
      position: absolute;
      width: 270px;
      border-radius: 8px;
      overflow: hidden;
      transition: transform 0.3s ease;
    }
    .card-back {
      background: #1a2634;
      border: 1px solid #383e47;
      top: 50px; left: 50px;
      height: 380px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 1.5rem;
      transform: rotate(6deg);
      opacity: 0.5;
      animation: float 6s ease-in-out infinite;
    }
    .card-back .preview-rank {
      font-size: 0.7rem;
      letter-spacing: 2px;
      color: #7b5ea7;
      font-weight: 700;
    }
    .card-back .preview-name {
      font-size: 1.2rem;
      font-weight: 700;
      color: #ece8e1;
    }
    .card-front {
      background: #1f2731;
      border: 1px solid #ff4655;
      top: 0; left: 0;
      box-shadow: 0 20px 60px rgba(255,70,85,0.3), 0 0 0 1px rgba(255,70,85,0.1);
      animation: float 5s ease-in-out infinite;
      animation-delay: 0.5s;
    }
    .preview-avatar-container {
      width: 100%;
      height: 180px;
      background: linear-gradient(135deg, #0f1923, #1a2634);
      position: relative;
      overflow: hidden;
    }
    .agent-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
    }
    .avatar-overlay {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      height: 60px;
      background: linear-gradient(transparent, #1f2731);
    }
    .preview-info { padding: 1rem; }
    .preview-username { font-weight: 700; font-size: 1.1rem; margin-bottom: 0.4rem; }
    .preview-rank-badge {
      display: inline-block;
      background: rgba(255,70,85,0.2);
      color: #ff4655;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.2rem 0.6rem;
      border-radius: 2px;
      letter-spacing: 1px;
      margin-bottom: 0.4rem;
    }
    .preview-agent { font-size: 0.85rem; opacity: 0.7; margin-bottom: 0.75rem; }
    .preview-stats {
      display: flex;
      gap: 1rem;
      padding-top: 0.75rem;
      border-top: 1px solid #383e47;
    }
    .ps-item { text-align: center; }
    .ps-item span { display: block; font-weight: 700; color: #ff4655; font-size: 1rem; }
    .ps-item small { font-size: 0.65rem; opacity: 0.5; text-transform: uppercase; }
    .preview-actions {
      display: flex;
      justify-content: center;
      gap: 1.5rem;
      padding: 1rem;
      border-top: 1px solid #383e47;
    }
    .pa-no, .pa-yes {
      width: 48px; height: 48px;
      border-radius: 50%;
      border: none;
      font-size: 1.2rem;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .pa-no { background: #383e47; color: #ece8e1; }
    .pa-no:hover { transform: scale(1.1) rotate(-10deg); }
    .pa-yes {
      background: #ff4655;
      color: white;
      animation: pulse 2s infinite;
    }
    .pa-yes:hover { transform: scale(1.1); }

    /* FLOATING BADGES */
    .floating-badges { position: absolute; width: 100%; height: 100%; top: 0; left: 0; pointer-events: none; }
    .fb {
      position: absolute;
      background: rgba(31,39,49,0.95);
      border: 1px solid rgba(255,70,85,0.3);
      color: #ece8e1;
      padding: 0.4rem 0.9rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      white-space: nowrap;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }
    .fb-1 { top: 10%; right: -10px; }
    .fb-2 { bottom: 25%; right: -20px; animation-delay: 1s; }
    .fb-3 { bottom: 10%; left: -10px; animation-delay: 0.5s; }

    /* AGENTS BANNER */
    .agents-banner {
      padding: 2rem 0;
      background: #111923;
      border-top: 1px solid rgba(255,70,85,0.15);
      border-bottom: 1px solid rgba(255,70,85,0.15);
      overflow: hidden;
    }
    .banner-title {
      text-align: center;
      font-size: 0.7rem;
      letter-spacing: 4px;
      color: #ff4655;
      font-weight: 700;
      margin-bottom: 1.5rem;
      opacity: 0.7;
    }
    .agents-track { overflow: hidden; }
    .agents-slide {
      display: flex;
      gap: 1.5rem;
      width: max-content;
      animation: scroll 30s linear infinite;
    }
    .agent-chip {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255,70,85,0.08);
      border: 1px solid rgba(255,70,85,0.2);
      padding: 0.4rem 1rem 0.4rem 0.4rem;
      border-radius: 20px;
      white-space: nowrap;
      transition: all 0.2s;
    }
    .agent-chip:hover {
      background: rgba(255,70,85,0.15);
      border-color: #ff4655;
    }
    .agent-chip img {
      width: 28px; height: 28px;
      border-radius: 50%;
      object-fit: cover;
      background: #1f2731;
    }
    .agent-chip span { font-size: 0.85rem; font-weight: 600; color: #ece8e1; }

    /* FEATURES */
    .features {
      padding: 7rem 4rem;
      background: #0f1923;
    }
    .section-tag {
      font-size: 0.7rem;
      letter-spacing: 4px;
      color: #ff4655;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 1rem;
    }
    .features-header {
      text-align: center;
      margin-bottom: 5rem;
    }
    .features-header h2 {
      font-size: 2.5rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 2px;
      line-height: 1.2;
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      max-width: 1100px;
      margin: 0 auto;
    }
    .feature-card {
      background: #111923;
      border: 1px solid #1e2a36;
      border-radius: 4px;
      padding: 2.5rem 2rem;
      position: relative;
      overflow: hidden;
      transition: all 0.3s;
      clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
    }
    .feature-card:hover {
      border-color: rgba(255,70,85,0.4);
      transform: translateY(-6px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }
    .feature-card:hover .feature-line { width: 100%; }
    .feature-number {
      font-size: 3rem;
      font-weight: 900;
      color: rgba(255,70,85,0.1);
      position: absolute;
      top: 1rem; right: 1.5rem;
      line-height: 1;
    }
    .feature-icon { font-size: 2.5rem; margin-bottom: 1rem; }
    .feature-card h3 {
      font-size: 1rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.75rem;
      color: #ece8e1;
    }
    .feature-card p { opacity: 0.55; line-height: 1.7; font-size: 0.9rem; }
    .feature-line {
      position: absolute;
      bottom: 0; left: 0;
      height: 2px;
      width: 0;
      background: linear-gradient(90deg, #ff4655, #7b5ea7);
      transition: width 0.4s ease;
    }

    /* RANKS */
    .ranks-section {
      padding: 7rem 4rem;
      text-align: center;
      background: #111923;
    }
    .ranks-section h2 {
      font-size: 2.5rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 0.75rem;
      line-height: 1.2;
    }
    .ranks-section > p { opacity: 0.5; margin-bottom: 3rem; }
    .ranks-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  max-width: 900px;
  margin: 0 auto;
}
.rank-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  padding: 1.5rem 1rem;
  background: #111923;
  border: 1px solid #1e2a36;
  border-radius: 4px;
  width: 90px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
}
.rank-card:hover {
  transform: translateY(-8px) scale(1.05);
  border-color: rgba(255,255,255,0.2);
}
.rank-card-glow {
  position: absolute;
  inset: 0;
  opacity: 0;
  filter: blur(30px);
  transition: opacity 0.3s;
  border-radius: 50%;
}
.rank-card:hover .rank-card-glow { opacity: 0.25; }
.rank-icon {
  width: 56px;
  height: 56px;
  object-fit: contain;
  filter: drop-shadow(0 0 8px currentColor);
  transition: transform 0.3s;
}
.rank-card:hover .rank-icon { transform: scale(1.15); }
.rank-name {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
}
    .rank-glow {
      position: absolute;
      inset: 0;
      opacity: 0;
      filter: blur(20px);
      transition: opacity 0.3s;
    }
    .rank-chip:hover .rank-glow { opacity: 0.2; }

    /* CTA */
    .cta-section {
      padding: 9rem 4rem;
      text-align: center;
      background: #0f1923;
      position: relative;
      overflow: hidden;
    }
    .cta-glow {
      position: absolute;
      width: 600px; height: 600px;
      background: #ff4655;
      border-radius: 50%;
      filter: blur(120px);
      opacity: 0.07;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      animation: glowPulse 3s ease-in-out infinite;
    }
    .cta-grid-overlay {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,70,85,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,70,85,0.03) 1px, transparent 1px);
      background-size: 40px 40px;
    }
    .cta-section h2 {
      font-size: 3rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 1rem;
      position: relative;
      line-height: 1.2;
    }
    .cta-section p {
      opacity: 0.6;
      margin-bottom: 2.5rem;
      font-size: 1rem;
      position: relative;
    }
    .cta-section .btn-primary { position: relative; }

    /* FOOTER */
    .footer {
      padding: 2rem 4rem;
      border-top: 1px solid #1e2a36;
      display: flex;
      justify-content: space-between;
      align-items: center;
      opacity: 0.4;
      font-size: 0.85rem;
    }

    @media (max-width: 900px) {
      .navbar { padding: 1rem 1.5rem; }
      .hero { flex-direction: column; padding: 7rem 1.5rem 3rem; gap: 3rem; }
      .hero-title { font-size: 2.5rem; }
      .hero-visual { display: none; }
      .features { padding: 4rem 1.5rem; }
      .features-grid { grid-template-columns: 1fr; }
      .ranks-section { padding: 4rem 1.5rem; }
      .cta-section { padding: 5rem 1.5rem; }
      .cta-section h2 { font-size: 2rem; }
      .footer { flex-direction: column; gap: 0.5rem; text-align: center; }
    }
  `]
})
export class LandingComponent implements AfterViewInit {

    particles = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        style: `
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      left: ${Math.random() * 100}%;
      background: ${Math.random() > 0.5 ? '#ff4655' : '#7b5ea7'};
      opacity: ${Math.random() * 0.5 + 0.2};
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 5}s;
    `
    }));

    agents = [
        { name: 'Jett', icon: 'https://media.valorant-api.com/agents/add6443a-41bd-e864-e9b2-9278f9c52e5e/displayicon.png' },
        { name: 'Sage', icon: 'https://media.valorant-api.com/agents/569fdd95-4d10-43ab-ca70-79becc718b46/displayicon.png' },
        { name: 'Reyna', icon: 'https://media.valorant-api.com/agents/a3bfb853-43b2-7238-a4f1-ad90e9e46bcc/displayicon.png' },
        { name: 'Omen', icon: 'https://media.valorant-api.com/agents/8e253930-4c05-31dd-1b6c-968525494517/displayicon.png' },
        { name: 'Phoenix', icon: 'https://media.valorant-api.com/agents/eb93336a-449b-9c1b-0a54-a891f7f27d18/displayicon.png' },
        { name: 'Raze', icon: 'https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/displayicon.png' },
        { name: 'Killjoy', icon: 'https://media.valorant-api.com/agents/1e58de9c-4950-5125-93e9-a0aee9f98746/displayicon.png' },
        { name: 'Cypher', icon: 'https://media.valorant-api.com/agents/117ed9e3-49f3-6512-3ccf-0cada7e3823b/displayicon.png' },
        { name: 'Sova', icon: 'https://media.valorant-api.com/agents/320b2a48-4d9b-a075-30f1-1f93a9b638fa/displayicon.png' },
        { name: 'Viper', icon: 'https://media.valorant-api.com/agents/707eab51-4836-f488-046a-cda6bf494859/displayicon.png' },
        { name: 'Brimstone', icon: 'https://media.valorant-api.com/agents/6f2a04ca-43e0-be17-7f36-b3908627744d/displayicon.png' },
        { name: 'Breach', icon: 'https://media.valorant-api.com/agents/5f8d3a7f-467b-97f3-062c-13acf203c006/displayicon.png' },
    ];

    features = [
        {
            icon: '👤',
            title: 'Crea tu perfil',
            desc: 'Conecta tu Riot ID, muestra tu rango, agente principal y estadísticas reales de tus partidas.'
        },
        {
            icon: '🃏',
            title: 'Descubre jugadores',
            desc: 'Navega perfiles de jugadores de tu rango. Dale like a los que te interesen o skippea los demás.'
        },
        {
            icon: '💬',
            title: 'Habla y juega',
            desc: 'Cuando hay match mutuo se abre un chat directo. Coordina estrategias y arma tu equipo.'
        }
    ];

    ranks = [
        { name: 'Hierro', color: '#8d8d8d', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/3/largeicon.png' },
        { name: 'Bronce', color: '#a0522d', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/6/largeicon.png' },
        { name: 'Plata', color: '#c0c0c0', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/9/largeicon.png' },
        { name: 'Oro', color: '#ffd700', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/12/largeicon.png' },
        { name: 'Platino', color: '#00b4d8', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/15/largeicon.png' },
        { name: 'Diamante', color: '#7b5ea7', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/18/largeicon.png' },
        { name: 'Ascendente', color: '#00b09b', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/21/largeicon.png' },
        { name: 'Inmortal', color: '#ff4655', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/24/largeicon.png' },
        { name: 'Radiante', color: '#fffad1', icon: 'https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/27/largeicon.png' },
    ];

    constructor(private router: Router) { }

    ngAfterViewInit() {
        this.animateCounters();
    }

    animateCounters() {
        const counters = document.querySelectorAll('.stat-num');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target') || '0');
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = target >= 1000
                    ? Math.floor(current / 1000) + 'K+'
                    : Math.floor(current).toString();
            }, 16);
        });
    }

    onRankHover(event: MouseEvent, color: string) {
        const el = event.currentTarget as HTMLElement;
        el.style.boxShadow = `0 0 20px ${color}40`;
        el.style.transform = 'translateY(-3px) scale(1.05)';
    }

    onRankLeave(event: MouseEvent) {
        const el = event.currentTarget as HTMLElement;
        el.style.boxShadow = '';
        el.style.transform = '';
    }

    onImgError(event: Event) {
        const img = event.target as HTMLImageElement;
        img.style.display = 'none';
    }

    goTo(path: string) {
        this.router.navigate([path]);
    }
}