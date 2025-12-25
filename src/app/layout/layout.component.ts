








// import { Component, OnInit, Renderer2, Inject } from '@angular/core';
// import { DOCUMENT } from '@angular/common';
// import { CommonModule } from '@angular/common';

// import { AboutComponent } from "../Components/about/about.component";
// import { SkillsComponent } from "../Components/skills/skills.component";
// import { ProjectsComponent } from "../Components/projects/projects.component";
// import { ExperienceComponent } from "../Components/experience/experience.component";
// import { ContactsComponent } from "../Components/contacts/contacts.component";
// import { MilitaryComponent } from "../Components/military/military.component";

// import { ColorTheme } from '../Shared/Interface/model.interface';
// import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
// import { ResumeComponent } from "../Components/resume/resume.component";
// import { RouterLink } from '@angular/router';


// export interface Section {
//   id: string;
//   label: string;
//   icon: SafeHtml;
// }

// @Component({
//   selector: 'app-layout',
//   imports: [CommonModule, RouterLink],
//   templateUrl: './layout.component.html',
//   styleUrl: './layout.component.css',
// })
// export class LayoutComponent implements OnInit {
  
//   activeSection: string = 'about';
//   isDarkMode: boolean = false;
//   mobileMenuOpen: boolean = false;
//   settingsOpen: boolean = false;
//   selectedColor: string = 'emerald';

//   sections: Section[];
  
//   constructor(
//     private renderer: Renderer2, 
//     @Inject(DOCUMENT) private document: Document, 
//     private sanitizer: DomSanitizer
//   ) {
//     this.sections = [
//       {
//         id: 'about',
//         label: 'About',
//         icon: this.sanitizer.bypassSecurityTrustHtml(
//           '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>'
//         )
//       },
//       {
//         id: 'skills',
//         label: 'Skills',
//         icon: this.sanitizer.bypassSecurityTrustHtml(
//           '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>'
//         )
//       },
//       {
//         id: 'projects',
//         label: 'Projects',
//         icon: this.sanitizer.bypassSecurityTrustHtml(
//           '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>'
//         )
//       },
//       {
//         id: 'experience',
//         label: 'Experience',
//         icon: this.sanitizer.bypassSecurityTrustHtml(
//           '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>'
//         )
//       },{
//         id: 'military',
//         label: 'Military',
//         icon: this.sanitizer.bypassSecurityTrustHtml(
//           '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5v14l7-4 7 4V5a2 2 0 00-2-2H7a2 2 0 00-2 2z"/></svg>'
//         )
//       },
//       {
//         id: 'contacts',
//         label: 'Contacts',
//         icon: this.sanitizer.bypassSecurityTrustHtml(
//           '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>'
//         )
//       },
//       {
//         id: 'resume',
//         label: 'Resume',
//         icon: this.sanitizer.bypassSecurityTrustHtml(
//           '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>'        )
//       },
//     ];
//   }


  
//   colorThemes: ColorTheme[] = [
//     { id: 'emerald', name: 'Emerald', gradient: 'from-emerald-500 to-teal-500' },
//     { id: 'blue', name: 'Blue', gradient: 'from-blue-500 to-cyan-500' },
//     { id: 'purple', name: 'Purple', gradient: 'from-purple-500 to-pink-500' },
//     { id: 'rose', name: 'Rose', gradient: 'from-rose-500 to-pink-500' },
//     { id: 'orange', name: 'Orange', gradient: 'from-orange-500 to-amber-500' },
//     { id: 'indigo', name: 'Indigo', gradient: 'from-indigo-500 to-blue-500' }
//   ];



//   ngOnInit(): void {
//     this.loadThemePreference();
//     this.loadColorPreference();
//   }

//   toggleTheme(): void {
//     this.isDarkMode = !this.isDarkMode;
//     this.applyTheme();
//     this.saveThemePreference();
//   }

//   toggleSettings(): void {
//     this.settingsOpen = !this.settingsOpen;
//   }

//   private isBrowser(): boolean {
//     return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
//   } 


//   setThemeMode(mode: 'light' | 'dark'): void {
//     this.isDarkMode = mode === 'dark';
//     this.applyTheme();
//     this.saveThemePreference();
//   }

//   selectColor(colorId: string): void {
//     this.selectedColor = colorId;
//     this.applyColorTheme();
//     this.saveColorPreference();
//   }

//   resetSettings(): void {
//     this.isDarkMode = false;
//     this.selectedColor = 'emerald';
//     this.applyTheme();
//     this.applyColorTheme();
//     if (this.isBrowser()) {
//       localStorage.removeItem('theme');
//       localStorage.removeItem('color');
//     }
//   }

//   private loadThemePreference(): void {
//     if (!this.isBrowser()) return;

//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme) {
//       this.isDarkMode = savedTheme === 'dark';
//     } else {
//       this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
//     }
//     this.applyTheme();
//   }

//   private loadColorPreference(): void {
//     if (!this.isBrowser()) return;

//     const savedColor = localStorage.getItem('color');
//     if (savedColor) {
//       this.selectedColor = savedColor;
//     }
//     this.applyColorTheme();
//   }

