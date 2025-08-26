import { Injectable } from '@angular/core';
import { iUser } from '../interfaces/iusers';

@Injectable({
  providedIn: 'root',
})
export class UserServices {
  private tiposUsers: string[] = ['Estudiante', 'Profesor'];

  private estadosUsers: string[] = ['Activo', 'Suspendido', 'Egresado'];

  private users: iUser[] = [
    {
      dni: '12345678',
      nombre: 'Juan',
      apellido: 'Pérez',
      email: 'juan.perez@example.com',
      fechanac: new Date('1990-01-01'),
      tipouser: 'Estudiante',
      estadouser: 'Activo',
    },
    {
      dni: '87654321',
      nombre: 'María',
      apellido: 'Gómez',
      email: 'maria.gomez@example.com',
      fechanac: new Date('1995-05-05'),
      tipouser: 'Profesor',
      estadouser: 'Suspendido',
    },
    {
      dni: '73687251',
      nombre: 'Lourdes',
      apellido: 'Zamudio',
      email: 'lourdes.zamudio@example.com',
      fechanac: new Date('1995-05-05'),
      tipouser: 'Estudiante',
      estadouser: 'Egresado',
    },
    {
      dni: '5545679',
      nombre: 'Carlos',
      apellido: 'Sánchez',
      email: 'carlos.sanchez@example.com',
      fechanac: new Date('1992-02-02'),
      tipouser: 'Estudiante',
      estadouser: 'Activo',
    },
  ];

  addUser(user: iUser): string {
    {
      try {
        if (this.getUserByDNI(user.dni)) {
          return 'El usuario ya existe.';
        } else {
          this.users.push(user);
          return 'ok';
        }
      } catch (error) {
        return 'Err';
      }
    }
  }

  getUsers() {
    return this.users;
  }

  getUserByDNI(dni: string): iUser | undefined {
    return this.users.find((user) => user.dni === dni);
  }

  getTiposUsers() {
    const tipo = this.tiposUsers.map((tipo) => tipo);

    return ['all', ...new Set(tipo)];
  }

  getEstadosUsers() {
    const estado = this.estadosUsers.map((estado) => estado);

    return ['all', ...new Set(estado)];
  }

  validate_User_status(dni: string): boolean {
    const rs = this.users.find(
      (user) => user.dni === dni
    );
    return rs?.estadouser === 'Suspendido';
  }

}
