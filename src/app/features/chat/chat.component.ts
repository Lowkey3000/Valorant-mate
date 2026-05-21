import { Component, signal, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ChatService } from '../../core/services/chat.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="chat-page">

      <!-- NAVBAR -->
      <nav class="navbar">
        <div class="nav-left">
          <button class="back-btn" (click)="goBack()">← Matches</button>
          <div class="chat-user-info">
            <div class="chat-avatar">💬</div>
            <div>
              <div class="chat-title">Chat</div>
              <div class="chat-status">
                <span class="status-dot"></span> En línea
              </div>
            </div>
          </div>
        </div>
        <div class="nav-logo" (click)="goTo('/')">
          VALORANT<span class="accent">MATE</span>
        </div>
      </nav>

      <!-- BG -->
      <div class="bg">
        <div class="bg-grid"></div>
      </div>

      <!-- MESSAGES -->
      <div class="messages-area" #messagesArea>
        @if (loading()) {
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Cargando mensajes...</p>
          </div>
        } @else if (chatService.messages().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">👋</div>
            <p>¡Di hola a tu nuevo compañero de equipo!</p>
          </div>
        } @else {
          <div class="messages-list">
            @for (message of chatService.messages(); track message.id; let i = $index) {
              <div class="message-wrapper" [class.own]="message.senderId === currentUserId">
                @if (message.senderId !== currentUserId) {
                  <div class="msg-avatar">
                    {{ message.sender.username ? message.sender.username!.charAt(0).toUpperCase() : '?' }}
                  </div>
                }
                <div class="message-group">
                  @if (message.senderId !== currentUserId && (i === 0 || chatService.messages()[i-1]?.senderId !== message.senderId)) {
                    <div class="msg-sender">{{ message.sender.username }}</div>
                  }
                  <div class="bubble">
                    {{ message.content }}
                    <span class="msg-time">{{ formatTime(message.createdAt) }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      </div>

      <!-- INPUT -->
      <div class="input-area">
        <div class="input-wrapper" [class.focused]="inputFocused">
          <input
            type="text"
            placeholder="Escribe un mensaje..."
            [(ngModel)]="newMessage"
            (keyup.enter)="sendMessage()"
            (focus)="inputFocused = true"
            (blur)="inputFocused = false"
          />
          <div class="input-line"></div>
        </div>
        <button class="send-btn" (click)="sendMessage()" [disabled]="!newMessage.trim()">
          <span>➤</span>
        </button>
      </div>

    </div>
  `,
  styles: [`
    .chat-page {
      height: 100vh;
      background: #0f1923;
      color: #ece8e1;
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
    }

    /* NAVBAR */
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: rgba(15,25,35,0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255,70,85,0.15);
      flex-shrink: 0;
      z-index: 10;
    }
    .nav-left { display: flex; align-items: center; gap: 1rem; }
    .back-btn {
      background: transparent;
      border: 1px solid rgba(255,70,85,0.2);
      color: #ff4655;
      padding: 0.4rem 0.9rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85rem;
      font-weight: 600;
      transition: all 0.2s;
    }
    .back-btn:hover { background: rgba(255,70,85,0.1); }
    .chat-user-info { display: flex; align-items: center; gap: 0.75rem; }
    .chat-avatar {
      width: 38px; height: 38px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ff4655, #7b5ea7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
    }
    .chat-title { font-weight: 700; font-size: 0.95rem; }
    .chat-status {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.75rem;
      opacity: 0.5;
    }
    .status-dot {
      width: 6px; height: 6px;
      background: #00b09b;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }
    .nav-logo {
      font-size: 1.1rem;
      font-weight: 900;
      letter-spacing: 2px;
      cursor: pointer;
    }
    .accent { color: #ff4655; }

    /* BG */
    .bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
    .bg-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(255,70,85,0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,70,85,0.02) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    /* MESSAGES */
    .messages-area {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem;
      position: relative;
      z-index: 1;
    }
    .messages-area::-webkit-scrollbar { width: 4px; }
    .messages-area::-webkit-scrollbar-track { background: transparent; }
    .messages-area::-webkit-scrollbar-thumb { background: rgba(255,70,85,0.2); border-radius: 2px; }

    .loading-state, .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      gap: 1rem;
      opacity: 0.5;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .spinner {
      width: 32px; height: 32px;
      border: 2px solid rgba(255,70,85,0.2);
      border-top-color: #ff4655;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    .empty-icon { font-size: 3rem; }

    /* MESSAGES LIST */
    .messages-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .message-wrapper {
      display: flex;
      align-items: flex-end;
      gap: 0.6rem;
      max-width: 70%;
      animation: fadeUp 0.3s ease forwards;
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .message-wrapper.own {
      align-self: flex-end;
      flex-direction: row-reverse;
    }
    .msg-avatar {
      width: 30px; height: 30px;
      border-radius: 50%;
      background: linear-gradient(135deg, #383e47, #1e2a36);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
      flex-shrink: 0;
      border: 1px solid rgba(255,255,255,0.05);
    }
    .message-group {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }
    .msg-sender {
      font-size: 0.7rem;
      opacity: 0.4;
      margin-left: 0.75rem;
      font-weight: 600;
    }
    .bubble {
      background: #1a2634;
      border: 1px solid rgba(255,255,255,0.05);
      padding: 0.65rem 1rem;
      border-radius: 12px;
      border-bottom-left-radius: 4px;
      font-size: 0.9rem;
      line-height: 1.5;
      position: relative;
      display: flex;
      align-items: flex-end;
      gap: 0.75rem;
      word-break: break-word;
    }
    .message-wrapper.own .bubble {
      background: #ff4655;
      border-color: #ff4655;
      border-bottom-left-radius: 12px;
      border-bottom-right-radius: 4px;
    }
    .msg-time {
      font-size: 0.65rem;
      opacity: 0.5;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .message-wrapper.own .msg-time { opacity: 0.7; }

    /* INPUT */
    .input-area {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem 1.5rem;
      background: rgba(15,25,35,0.95);
      border-top: 1px solid rgba(255,70,85,0.1);
      flex-shrink: 0;
      z-index: 10;
    }
    .input-wrapper {
      flex: 1;
      position: relative;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 8px;
      overflow: hidden;
      transition: border-color 0.3s;
    }
    .input-wrapper.focused { border-color: rgba(255,70,85,0.4); }
    .input-wrapper input {
      width: 100%;
      padding: 0.85rem 1rem;
      background: transparent;
      border: none;
      color: #ece8e1;
      font-size: 0.95rem;
      outline: none;
      box-sizing: border-box;
    }
    .input-wrapper input::placeholder { opacity: 0.3; }
    .input-line {
      position: absolute;
      bottom: 0; left: 0;
      height: 2px;
      width: 0;
      background: linear-gradient(90deg, #ff4655, #7b5ea7);
      transition: width 0.3s;
    }
    .input-wrapper.focused .input-line { width: 100%; }
    .send-btn {
      width: 46px; height: 46px;
      border-radius: 50%;
      background: #ff4655;
      border: none;
      color: white;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      flex-shrink: 0;
    }
    .send-btn:hover:not(:disabled) {
      background: #ff2233;
      transform: scale(1.1);
      box-shadow: 0 4px 15px rgba(255,70,85,0.4);
    }
    .send-btn:disabled { opacity: 0.3; cursor: not-allowed; }

    @media (max-width: 480px) {
      .navbar { padding: 0.75rem 1rem; }
      .messages-area { padding: 1rem; }
      .message-wrapper { max-width: 85%; }
    }
  `]
})
export class ChatComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesArea') messagesArea!: ElementRef;

  newMessage = '';
  loading = signal(true);
  currentUserId = '';
  chatRoomId = '';
  inputFocused = false;

  constructor(
    public chatService: ChatService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.chatRoomId = this.route.snapshot.paramMap.get('roomId')!;
    this.chatService.clearMessages();
    this.chatService.connect();

    this.authService.loadProfile().subscribe(user => {
      this.currentUserId = user.id;
    });

    this.chatService.getMessages(this.chatRoomId).subscribe({
      next: (messages) => {
        this.chatService.messages.set(messages);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });

    this.chatService.joinRoom(this.chatRoomId);
  }

  ngAfterViewChecked() { this.scrollToBottom(); }
  ngOnDestroy() { this.chatService.disconnect(); }

  sendMessage() {
    if (!this.newMessage.trim()) return;
    this.chatService.sendMessage(this.currentUserId, this.chatRoomId, this.newMessage);
    this.newMessage = '';
  }

  scrollToBottom() {
    try {
      this.messagesArea.nativeElement.scrollTop = this.messagesArea.nativeElement.scrollHeight;
    } catch {}
  }

  formatTime(date: string) {
    return new Date(date).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }

  goBack() { this.router.navigate(['/matches']); }
  goTo(path: string) { this.router.navigate([path]); }
}