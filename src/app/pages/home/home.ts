import { Component } from '@angular/core';
import { Nav } from "../../components/nav/nav";
import { Hero } from '../../components/hero/hero';
import { Projects } from '../../components/projects/projects';
import { About } from '../../components/about/about';
import { Skills } from '../../components/skills/skills';
import { Contacts } from '../../components/contacts/contacts';

@Component({
  imports: [Nav, Hero, Projects, About, Skills, Contacts],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
