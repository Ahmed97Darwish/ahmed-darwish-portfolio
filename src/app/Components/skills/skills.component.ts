import { Component } from '@angular/core';
// import { Skill } from '../../Shared/Interface/model.interface';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Skill {
  name: string;
  icon: SafeHtml;
}



@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
})
export class SkillsComponent {
  stats = [
    { value: '16', label: 'Professional Skills' },
    { value: '11', label: 'Tools & Tech' },
    { value: '1+', label: 'Years Experience' },
    { value: '14', label: 'Projects Built' }
  ];

  




  
  professionalSkills: Skill[] = [];
  tools: Skill[] = [];


  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {



    this.professionalSkills = RAW_SKILLS.map(skill => ({
      name: skill.name,
      icon: this.sanitizer.bypassSecurityTrustHtml(skill.icon)
    }));



    this.tools = RAW_TOOLS.map(tool => ({
      name: tool.name,
      icon: this.sanitizer.bypassSecurityTrustHtml(tool.icon)
    }));
  }




}




/* ✅ RAW SVG DATA (NO this, NO sanitizer here) */
const RAW_SKILLS = [
  {
    name: 'Angular',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M12 2L2 6.5l1.5 12L12 22l8.5-3.5 1.5-12L12 2z" fill="#DD0031"/>
        <path d="M12 2v20" stroke="#C3002F" stroke-width="0.5"/>
        <path d="M12 5.5l-4.5 11h1.8l.9-2.3h3.6l.9 2.3h1.8L12 5.5z" fill="#fff"/>
        <path d="M11.2 12.5l.8-2 .8 2h-1.6z" fill="#DD0031"/>
      </svg>`
  },
  {
    name: 'C#',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#68217A"/>
        <text x="6" y="16" fill="#fff" font-size="10" font-family="Arial, sans-serif" font-weight="bold">C#</text>
        <circle cx="17" cy="7" r="1.5" fill="#A179B8" opacity="0.3"/>
      </svg>`
  },
  {
    name: 'SQL',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <ellipse cx="12" cy="6" rx="9" ry="3" fill="#00758F"/>
        <path d="M3 6v10c0 1.7 4 3 9 3s9-1.3 9-3V6" fill="#0099CC"/>
        <ellipse cx="12" cy="16" rx="9" ry="3" fill="#00758F"/>
        <path d="M3 11c0 1.7 4 3 9 3s9-1.3 9-3" fill="none" stroke="#005F7F" stroke-width="0.5"/>
      </svg>`
  },
  {
    name: 'Tailwind',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M12 6c-3 0-4.5 1.5-5.5 4.5 1.5-1.5 3-2 4.5-1.5 1 .3 1.7 1.2 2.5 2 1.2 1.2 2.5 2.5 5.5 2.5 3 0 4.5-1.5 5.5-4.5-1.5 1.5-3 2-4.5 1.5-1-.3-1.7-1.2-2.5-2C16.3 7.3 15 6 12 6z" fill="#06B6D4"/>
        <path d="M6.5 13.5c-3 0-4.5 1.5-5.5 4.5 1.5-1.5 3-2 4.5-1.5 1 .3 1.7 1.2 2.5 2 1.2 1.2 2.5 2.5 5.5 2.5 3 0 4.5-1.5 5.5-4.5-1.5 1.5-3 2-4.5 1.5-1-.3-1.7-1.2-2.5-2-1.2-1.2-2.5-2.5-5.5-2.5z" fill="#0EA5E9"/>
      </svg>`
  },
  {
    name: 'HTML5',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M3 2l1.5 18 7.5 2 7.5-2L21 2H3z" fill="#E34F26"/>
        <path d="M12 4v18l6-1.7 1.3-16.3H12z" fill="#F16529"/>
        <path d="M12 10h4.5l-.3 3.5-4.2 1.2v2.3l7-2-.5-7H12V10z" fill="#fff"/>
        <path d="M12 10H7l.2 3h4.8v-3zm0 5.7v-2.2l-4.2-1.2-.3 3.5 4.5 1.3z" fill="#EBEBEB"/>
      </svg>`
  },
  {
    name: 'CSS3',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M3 2l1.5 18 7.5 2 7.5-2L21 2H3z" fill="#1572B6"/>
        <path d="M12 4v18l6-1.7 1.3-16.3H12z" fill="#33A9DC"/>
        <path d="M12 10h4.5l-.3 3.5-4.2 1.2v2.3l7-2-.5-7H12V10z" fill="#fff"/>
        <path d="M12 10H7l.2 3h4.8v-3zm0 5.7v-2.2l-4.2-1.2-.3 3.5 4.5 1.3z" fill="#EBEBEB"/>
      </svg>`
  },
  {
    name: 'Bootstrap',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#7952B3"/>
        <path d="M8 7h4.5c1.4 0 2.5.8 2.5 2.2 0 .8-.4 1.5-1 1.8.8.3 1.5 1.1 1.5 2.2 0 1.6-1.2 2.8-2.8 2.8H8V7z" fill="#fff"/>
        <path d="M10 9v2h2.2c.6 0 1-.4 1-1s-.4-1-1-1H10zm0 4v2.5h2.5c.7 0 1.3-.5 1.3-1.2s-.6-1.3-1.3-1.3H10z" fill="#7952B3"/>
      </svg>`
  },
  {
    name: 'JavaScript',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect width="24" height="24" fill="#F7DF1E" rx="3"/>
        <text x="5.5" y="17.5" fill="#000" font-size="11" font-family="Arial, sans-serif" font-weight="bold">JS</text>
        <path d="M3 3h18v18H3z" fill="none" stroke="#F0DB4F" stroke-width="0.5" opacity="0.3"/>
      </svg>`
  },
  {
    name: 'TypeScript',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect width="24" height="24" fill="#3178C6" rx="3"/>
        <text x="4.5" y="17.5" fill="#fff" font-size="11" font-family="Arial, sans-serif" font-weight="bold">TS</text>
        <path d="M3 3h18v18H3z" fill="none" stroke="#5599DD" stroke-width="0.5" opacity="0.3"/>
      </svg>`
  },
  {
    name: 'SASS',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <circle cx="12" cy="12" r="10" fill="#CC6699"/>
        <path d="M8 14c.5-.8 1.5-1 2.5-.8.5.1 1 .5 1.5.8 1 .8 2 1.5 4 1 1-.2 1.8-.8 2.3-1.5M7 17c.7-.5 1.5-.7 2.5-.5.5.1.8.3 1.2.6.8.6 1.5 1.2 3.3.9.8-.2 1.5-.6 2-1.2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" fill="none"/>
        <circle cx="12" cy="8" r="2" fill="#fff"/>
      </svg>`
  },
  {
    name: 'jQuery',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect width="24" height="24" fill="#0769AD" rx="3"/>
        <path d="M7 15c2-3 5-4 9-3" stroke="#21A0D2" stroke-width="2" stroke-linecap="round" fill="none"/>
        <path d="M5 18c2.5-2 6-2.5 10-1.5" stroke="#21A0D2" stroke-width="2" stroke-linecap="round" fill="none"/>
        <path d="M4 21c3-1.5 7-2 11-1" stroke="#21A0D2" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>`
  },
  {
    name: 'Firebase',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M6 21l3-18 3 7 3-5 3 16-6 1-6-1z" fill="#FFCA28"/>
        <path d="M12 3l3 7-3 11-3-11 3-7z" fill="#FFA000"/>
        <path d="M12 21l6-2 2-15-8 17z" fill="#FF6F00"/>
        <circle cx="12" cy="21" r="1.5" fill="#FFA000"/>
      </svg>`
  },
  {
    name: 'RxJS',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <circle cx="12" cy="12" r="10" fill="#D81B60"/>
        <circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
        <circle cx="12" cy="12" r="3" fill="#fff"/>
        <path d="M12 5v3M12 16v3M5 12h3M16 12h3" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`
  },
  {
    name: 'NgRx',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect width="24" height="24" rx="4" fill="#BA2BD2"/>
        <circle cx="12" cy="8" r="2.5" fill="#fff"/>
        <path d="M12 10.5v4M9.5 14.5l2.5 2.5 2.5-2.5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="8" cy="17" r="1.5" fill="#fff" opacity="0.7"/>
        <circle cx="16" cy="17" r="1.5" fill="#fff" opacity="0.7"/>
      </svg>`
  },
  {
    name: 'Unit Testing',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="2" fill="#42A5F5"/>
        <rect x="7" y="4" width="10" height="3" rx="1" fill="#1976D2"/>
        <path d="M8 10h8M8 13h8M8 16h5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="17" cy="16" r="1" fill="#4CAF50"/>
        <path d="M15.5 15l1 1 2-2" stroke="#4CAF50" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>`
  },
  {
    name: 'REST API',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <circle cx="6" cy="12" r="3" fill="#0EA5E9" stroke="#0284C7" stroke-width="1"/>
        <circle cx="18" cy="6" r="3" fill="#0EA5E9" stroke="#0284C7" stroke-width="1"/>
        <circle cx="18" cy="18" r="3" fill="#0EA5E9" stroke="#0284C7" stroke-width="1"/>
        <path d="M8.5 11l6-4M8.5 13l6 4" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round"/>
        <path d="M9 12h6" stroke="#38BDF8" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="1 2"/>
      </svg>`
  }
]



