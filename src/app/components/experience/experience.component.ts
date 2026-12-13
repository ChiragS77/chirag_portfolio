import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {


  journey = [

    {
      category: '01 / EDUCATION',
      title: 'Bachelor of Computer Applications',
      subtitle: 'BCA · Akola, Maharashtra',
      description:
        'Built my academic foundation in computer applications, programming concepts and software development.',

      icon: '🎓',
      iconBackground: 'bg-[#F4C94F]',
      labelColor: 'text-[#D83B2D]',

      tags: [
        'Computer Science',
        'Programming',
        'Fundamentals'
      ]
    },

    {
      category: '02 / PROFESSIONAL TRAINING',
      title: 'Java Full Stack Development',
      subtitle: 'TheKiranAcademy · Pune',

      description:
        'Completed Java Full Stack Development training, gaining practical knowledge of Java, Spring Boot, Angular and database integration.',

      icon: '💻',
      iconBackground: 'bg-[#E94132]',
      labelColor: 'text-[#D83B2D]',

      tags: [
        'Core Java',
        'Spring Boot',
        'Angular',
        'MySQL'
      ]
    },

    {
      category: '03 / PROFESSIONAL EXPERIENCE',
      title: 'IBM',
      subtitle: 'January 2024 – Present',

      description:
        'Professional experience at IBM. Add your exact designation, responsibilities, technologies and accomplishments here.',

      icon: '🚀',
      iconBackground: 'bg-[#F4C94F]',
      labelColor: 'text-[#D83B2D]',

      tags: [
        'IBM',
        'Professional Experience'
      ]
    }

  ];


  learning = [
    'Microservices',
    'Docker',
    'AWS',
    'System Design',
    'Spring Security',
    'CI/CD'
  ];


}
