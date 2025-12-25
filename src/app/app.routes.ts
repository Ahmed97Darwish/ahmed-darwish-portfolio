import { Routes } from '@angular/router';
import { ContactsComponent } from './Components/contacts/contacts.component';
import { AboutComponent } from './Components/about/about.component';
import { LayoutComponent } from './layout/layout.component';
import { SkillsComponent } from './Components/skills/skills.component';
import { ProjectsComponent } from './Components/projects/projects.component';
import { ExperienceComponent } from './Components/experience/experience.component';
import { MilitaryComponent } from './Components/military/military.component';
import { ResumeComponent } from './Components/resume/resume.component';

export const routes: Routes = [
    {
    path: '',
    component: LayoutComponent,  // Your layout wrapper
    children: [
      { path: '', redirectTo: 'about', pathMatch: 'full' },
      { path: 'about', component: AboutComponent },
      { path: 'skills', component: SkillsComponent },
      { path: 'projects', component: ProjectsComponent },
      { path: 'experience', component: ExperienceComponent },
      { path: 'military', component: MilitaryComponent },
      { path: 'contacts', component: ContactsComponent },
      { path: 'resume', component: ResumeComponent },
    
    ]
  },
  { path: '**', redirectTo: '' }  // Fallback for 404
];
