import { isPlatformBrowser } from '@angular/common';
import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {

  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  isDark = signal(false);

  constructor() {
    if (this.isBrowser) {
      const savedTheme = localStorage.getItem('theme');
      this.isDark.set(savedTheme === 'dark');

      effect(() => {
        document.documentElement.classList.toggle('dark', this.isDark());
        localStorage.setItem('theme', this.isDark() ? 'dark' : 'light');
      });
    }
  }

  toggle() {
    this.isDark.update(v => !v);
  }
}
