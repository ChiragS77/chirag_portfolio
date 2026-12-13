import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {

  projects = [

    // =====================================
    // PROJECT 01 - CITYWATCH
    // =====================================

    {
      category: 'COMMUNITY SAFETY PLATFORM',
      type: 'Microservices Architecture',

      title: 'CityWatch — Community Safety & Complaint Management',

      description:
        'A full-stack civic platform that helps citizens report local issues and enables authorities to manage, assign and track complaints through role-based workflows.',

      problem:
        'Traditional complaint handling can lack transparency, clear ownership and effective tracking. Citizens need a convenient way to report local issues, while administrators and field workers need a structured process to manage and resolve them.',

      architecture: [
        { label: 'FRONTEND', value: 'Angular 15' },
        { label: 'ENTRY POINT', value: 'Spring Cloud API Gateway' },
        { label: 'SERVICE DISCOVERY', value: 'Netflix Eureka' },
        { label: 'BACKEND SERVICES', value: 'User & Complaint Services' },
        { label: 'PERSISTENCE', value: 'MySQL Database' }
      ],

      architectureNote:
        'Gateway routing connects the frontend to independently running backend services.',

      technologies: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'Spring Cloud Gateway',
        'Netflix Eureka',
        'Angular 15',
        'MySQL',
        'JWT',
        'WebSocket',
        'Cloudinary',
        'Docker',
        'Razorpay'
      ],

      features: [
        'Role-based dashboards for citizens, workers, administrators and local representatives.',
        'Complaint reporting for issues such as garbage collection and damaged roads.',
        'Complaint assignment and workflow tracking for field workers.',
        'Proof image uploads and approval workflows.',
        'JWT-based authentication using secure HttpOnly cookies.',
        'Real-time notifications using WebSocket.',
        'Microservice communication through API Gateway and Eureka.'
      ],

      challenges: [
        {
          challenge:
            'Managing multiple backend services and routing requests between them.',

          solution:
            'Used Spring Cloud API Gateway for centralized routing and Netflix Eureka for service discovery.'
        },
        {
          challenge:
            'Managing authentication and permissions for different user roles.',

          solution:
            'Implemented Spring Security with JWT authentication and role-based authorization.'
        },
        {
          challenge:
            'Keeping users informed when complaint assignments or statuses change.',

          solution:
            'Used WebSocket-based notifications to communicate important workflow updates.'
        }
      ],

      headerClass: 'bg-gradient-to-br from-blue-950 via-[#142B55] to-[#111A2E]',
      accentText: 'text-cyan-400',

      github: 'https://github.com/ChiragS77/citywatch_dockerize',
      demo: null
    },


    // =====================================
    // PROJECT 02 - SAKHI
    // =====================================

    {
      category: 'BUSINESS CONSULTING PLATFORM',
      type: 'Full Stack Application',

      title: 'Sakhi — Business Consulting',

      description:
        'A business consulting web platform designed to help startups, entrepreneurs and small businesses discover business registration, licensing, tax compliance and digital services.',

      problem:
        'Starting and managing a business involves navigating different registrations, licenses, compliance requirements and digital services. Sakhi aims to bring these consulting services together through one accessible online platform.',

      architecture: [
        { label: 'FRONTEND', value: 'Angular 15' },
        { label: 'API LAYER', value: 'REST APIs' },
        { label: 'BACKEND', value: 'Java & Spring Boot' },
        { label: 'DATA ACCESS', value: 'Spring Data JPA' },
        { label: 'PERSISTENCE', value: 'MySQL Database' }
      ],

      architectureNote:
        'Angular communicates with Spring Boot REST APIs, which manage application logic and database operations.',

      technologies: [
        'Java',
        'Spring Boot',
        'Spring Data JPA',
        'Hibernate',
        'Angular 15',
        'TypeScript',
        'MySQL',
        'Tailwind CSS',
        'REST APIs',
        'AWS'
      ],

      features: [
        'Business registration and licensing service information.',
        'Tax compliance and business consulting service presentation.',
        'Digital solutions and web development service information.',
        'Responsive user interface for desktop and mobile devices.',
        'Backend REST API integration with MySQL persistence.'
      ],

      challenges: [
        {
          challenge:
            'Organizing multiple business consulting services into a clear user experience.',

          solution:
            'Structured the application around service categories and designed a consistent Angular interface.'
        },
        {
          challenge:
            'Connecting the frontend with backend business logic and persistent data.',

          solution:
            'Used Spring Boot REST APIs with Spring Data JPA and MySQL for application data management.'
        }
      ],

      headerClass: 'bg-gradient-to-br from-purple-950 via-[#38235F] to-[#111A2E]',
      accentText: 'text-violet-400',

      github: '',
      demo: null
    }

  ];

}
