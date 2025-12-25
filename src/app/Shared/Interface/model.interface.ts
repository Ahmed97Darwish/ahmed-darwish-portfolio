// import { SafeHtml } from "@angular/platform-browser";


export interface Project {
  name: string;
  image: string;
  description: string;
  demoLink: string;
  githubLink: string;
  toolsLabel: string;
  toolsCount: number;
  category: 'html-css' | 'bootstrap' | 'js' | 'jquery' | 'angular';
}

export interface Skill {
    name: string;
    level: number;
}



export interface ColorTheme {
  id: string;
  name: string;
  gradient: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  logo: string;
  expanded: boolean;
  description: string;
  responsibilities: string[];
  quote: string;
}