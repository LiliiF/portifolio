import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faAngular,
  faCss3Alt,
  faFigma,
  faGitAlt,
  faHtml5,
  faJs,
  faNodeJs,
} from '@fortawesome/free-brands-svg-icons';
import { faCode } from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [FontAwesomeModule],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly skills = [
    { name: 'Angular', icon: faAngular },
    { name: 'TypeScript', icon: faCode },
    { name: 'JavaScript', icon: faJs },
    { name: 'HTML5', icon: faHtml5 },
    { name: 'CSS3', icon: faCss3Alt },
    { name: 'Node.js', icon: faNodeJs },
    { name: 'Git', icon: faGitAlt },
    { name: 'Figma', icon: faFigma },
  ];
}
