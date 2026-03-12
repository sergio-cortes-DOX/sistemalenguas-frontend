import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  alumnoId: string = '';
  grupoId: string = '';
  
  mensajeExito: string = '';
  mensajeError: string = '';

  async enviarInscripcion() {
    this.mensajeExito = '';
    this.mensajeError = '';

    try {
      // Petición a la API
      const response = await fetch(`http://localhost:8080/api/inscripciones/inscribir?alumnoId=${this.alumnoId}&grupoId=${this.grupoId}`, {
        method: 'POST'
      });

      if (response.ok) {
        const data = await response.json();
        this.mensajeExito = `¡Inscripción Realizada - Alumno: ${data.alumno.nombre} ${data.alumno.apellidos} | Curso: ${data.grupo.idioma.nombre} Nivel: ${data.grupo.nivel} | Estado: ${data.estadoPago}`;
        this.alumnoId = '';
        this.grupoId = '';
      } else {
        const errorMsg = await response.text();
        this.mensajeError = `Error: ${errorMsg}`;
      }
    } catch (error) {
      this.mensajeError = 'Error de conexió';
    }
  }
}