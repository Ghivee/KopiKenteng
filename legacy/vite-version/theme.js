/* =============================================================
   KOPI KENTENG — Theme Toggle (Light / Dark Mode)
   File: theme.js
   Catatan: attribute data-theme di <html> sudah di-set lebih awal
   oleh inline script di <head> (lihat index.html / product.html)
   supaya tidak ada flash warna yang salah saat halaman dimuat.
   File ini hanya menangani interaksi tombol toggle-nya.
   ============================================================= */

(function () {
  function applyIconAndLabel(theme) {
    const icon = document.getElementById('theme-toggle-icon');
    const btn = document.getElementById('theme-toggle');

    if (icon) {
      icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
    }
    if (btn) {
      btn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      );
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Sinkronkan ikon dengan tema yang sudah di-set duluan oleh inline script
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    applyIconAndLabel(currentTheme);

    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      applyIconAndLabel(next);
    });
  });
})();
