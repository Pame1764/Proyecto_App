import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProyectosFormComponent } from '../../components/proyectos/proyectos-form-component/proyectos-form-component';
import { ProyectosTableComponent } from '../../components/proyectos/proyectos-table-component/proyectos-table-component';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule, FormsModule , ProyectosFormComponent , ProyectosTableComponent],
  templateUrl: './proyectos.html'
})
export class ProyectosComponent {}
