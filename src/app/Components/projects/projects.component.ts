import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Project } from '../../Shared/Interface/model.interface';


@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {

  projects: Project[] = [
    {
      name: 'DevFolio',
      image: './Projects/DevFolio.png',
      description: 'Personal portfolio template built with clean HTML & CSS.',
      demoLink: 'https://ahmed97darwish.github.io/DevFolio/',
      githubLink: 'https://ahmed97darwish.github.io/DevFolio/',
      toolsLabel: 'HTML & CSS',
      toolsCount: 2,
      category: 'html-css'
    },
    {
      name: 'Portfolio',
      image: './Projects/Portfolio.png',
      description: 'Responsive personal portfolio website with smooth sections.',
      demoLink: 'https://ahmed97darwish.github.io/ResponsivePersonalPortfolioWebsite/',
      githubLink: 'https://github.com/Ahmed97Darwish/ResponsivePersonalPortfolioWebsite?tab=readme-ov-file',
      toolsLabel: 'HTML & CSS',
      toolsCount: 2,
      category: 'html-css'
    },
    {
      name: 'Leon',
      image: './Projects/leon.png',
      description: 'Simple landing page with main UI tools and cards.',
      demoLink: 'https://ahmed97darwish.github.io/HTML_CSS_Template_One/',
      githubLink: 'https://github.com/Ahmed97Darwish/HTML_CSS_Template_One?tab=readme-ov-file',
      toolsLabel: 'HTML & CSS',
      toolsCount: 2,
      category: 'html-css'
    },
    {
      name: 'Fokir',
      image: './Projects/Fokir.png',
      description: 'Personal portfolio theme focused on clean sections.',
      demoLink: 'https://ahmed97darwish.github.io/personal-portfolio-Fokir/',
      githubLink: 'https://github.com/Ahmed97Darwish/personal-portfolio-Fokir?tab=readme-ov-file',
      toolsLabel: 'HTML & CSS',
      toolsCount: 2,
      category: 'html-css'
    },
    {
      name: 'Mealify',
      image: './Projects/Mealify.png',
      description: 'Restaurant landing page with menu and chefs sections.',
      demoLink: 'https://ahmed97darwish.github.io/Mealify/',
      githubLink: 'https://github.com/Ahmed97Darwish/Mealify?tab=readme-ov-file',
      toolsLabel: 'HTML & CSS',
      toolsCount: 2,
      category: 'html-css'
    },
    {
      name: 'Quote',
      image: './Projects/Quote.png',
      description: 'Random quote generator using vanilla JavaScript.',
      demoLink: 'https://ahmed97darwish.github.io/Quote_JavaScript_Ass/',
      githubLink: 'https://github.com/Ahmed97Darwish/Quote_JavaScript_Ass?tab=readme-ov-file',
      toolsLabel: 'HTML • CSS • JavaScript',
      toolsCount: 3,
      category: 'js'
    },
    {
      name: 'Login System',
      image: './Projects/Login.png',
      description: 'Login/register system with local storage and validation.',
      demoLink: 'https://ahmed97darwish.github.io/LogInSystem/',
      githubLink: 'https://github.com/Ahmed97Darwish/LogInSystem?tab=readme-ov-file',
      toolsLabel: 'HTML • CSS • JavaScript',
      toolsCount: 3,
      category: 'js'
    },
    {
      name: 'Weather App',
      image: './Projects/Weather.png',
      description: 'Weather application that consumes an external API.',
      demoLink: 'https://ahmed97darwish.github.io/WeatherApp/?',
      githubLink: 'https://github.com/Ahmed97Darwish/WeatherApp?tab=readme-ov-file',
      toolsLabel: 'HTML • CSS • JavaScript',
      toolsCount: 3,
      category: 'js'
    },
    {
      name: 'Game Over',
      image: './Projects/Game.png',
      description: 'Practice project exploring JQuery DOM and animations.',
      demoLink: 'https://ahmed97darwish.github.io/JQuery_Ass/',
      githubLink: 'https://github.com/Ahmed97Darwish/JQuery_Ass',
      toolsLabel: 'HTML • CSS • JS • JQuery',
      toolsCount: 4,
      category: 'jquery'
    },
    {
      name: 'Customers Transactions',
      image: './Projects/Transactions.png',
      description: 'Transactions dashboard with filters and statistics.',
      demoLink: 'https://ahmed97darwish.github.io/Customers-Transactions/',
      githubLink: 'https://github.com/Ahmed97Darwish/Customers-Transactions',
      toolsLabel: 'HTML • CSS • JavaScript',
      toolsCount: 3,
      category: 'js'
    },
    {
      name: 'Yummy',
      image: './Projects/Yummy.png',
      description: 'Food recipes explorer with search and category filters.',
      demoLink: 'https://ahmed97darwish.github.io/Yummy/',
      githubLink: 'https://github.com/Ahmed97Darwish/Yummy',
      toolsLabel: 'HTML • CSS • JS • JQuery',
      toolsCount: 4,
      category: 'jquery'
    },
    {
      name: 'Deniels',
      image: './Projects/Deniels.png',
      description: 'Agency template using Bootstrap grid and components.',
      demoLink: 'https://ahmed97darwish.github.io/Deniels/',
      githubLink: 'https://github.com/Ahmed97Darwish/Deniels',
      toolsLabel: 'HTML • CSS • Bootstrap',
      toolsCount: 3,
      category: 'bootstrap'
    },
    {
      name: 'Simple Design',
      image: './Projects/Simple.png',
      description: 'Angular 17 layout with reusable components.',
      demoLink: 'https://ahmed97darwish.github.io/firstFrameWork/',
      githubLink: 'https://github.com/Ahmed97Darwish/firstFrameWork',
      toolsLabel: 'Angular 17',
      toolsCount: 5,
      category: 'angular'
    },
    {
      name: 'eCommerce',
      image: './Projects/ecommerce.png',
      description: 'Angular 17 eCommerce app with routing and cart.',
      demoLink: 'https://ahmed97darwish.github.io/eCommerceRouteProject/',
      githubLink: 'https://github.com/Ahmed97Darwish/eCommerceRouteProject',
      toolsLabel: 'Angular 17',
      toolsCount: 8,
      category: 'angular'
    }
  ];



  htmlCssProjects   = this.projects.filter(p => p.category === 'html-css');
  bootstrapProjects = this.projects.filter(p => p.category === 'bootstrap');
  jsProjects        = this.projects.filter(p => p.category === 'js');
  jqueryProjects    = this.projects.filter(p => p.category === 'jquery');
  angularProjects   = this.projects.filter(p => p.category === 'angular');

}
