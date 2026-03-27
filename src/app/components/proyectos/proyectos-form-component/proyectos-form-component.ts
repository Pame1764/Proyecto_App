import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-proyectos-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proyectos-form-component.html',
  styleUrls: ['./proyectos-form-component.css']
})
export class ProyectosFormComponent {

  @Input() proyecto: any = {
    id: 0,
    titulo: '',
    responsable: '',
    estado: ''
  };

  @Output() guardarProyecto = new EventEmitter<any>();

  guardar() {
    this.guardarProyecto.emit(this.proyecto);

    this.proyecto = {
      id: 0,
      titulo: '',
      responsable: '',
      estado: ''
    };
  }
}