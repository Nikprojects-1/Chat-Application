/* NexusChat - Calls Module */
const CallsModule = {
  init() {
    this.renderCallLog();
    this.bindCallControls();
    this.showIncomingCallDemo();
  },

  renderCallLog() {
    const list = document.getElementById('call-log');
    if (!list) return;

    list.innerHTML = DemoData.calls.map(c => `
      <div class="chat-item">
        <div class="avatar" style="background:${c.color}">${c.initials}</div>
        <div class="chat-item-content">
          <div class="chat-item-header">
            <span class="chat-item-name">${App.escapeHtml(c.contact)}</span>
            <span class="chat-item-time">${c.time}</span>
          </div>
          <div class="chat-item-preview">
            ${c.direction === 'incoming' ? '↓' : '↑'}
            ${c.type === 'video' ? '📹' : '📞'}
            ${c.duration}
            · ${c.participants} participants
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-secondary voice-call-btn">📞</button>
          <button class="btn btn-sm btn-primary video-call-btn">📹</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.voice-call-btn').forEach(btn => {
      btn.addEventListener('click', () => this.openCallUI('voice'));
    });
    list.querySelectorAll('.video-call-btn').forEach(btn => {
      btn.addEventListener('click', () => this.openCallUI('video'));
    });
  },

  openCallUI(type) {
    const screen = document.getElementById('call-screen');
    if (!screen) return;
    screen.style.display = 'flex';
    screen.dataset.type = type;

    const participants = document.getElementById('call-participants');
    if (participants && type === 'video') {
      const users = DemoData.users.slice(0, 4);
      participants.innerHTML = `<div class="video-grid">${users.map((u, i) => `
        <div class="video-tile ${i === 0 ? 'speaking' : ''}">
          <div class="avatar avatar-xl" style="background:${u.color}">${u.initials}</div>
          <span class="video-tile-name">${App.escapeHtml(u.name)}</span>
        </div>
      `).join('')}</div>`;
    } else if (participants) {
      participants.innerHTML = `
        <div style="text-align:center">
          <div class="avatar avatar-xl" style="background:#7C3AED;margin:0 auto 1rem;font-size:2rem">AR</div>
          <h2>Alex Rivera</h2>
          <p class="text-muted">Voice call · 02:34</p>
          <div class="audio-visualizer mt-4">
            ${Array.from({ length: 16 }, (_, i) =>
              `<div class="audio-bar" style="animation-delay:${i * 0.05}s"></div>`
            ).join('')}
          </div>
        </div>`;
    }
  },

  bindCallControls() {
    document.getElementById('end-call')?.addEventListener('click', () => {
      document.getElementById('call-screen').style.display = 'none';
    });
    document.querySelectorAll('.call-control-btn').forEach(btn => {
      btn.addEventListener('click', () => btn.classList.toggle('active'));
    });
  },

  showIncomingCallDemo() {
    setTimeout(() => {
      const popup = document.getElementById('incoming-call');
      if (popup) popup.style.display = 'block';
    }, 5000);

    document.getElementById('decline-call')?.addEventListener('click', () => {
      document.getElementById('incoming-call').style.display = 'none';
    });
    document.getElementById('accept-call')?.addEventListener('click', () => {
      document.getElementById('incoming-call').style.display = 'none';
      this.openCallUI('video');
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('call-log') || document.getElementById('call-screen')) {
    CallsModule.init();
  }
});
