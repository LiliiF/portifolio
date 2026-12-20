import { Component } from '@angular/core';
import { Nav } from "../../components/nav/nav";
import { Hero } from '../../components/hero/hero';
import { Projects } from '../../components/projects/projects';
import { About } from '../../components/about/about';

@Component({
  imports: [Nav, Hero, Projects, About],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
