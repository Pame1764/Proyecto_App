import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProyectosFormComponent } from '../../components/proyectos/proyectos-form-component/proyectos-form-component';
import { ProyectosTableComponent } from '../../components/proyectos/proyectos-table-component/proyectos-table-component';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule, FormsModule, ProyectosFormComponent, ProyectosTableComponent],
  templateUrl: './proyectos.html'
})
export class ProyectosComponent {

  proyectos: any[] = [];

  agregarProyecto(p: any) {

  if (p.id && p.id !== 0) {
    // ✏️ EDITAR
    const index = this.proyectos.findIndex(x => x.id === p.id);
    if (index !== -1) {
      this.proyectos[index] = p;
    }
  } else {
    // 🆕 NUEVO
    p.id = this.proyectos.length + 1;
    this.proyectos.push(p);
  }

  // limpiar formulario
  this.proyectoSeleccionado = {
    id: 0,
    titulo: '',
    responsable: '',
    estado: ''
  };
}

  eliminarProyecto(id: number) {
  this.proyectos = this.proyectos.filter(p => p.id !== id);
}

proyectoSeleccionado: any = {
  id: 0,
  titulo: '',
  responsable: '',
  estado: ''
};

editarProyecto(p: any) {
  this.proyectoSeleccionado = { ...p };
}

}
