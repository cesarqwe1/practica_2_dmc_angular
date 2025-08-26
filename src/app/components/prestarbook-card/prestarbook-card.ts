import { Component, Input } from '@angular/core';
import { IPrestamos } from '../../interfaces/iprestamo';
import { StatusRefundPipe } from "../../pipes/status-refund-pipe";
import { DatePipe } from '@angular/common';
import { StatusRefundColorPipe } from "../../pipes/status-refund-color-pipe";
import { DiasRestantesPipe } from "../../pipes/dias-restantes-pipe";
import { DiasRetrasoPipe } from "../../pipes/dias-retraso-pipe";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-prestarbook-card',
  imports: [StatusRefundPipe, DatePipe, StatusRefundColorPipe, DiasRestantesPipe, DiasRetrasoPipe, RouterLink],
  templateUrl: './prestarbook-card.html',
  styleUrl: './prestarbook-card.css'
})
export class PrestarbookCard {
    @Input() prestar: IPrestamos = {
      id: 0,
      idLibro: {
        titulo: '',
        autor: '',
        ISBN: '',
        fechaPublicacion: '',
        genero: '',
        disponibilidad: false
      },
      idUsuario: {
        dni: '',
        nombre: '',
        apellido: '',
        email: '',
        fechanac: new Date(),
        tipouser: '',
        estadouser: ''
      },
      fechaDevolucion: new Date(),
      fechaRegistro: new Date()
    };
}
