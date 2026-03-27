import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-proyectos-table-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proyectos-table-component.html',
  styleUrl: './proyectos-table-component.css',
})
export class ProyectosTableComponent {

  @Input() proyectos: any[] = [];

  @Output() eliminarProyecto = new EventEmitter<number>();
  @Output() editarProyecto = new EventEmitter<any>();

  eliminar(id: number) {
    this.eliminarProyecto.emit(id);
  }

  editar(p: any) {
    this.editarProyecto.emit(p);
  }

}