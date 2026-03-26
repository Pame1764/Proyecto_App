import { Component } from '@angular/core';
import { ProyectosComponent } from './pages/proyectos/proyectos';
import { NavBarComponent } from './components/nav-bar-component/nav-bar-component';
// import { ProyectosFormComponent } from './components/proyectos/proyectos-form-component/proyectos-form-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ProyectosComponent
    , NavBarComponent
    // , ProyectosFormComponent
  ],
  templateUrl: './app.html'
})
export class App {}
