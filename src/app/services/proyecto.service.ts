import { HttpClient } from '@angular/common/http';
import { Injectable , inject } from '@angular/core';

import { enviroments } from "../enviroments";

@Injectable({
  providedIn: 'root',
})
export class ProyectoService {

   private http = inject(HttpClient)

  
  getProyectos(){
    return this.http.get( enviroments + 'v1/proyectos');
  }

}