const RAW_TOOLS = [
  {
    name: 'VS Code',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M17.5 2.5l-9.8 8.5L3.5 7.5 1 9l5 4.5L1 18l2.5 1.5 4.2-3.5 9.8 8.5 4.5-2V4.5l-4.5-2z" fill="#007ACC"/>
        <path d="M17.5 2.5v19l-9.8-8.5 9.8-10.5z" fill="#0098DB"/>
        <path d="M7.7 11L3.5 7.5 1 9l5 4.5-5 4.5 2.5 1.5 4.2-3.5L17.5 22v-4.5L7.7 11z" fill="#005A9E" opacity="0.7"/>
      </svg>`
  },
  {
    name: 'VS Community',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M2 8l6-5 10 7v8L8 25l-6-5V8z" fill="#68217A"/>
        <path d="M18 10l-10-7v19l10-7V10z" fill="#8B3A9E"/>
        <path d="M8 3l5 4-5 5-3-3 3-6z" fill="#C185DB" opacity="0.5"/>
      </svg>`
  },
  {
    name: 'Git',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M21.6 11.2l-9-9c-.5-.5-1.3-.5-1.8 0l-9 9c-.5.5-.5 1.3 0 1.8l9 9c.5.5 1.3.5 1.8 0l9-9c.5-.5.5-1.3 0-1.8z" fill="#F05032"/>
        <path d="M12 2.4l9 9-9 9-9-9 9-9z" fill="#DE4C36"/>
        <circle cx="8" cy="12" r="2" fill="#fff"/>
        <circle cx="16" cy="12" r="2" fill="#fff"/>
        <circle cx="12" cy="12" r="2" fill="#fff"/>
        <path d="M8 12h8" stroke="#fff" stroke-width="1.5"/>
      </svg>`
  },
  {
    name: 'GitHub',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <circle cx="12" cy="12" r="10" fill="#181717"/>
        <path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1 .8-.2 1.6-.3 2.5-.3.8 0 1.7.1 2.5.3 1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.6 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 4-1.3 6.8-5.1 6.8-9.5 0-5.5-4.5-10-10-10z" fill="#fff"/>
      </svg>`
  },
  {
    name: 'Notion',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#000"/>
        <path d="M7 6h10c.5 0 1 .5 1 1v10c0 .5-.5 1-1 1H7c-.5 0-1-.5-1-1V7c0-.5.5-1 1-1z" fill="#fff"/>
        <path d="M9 8h6v2H9V8zm0 3h6v1H9v-1zm0 2h4v1H9v-1z" fill="#000"/>
        <rect x="2" y="2" width="20" height="20" rx="3" fill="none" stroke="#333" stroke-width="0.5"/>
      </svg>`
  },
  {
    name: 'NPM',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect x="2" y="7" width="20" height="10" fill="#CB3837"/>
        <path d="M4 9h2v6H4V9zm3 0h2v4H9v2H7V9zm3 0h2v6h-2V9zm3 0h2v4h2V9h2v6h-6V9z" fill="#fff"/>
        <rect x="2" y="7" width="20" height="10" fill="none" stroke="#A62E2B" stroke-width="0.5"/>
      </svg>`
  },
  {
    name: 'Postman',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <circle cx="12" cy="12" r="10" fill="#FF6C37"/>
        <path d="M12 6l4 4-4 4-4-4 4-4z" fill="#fff"/>
        <circle cx="12" cy="10" r="1.5" fill="#FF6C37"/>
        <path d="M9 13l1.5 3h3L15 13" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>`
  },
  {
    name: 'Figma',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <circle cx="16" cy="6" r="3.5" fill="#1ABCFE"/>
        <circle cx="16" cy="12" r="3.5" fill="#0ACF83"/>
        <rect x="8.5" y="2.5" width="7" height="7" rx="3.5" fill="#F24E1E"/>
        <rect x="8.5" y="9" width="7" height="7" rx="3.5" fill="#FF7262"/>
        <rect x="8.5" y="15.5" width="7" height="7" rx="3.5" fill="#A259FF"/>
      </svg>`
  },
  {
    name: 'Vercel',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <path d="M12 3l10 18H2L12 3z" fill="#000"/>
        <path d="M12 3l10 18H2L12 3z" fill="none" stroke="#333" stroke-width="0.5"/>
      </svg>`
  },
  {
    name: 'Jira',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="2" fill="#2684FF"/>
        <path d="M12 6l5 5-5 5-5-5 5-5z" fill="#fff"/>
        <path d="M12 9l2 2-2 2-2-2 2-2z" fill="#2684FF"/>
        <path d="M9 11l1.5 1.5M15 11l-1.5 1.5M12 8v2M12 14v2" stroke="#fff" stroke-width="1" stroke-linecap="round"/>
      </svg>`
  },
  {
    name: 'Agile',
    icon: `
      <svg viewBox="0 0 24 24" class="w-full h-full" fill="none">
        <circle cx="12" cy="12" r="10" fill="#2563EB"/>
        <path d="M8 12l2 2 4-4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M6 8c2-1 4-1 6 0s4 1 6 0M6 16c2 1 4 1 6 0s4-1 6 0" stroke="#60A5FA" stroke-width="1.5" stroke-linecap="round" opacity="0.7" fill="none"/>
      </svg>`
  }
];