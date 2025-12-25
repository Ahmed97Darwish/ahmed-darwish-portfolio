// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { Experience } from '../../Shared/Interface/model.interface';

// @Component({
//   selector: 'app-experience',
//   imports: [CommonModule],
//   templateUrl: './experience.component.html',
//   styleUrl: './experience.component.css',
// })
// export class ExperienceComponent {

//   experiences: Experience[] = [
//     {
//       company: 'Freelancer',
//       role: 'Front-End Developer',
//       period: 'Aug 2024 - Present',
//       location: 'Remotely',
//       logo: 'assets/freelance.png',
//       expanded: false,
//       description: 'Developing responsive, high-performance web applications with focus on modern Angular architecture and best practices.',
//       responsibilities: [
//         'Develop responsive, high-performance web applications using Angular and TypeScript.',
//         'Convert UI/UX designs into fully functional and responsive interfaces.',
//         'Build modular, scalable application architecture using components, modules, services, directives, and pipes.',
//         'Create reusable UI components such as navbars, sidebars, cards, forms, modals, and pagination.'
//       ],
//       quote: 'Delivering scalable and maintainable solutions that exceed client expectations.'
//     },
//     {
//       company: 'Telecom Egypt',
//       role: 'IT & Technical Support',
//       period: 'Aug 2024 - Jul 2025',
//       location: 'On-site',
//       logo: 'assets/telecom-egypt.png',
//       expanded: false,
//       description: 'Providing technical support and managing network infrastructure for one of Egypt\'s leading telecommunications companies.',
//       responsibilities: [
//         'Solved internet problems and make and create switching and routing operations.',
//         'Solved internet problems by ASSIA, Customer 360, Matrix etc.',
//         'Created DHCP server and DNS for games.'
//       ],
//       quote: 'Ensuring seamless connectivity and technical excellence for customers.'
//     },
//     {
//       company: 'Egyptian Armed Forces',
//       role: 'Information Technology Technical Support',
//       period: 'Apr 2022 - Apr 2024',
//       location: 'On-site',
//       logo: 'assets/armed-forces.png',
//       expanded: false,
//       description: 'Managed critical IT infrastructure and provided technical support across multiple departments in a high-security environment.',
//       responsibilities: [
//         'Managed and maintained a network of over 100 PCs, printers, and scanners across 8 departments.',
//         'Diagnosed and resolved technical issues efficiently, minimizing downtime and improving productivity.',
//         'Monitored and verified the functionality of all devices and software to maintain operational continuity.'
//       ],
//       quote: 'Maintaining operational excellence through proactive IT management and support.'
//     },
//     {
//       company: 'Happy Software\'s',
//       role: 'Front End Developer',
//       period: 'Aug 2021 - Feb 2022',
//       location: 'Remotely',
//       logo: 'assets/happy-software.png',
//       expanded: false,
//       description: 'Developed modern web interfaces and established reusable code libraries to streamline development processes.',
//       responsibilities: [
//         'Designed and implemented web pages using HTML, CSS, and JavaScript.',
//         'Created responsive designs for compatibility across various devices.',
//         'Built reusable code and libraries for future use.'
//       ],
//       quote: 'Building beautiful, responsive interfaces that enhance user experience.'
//     }
//   ];

//   ngOnInit(): void {
//     // ✅ Open FIRST experience by default
//     if (this.experiences.length) {
//       this.experiences[0].expanded = true;
//     }
//   }

//   toggle(item: Experience) {
//     this.experiences.forEach(exp => {
//       exp.expanded = exp === item ? !exp.expanded : false;
//     });
//   }
// }










import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Experience } from '../../Shared/Interface/model.interface';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
})
export class ExperienceComponent implements OnInit {

  experiences: Experience[] = [
    {
      company: 'Freelancer',
      role: 'Front-End Developer',
      period: 'Aug 2024 - Present',
      location: 'Remotely',
      logo: './Freelancer.png',
      expanded: false,
      description: 'Developing responsive, high-performance web applications with focus on modern Angular architecture and best practices.',
      responsibilities: [
        'Develop responsive, high-performance web applications using Angular and TypeScript.',
        'Convert UI/UX designs into fully functional and responsive interfaces.',
        'Build modular, scalable application architecture using components, modules, services, directives, and pipes.',
        'Create reusable UI components such as navbars, sidebars, cards, forms, modals, and pagination.'
      ],
      quote: 'Delivering scalable and maintainable solutions that exceed client expectations.'
    },
    {
      company: 'Telecom Egypt',
      role: 'IT & Technical Support',
      period: 'Aug 2024 - Jul 2025',
      location: 'On-site',
      logo: './Telecom-Egypt-Logo.png',
      expanded: false,
      description: 'Providing technical support and managing network infrastructure for one of Egypt\'s leading telecommunications companies.',
      responsibilities: [
        'Solved internet problems and make and create switching and routing operations.',
        'Solved internet problems by ASSIA, Customer 360, Matrix etc.',
        'Created DHCP server and DNS for games.'
      ],
      quote: 'Ensuring seamless connectivity and technical excellence for customers.'
    },
    {
      company: 'Egyptian Armed Forces',
      role: 'Information Technology Technical Support',
      period: 'Apr 2022 - Apr 2024',
      location: 'On-site',
      logo: './Armed_Forces.png',
      expanded: false,
      description: 'Managed critical IT infrastructure and provided technical support across multiple departments in a high-security environment.',
      responsibilities: [
        'Managed and maintained a network of over 100 PCs, printers, and scanners across 8 departments.',
        'Diagnosed and resolved technical issues efficiently, minimizing downtime and improving productivity.',
        'Monitored and verified the functionality of all devices and software to maintain operational continuity.'
      ],
      quote: 'Maintaining operational excellence through proactive IT management and support.'
    },
    {
      company: 'Happy Software\'s',
      role: 'Front End Developer',
      period: 'Aug 2021 - Feb 2022',
      location: 'Remotely',
      logo: './Happy.png',
      expanded: false,
      description: 'Developed modern web interfaces and established reusable code libraries to streamline development processes.',
      responsibilities: [
        'Designed and implemented web pages using HTML, CSS, and JavaScript.',
        'Created responsive designs for compatibility across various devices.',
        'Built reusable code and libraries for future use.'
      ],
      quote: 'Building beautiful, responsive interfaces that enhance user experience.'
    }
  ];

  ngOnInit(): void {
    // Open FIRST experience by default
    if (this.experiences.length > 0) {
      this.experiences[0].expanded = true;
    }
  }

  toggle(item: Experience): void {
    // Close all other items and toggle the clicked one
    this.experiences.forEach(exp => {
      exp.expanded = exp === item ? !exp.expanded : false;
    });
  }
}