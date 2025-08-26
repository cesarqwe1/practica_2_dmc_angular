import { Component, EventEmitter, Input, Output } from '@angular/core';
import { iUser } from '../../interfaces/iusers';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-card',
  imports: [DatePipe, RouterLink],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css'
})
export class UserCard {
  @Input() user: iUser = {
    dni: '',
    nombre: '',
    apellido: '',
    email: '',
    fechanac: new Date(),
    tipouser: '',
    estadouser: ''
  }

 @Output() viewDetails = new EventEmitter<iUser>();

}
