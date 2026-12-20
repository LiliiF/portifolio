import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faAngular,
  faCss3Alt,
  faGitAlt,
  faGithub,
  faHtml5,
  faJs,
  faNodeJs,
  faReact,
  faVuejs,
} from '@fortawesome/free-brands-svg-icons';
import { faCode, faDatabase, faServer } from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [FontAwesomeModule],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly frontendSkills = [
    { name: 'Angular', icon: faAngular },
    { name: 'TypeScript', icon: faCode },
    { name: 'JavaScript', icon: faJs },
    { name: 'Vue.js', icon: faVuejs },
    { name: 'HTML5', icon: faHtml5 },
    { name: 'CSS3 / SCSS', icon: faCss3Alt },
    { name: 'React Native', icon: faReact },
  ];

  protected readonly backendSkills = [
    { name: 'Node.js', icon: faNodeJs },
    { name: 'Express.js', icon: faServer },
  ];

  protected readonly databaseSkills = [
    { name: 'PostgreSQL', icon: faDatabase },
    { name: 'SQL', icon: faDatabase },
  ];

  protected readonly toolSkills = [
    { name: 'Git', icon: faGitAlt },
    { name: 'GitHub', icon: faGithub },
    { name: 'VS Code', icon: faCode },
  ];
}
