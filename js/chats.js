/* NexusChat - Chat Module */
const ChatModule = {
  currentChatId: null,
  typingTimeout: null,

  init() {
    this.renderChatList();
    this.bindEvents();
    const first = DemoData.chats[0];
    if (first) this.openChat(first.id);
  },

  renderChatList(filter = '') {
    const list = document.getElementById('chat-list');
    if (!list) return;

    const chats = DemoData.chats.filter(c =>
      c.name.toLowerCase().includes(filter.toLowerCase())
    );

    list.innerHTML = chats.map(c => `
      <div class="chat-item ${this.currentChatId === c.id ? 'active' : ''}" data-chat-id="${c.id}">
        <div class="avatar" style="background:${c.color}">${c.initials}
          ${c.online ? '<span class="status-dot online"></span>' : ''}
        </div>
        <div class="chat-item-content">
          <div class="chat-item-header">
            <span class="chat-item-name">${App.escapeHtml(c.name)}</span>
            <span class="chat-item-time">${c.lastTime}</span>
          </div>
          <div class="chat-item-preview ${c.unread ? 'unread' : ''}">
            ${c.type === 'group' ? '<span class="text-muted">Group · </span>' : ''}
            ${App.escapeHtml(c.lastMessage.slice(0, 45))}...
          </div>
        </div>
        <div class="chat-item-meta">
          ${c.unread ? `<span class="unread-count">${c.unread}</span>` : ''}
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.chat-item').forEach(item => {
      item.addEventListener('click', () => this.openChat(item.dataset.chatId));
    });
  },

  openChat(chatId) {
    const chat = DemoData.chats.find(c => c.id === chatId);
    if (!chat) return;

    this.currentChatId = chatId;
    chat.unread = 0;

    document.querySelectorAll('.chat-item').forEach(el => {
      el.classList.toggle('active', el.dataset.chatId === chatId);
    });

    const header = document.getElementById('chat-header-info');
    if (header) {
      header.innerHTML = `
        <div class="avatar" style="background:${chat.color}">${chat.initials}
          ${chat.online ? '<span class="status-dot online"></span>' : ''}
        </div>
        <div>
          <h3>${App.escapeHtml(chat.name)}</h3>
          <span class="text-sm text-muted">${chat.online ? 'Online' : 'Last seen recently'}</span>
        </div>
      `;
    }

    this.renderMessages(chat);
    this.simulateTyping();
  },

  renderMessages(chat) {
    const container = document.getElementById('chat-messages');
    if (!container) return;

    let html = '';
    let lastDate = '';

    chat.messages.forEach((msg, i) => {
      if (msg.date !== lastDate) {
        lastDate = msg.date;
        html += `<div class="message-group-date"><span>${msg.date}</span></div>`;
      }
      html += this.renderMessage(msg);
    });

    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
    this.bindMessageActions();
  },

  renderMessage(msg) {
    const sent = msg.sent ? 'sent' : 'received';
    let content = App.escapeHtml(msg.text);

    if (msg.type === 'image') {
      content = `<div class="message-image media-placeholder img">🖼️ Image</div><p>${content}</p>`;
    } else if (msg.type === 'file') {
      content = `<div class="message-file"><span>📄</span><div><strong>document.pdf</strong><br><span class="text-xs text-muted">2.4 MB</span></div></div>`;
    } else if (msg.type === 'voice') {
      const bars = Array.from({ length: 12 }, (_, i) =>
        `<div class="voice-bar" style="animation-delay:${i * 0.05}s;height:${8 + Math.random() * 16}px"></div>`
      ).join('');
      content = `<div class="message-voice"><button class="btn-icon btn-secondary">▶</button><div class="voice-waveform">${bars}</div><span class="text-xs">0:34</span></div>`;
    }

    const reply = msg.replyTo ? `
      <div class="message-reply">
        <div class="message-reply-author">${App.escapeHtml(msg.replyTo.author)}</div>
        ${App.escapeHtml(msg.replyTo.text)}
      </div>` : '';

    const reactions = msg.reactions?.length ? `
      <div class="message-reactions">${msg.reactions.map(r =>
        `<span class="reaction-pill">${r.emoji} ${r.count}</span>`
      ).join('')}</div>` : '';

    const status = msg.sent && msg.status ? `
      <span class="message-status ${msg.status}">${msg.status === 'read' ? '✓✓' : msg.status === 'delivered' ? '✓✓' : '✓'}</span>` : '';

    return `
      <div class="message ${sent}" data-msg-id="${msg.id}">
        ${!msg.sent ? `<div class="avatar avatar-sm" style="background:${msg.color}">${msg.initials}</div>` : ''}
        <div>
          <div class="message-bubble">
            ${reply}${content}
            <div class="message-actions">
              <button class="btn-icon btn-ghost btn-sm reaction-btn" title="React">😊</button>
              <button class="btn-icon btn-ghost btn-sm reply-btn" title="Reply">↩</button>
              <button class="btn-icon btn-ghost btn-sm pin-btn" title="Pin">📌</button>
            </div>
          </div>
          <div class="message-meta">
            <span>${msg.time}</span>${status}
          </div>
          ${reactions}
        </div>
      </div>
    `;
  },

  bindEvents() {
    const search = document.getElementById('chat-search');
    search?.addEventListener('input', (e) => this.renderChatList(e.target.value));

    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');

    const send = () => {
      const text = input?.value.trim();
      if (!text || !this.currentChatId) return;

      const chat = DemoData.chats.find(c => c.id === this.currentChatId);
      const msg = {
        id: `msg_new_${Date.now()}`,
        text,
        sent: true,
        type: 'text',
        time: App.formatTime(Date.now()),
        date: new Date().toLocaleDateString(),
        timestamp: Date.now(),
        status: 'sent',
        reactions: []
      };
      chat.messages.push(msg);
      input.value = '';
      this.renderMessages(chat);
      setTimeout(() => { msg.status = 'delivered'; this.renderMessages(chat); }, 1000);
      setTimeout(() => { msg.status = 'read'; this.renderMessages(chat); }, 2000);
    };

    sendBtn?.addEventListener('click', send);
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });
    input?.addEventListener('input', () => this.emitTyping());
  },

  bindMessageActions() {
    document.querySelectorAll('.reaction-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        App.showToast('Reaction added', '👍 added to message');
      });
    });
  },

  emitTyping() {
    const indicator = document.getElementById('chat-typing');
    if (!indicator) return;
    indicator.style.display = 'flex';
    clearTimeout(this.typingTimeout);
    this.typingTimeout = setTimeout(() => { indicator.style.display = 'none'; }, 2000);
  },

  simulateTyping() {
    const indicator = document.getElementById('chat-typing');
    if (!indicator) return;
    const chat = DemoData.chats.find(c => c.id === this.currentChatId);
    if (!chat || chat.type !== 'private') return;

    setTimeout(() => {
      indicator.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>
        <span>${App.escapeHtml(chat.name)} is typing...</span>`;
      indicator.style.display = 'flex';
      setTimeout(() => { indicator.style.display = 'none'; }, 3000);
    }, 2000);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('chat-list')) ChatModule.init();
});
