import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private isDarkMode = false;

  constructor() {
    this.temaYukle();
  }

  temayiDegistir() {
    this.isDarkMode = !this.isDarkMode;
    
    // Geçiş animasyonu için geçici sınıfı ekle
    document.body.classList.add('theme-transition');

    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('tema', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('tema', 'light');
    }

    // 2 saniye (animasyon süresi) sonra bu sınıfı kaldır ki hover efektleri bozulmasın
    setTimeout(() => {
      document.body.classList.remove('theme-transition');
    }, 2000);
  }

  karanlikModMu(): boolean {
    return this.isDarkMode;
  }

  private temaYukle() {
    const kayitliTema = localStorage.getItem('tema');
    if (kayitliTema === 'dark') {
      this.isDarkMode = true;
      document.body.classList.add('dark-mode');
    }
  }
}