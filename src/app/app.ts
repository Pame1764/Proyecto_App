import { Component } from '@angular/core';
import { ProyectosComponent } from './proyectos/proyectos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProyectosComponent],
  templateUrl: './app.html'
})
export class App {}
