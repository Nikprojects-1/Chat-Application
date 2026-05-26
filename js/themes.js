/* NexusChat - Themes Module */
const ThemesModule = {
  init() {
    this.highlightCurrentTheme();
    this.bindWallpapers();
    this.bindLanguageSelector();
  },

  highlightCurrentTheme() {
    const saved = localStorage.getItem('nexuschat-theme') || 'default';
    document.querySelector(`[data-theme-select="${saved}"]`)?.classList.add('selected');
  },

  bindWallpapers() {
    document.querySelectorAll('.wallpaper-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.wallpaper-item').forEach(w => w.classList.remove('selected'));
        item.classList.add('selected');
        const cls = item.classList[1];
        document.body.style.backgroundImage = '';
        if (cls) {
          const gradients = {
            'wallpaper-1': 'linear-gradient(135deg, #667eea, #764ba2)',
            'wallpaper-2': 'linear-gradient(135deg, #f093fb, #f5576c)',
            'wallpaper-3': 'linear-gradient(135deg, #4facfe, #00f2fe)',
            'wallpaper-4': 'linear-gradient(135deg, #43e97b, #38f9d7)',
            'wallpaper-5': 'linear-gradient(135deg, #fa709a, #fee140)',
            'wallpaper-6': 'linear-gradient(135deg, #a8edea, #fed6e3)'
          };
          document.body.style.background = `${gradients[cls] || ''}, var(--bg-primary)`;
        }
        localStorage.setItem('nexuschat-wallpaper', cls || '');
        App.showToast('Wallpaper applied', 'Chat background updated.');
      });
    });
  },

  bindLanguageSelector() {
    const select = document.getElementById('language-select');
    select?.addEventListener('change', () => {
      App.showToast('Language', `Language set to ${select.options[select.selectedIndex].text}`);
      localStorage.setItem('nexuschat-lang', select.value);
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.theme-card')) ThemesModule.init();
});