//   private applyTheme(): void {
//     const htmlElement = this.document.documentElement;
    
//     if (this.isDarkMode) {
//       this.renderer.addClass(htmlElement, 'dark');
//     } else {
//       this.renderer.removeClass(htmlElement, 'dark');
//     }
//   }

//   private applyColorTheme(): void {
//     const htmlElement = this.document.documentElement;
//     htmlElement.setAttribute('data-theme', this.selectedColor);
//   }

//   private saveThemePreference(): void {
//     if (!this.isBrowser()) return;
//     localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
//   }

//   private saveColorPreference(): void {
//     if (!this.isBrowser()) return;
//     localStorage.setItem('color', this.selectedColor);
//   }
// }
































import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router'; // Add Router

import { ColorTheme } from '../Shared/Interface/model.interface';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export interface Section {
  id: string;
  label: string;
  icon: SafeHtml;
  route: string; // Add route property
}

@Component({
  selector: 'app-layout',
  imports: [CommonModule, RouterOutlet], // Add RouterOutlet
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent implements OnInit {
  
  activeSection: string = 'about';
  isDarkMode: boolean = false;
  mobileMenuOpen: boolean = false;
  settingsOpen: boolean = false;
  selectedColor: string = 'emerald';

  sections: Section[];
  
  constructor(
    private renderer: Renderer2, 
    @Inject(DOCUMENT) private document: Document, 
    private sanitizer: DomSanitizer,
    private router: Router // Add Router
  ) {
    this.sections = [
      {
        id: 'about',
        label: 'About',
        route: '/about',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>'
        )
      },
      {
        id: 'skills',
        label: 'Skills',
        route: '/skills',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>'
        )
      },
      {
        id: 'projects',
        label: 'Projects',
        route: '/projects',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>'
        )
      },
      {
        id: 'experience',
        label: 'Experience',
        route: '/experience',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>'
        )
      },
      {
        id: 'military',
        label: 'Military',
        route: '/military',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5v14l7-4 7 4V5a2 2 0 00-2-2H7a2 2 0 00-2 2z"/></svg>'
        )
      },
      {
        id: 'contacts',
        label: 'Contacts',
        route: '/contacts',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>'
        )
      },
      {
        id: 'resume',
        label: 'Resume',
        route: '/resume',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>'
        )
      },
    ];
  }

  colorThemes: ColorTheme[] = [
    { id: 'emerald', name: 'Emerald', gradient: 'from-emerald-500 to-teal-500' },
    { id: 'blue', name: 'Blue', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'purple', name: 'Purple', gradient: 'from-purple-500 to-pink-500' },
    { id: 'rose', name: 'Rose', gradient: 'from-rose-500 to-pink-500' },
    { id: 'orange', name: 'Orange', gradient: 'from-orange-500 to-amber-500' },
    { id: 'indigo', name: 'Indigo', gradient: 'from-indigo-500 to-blue-500' }
  ];

  ngOnInit(): void {
    this.loadThemePreference();
    this.loadColorPreference();
    
    // Track active section based on current route
    this.router.events.subscribe(() => {
      const currentRoute = this.router.url.split('/')[1] || 'about';
      this.activeSection = currentRoute;
    });
  }

  navigateToSection(section: Section): void {
    this.activeSection = section.id;
    this.mobileMenuOpen = false;
    this.router.navigate([section.route]);
  }

  // ... rest of your existing methods stay the same ...
  
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    this.saveThemePreference();
  }

  toggleSettings(): void {
    this.settingsOpen = !this.settingsOpen;
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  setThemeMode(mode: 'light' | 'dark'): void {
    this.isDarkMode = mode === 'dark';
    this.applyTheme();
    this.saveThemePreference();
  }

  selectColor(colorId: string): void {
    this.selectedColor = colorId;
    this.applyColorTheme();
    this.saveColorPreference();
  }

  resetSettings(): void {
    this.isDarkMode = false;
    this.selectedColor = 'emerald';
    this.applyTheme();
    this.applyColorTheme();
    if (this.isBrowser()) {
      localStorage.removeItem('theme');
      localStorage.removeItem('color');
    }
  }

  private loadThemePreference(): void {
    if (!this.isBrowser()) return;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.isDarkMode = savedTheme === 'dark';
    } else {
      this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    this.applyTheme();
  }

  private loadColorPreference(): void {
    if (!this.isBrowser()) return;
    const savedColor = localStorage.getItem('color');
    if (savedColor) {
      this.selectedColor = savedColor;
    }
    this.applyColorTheme();
  }

  private applyTheme(): void {
    const htmlElement = this.document.documentElement;
    if (this.isDarkMode) {
      this.renderer.addClass(htmlElement, 'dark');
    } else {
      this.renderer.removeClass(htmlElement, 'dark');
    }
  }

  private applyColorTheme(): void {
    const htmlElement = this.document.documentElement;
    htmlElement.setAttribute('data-theme', this.selectedColor);
  }

  private saveThemePreference(): void {
    if (!this.isBrowser()) return;
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  private saveColorPreference(): void {
    if (!this.isBrowser()) return;
    localStorage.setItem('color', this.selectedColor);
  }
}