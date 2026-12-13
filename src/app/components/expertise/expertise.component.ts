import { Component } from '@angular/core';

@Component({
  selector: 'app-expertise',
  templateUrl: './expertise.component.html',
  styleUrls: ['./expertise.component.css']
})
export class ExpertiseComponent {

expertise = [
  {
    number: '01',
    title: 'Backend Development',
    description:
      'Building secure, maintainable backend applications with business logic, REST APIs and authentication.',
    tags: [
      'Java',
      'Core Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Hibernate',
      'Spring Data JPA',
      'REST APIs'
    ]
  },
  {
    number: '02',
    title: 'Frontend Development',
    description:
      'Developing responsive user interfaces and connecting frontend applications with backend services.',
    tags: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS'
    ]
  },
  {
    number: '03',
    title: 'Database & Persistence',
    description:
      'Designing relational databases, managing entities and handling application data efficiently.',
    tags: [
      'MySQL',
      'SQL',
      'JPA',
      'Hibernate',
      'Database Design'
    ]
  },
  {
    number: '04',
    title: 'Microservices Architecture',
    description:
      'Building distributed applications with service discovery, API routing and independent services.',
    tags: [
      'Microservices',
      'API Gateway',
      'Eureka',
      'Service Discovery',
      'JWT'
    ]
  },
  {
    number: '05',
    title: 'DevOps & Cloud',
    description:
      'Containerizing applications and working with cloud infrastructure and deployment environments.',
    tags: [
      'Docker',
      'Docker Compose',
      'AWS EC2',
      'AWS S3',
      'AWS RDS',
      'AWS IAM'
    ]
  },
  {
    number: '06',
    title: 'Development Tools',
    description:
      'Using development tools to manage source code, build applications and test APIs.',
    tags: [
      'Git',
      'GitHub',
      'Maven',
      'IntelliJ IDEA',
      'Postman',
      'VS Code'
    ]
  }
];


}
