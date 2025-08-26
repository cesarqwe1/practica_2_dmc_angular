import { inject, Injectable } from '@angular/core';
import { IPrestamos } from '../interfaces/iprestamo';
import { DatePipe } from '@angular/common';
import { UserServices } from './user-services';
import { BooksService } from './books-service';
import { iUser } from '../interfaces/iusers';

@Injectable({
  providedIn: 'root',
})
export class PrestamoServices {
  private UserService = inject(UserServices);
  private BookService = inject(BooksService);
  private estadosPrestamo: string[] = ['Activo', 'Retraso'];
  private prestamos: IPrestamos[] = [
    {
      id: 1,

      idUsuario: {
        dni: '12345678',
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan.perez@example.com',
        fechanac: new Date('1990-01-01'),
        tipouser: 'Estudiante',
        estadouser: 'Activo',
      },

      idLibro: {
        titulo: 'Cien años de soledad',
        autor: 'Gabriel García Márquez',
        ISBN: '925001',
        fechaPublicacion: '01/02/1967',
        genero: 'Realismo mágico',
        disponibilidad: true,
      },

      fechaDevolucion: new Date('2025-09-25'),
      fechaRegistro: new Date(),
    },
    {
      id: 2,

      idUsuario: {
        dni: '87654321',
        nombre: 'María',
        apellido: 'Gómez',
        email: 'maria.gomez@example.com',
        fechanac: new Date('1995-05-05'),
        tipouser: 'Profesor',
        estadouser: 'Suspendido',
      },

      idLibro: {
        titulo: 'Don Quijote de la Mancha',
        autor: 'Miguel de Cervantes',
        ISBN: '925002',
        fechaPublicacion: '01/01/1605',
        genero: 'Aventura',
        disponibilidad: true,
      },

      fechaDevolucion: new Date('2025-07-25'),
      fechaRegistro: new Date(),
    },
  ];

  getPrestamos(): IPrestamos[] {
    return this.prestamos;
  }

  loadPrestamosByDNI(dni: string): IPrestamos[] {
    this.prestamos = this.getPrestamos();
    const filteredPrestamos: IPrestamos[] = this.prestamos.filter(
      (prestamo) => prestamo.idUsuario.dni === dni
    );
    return filteredPrestamos;
  }

  getEstadosPrestamo(): string[] {
    return this.estadosPrestamo;
  }
  // addPrestamo(prestamo: IPrestamos): string {
  addPrestamo(ISBN: string, dni: string, fechaDevolucion: string): string {
    const formattedDate = new Date(fechaDevolucion);
    //const formatBigint = BigInt('44444444');
    formattedDate.setMinutes(
      formattedDate.getMinutes() + formattedDate.getTimezoneOffset()
    );

    {
      try {
        if (this.validate_Libro_status(ISBN)) {
          return 'El libro no está disponible.';
        } else {
          if (this.validate_User_status(dni)) {
            return 'El usuario está suspendido.';
          } else {
            const getUser = this.UserService.getUserByDNI(dni)!;
            const getBook = this.BookService.getBookById(ISBN)!;
            this.prestamos.push({
              id: this.prestamos.length + 1,
              idUsuario: {
                dni: getUser.dni,
                nombre: getUser.nombre,
                apellido: getUser.apellido,
                email: getUser.email,
                fechanac: getUser.fechanac,
                tipouser: getUser.tipouser,
                estadouser: getUser.estadouser,
              },
              idLibro: {
                titulo: getBook.titulo,
                autor: getBook.autor,
                ISBN: getBook.ISBN,
                fechaPublicacion: getBook.fechaPublicacion,
                genero: getBook.genero,
                disponibilidad: getBook.disponibilidad,
              },
              fechaDevolucion: formattedDate,
              fechaRegistro: new Date(),
            });
            return 'ok';
          }
        }
      } catch (error) {
        return 'Err:' + error;
      }
    }
  }

  validate_Libro_status(ISBN: string): boolean {
    return this.BookService.validate_Libro_status(ISBN);
  }

  validate_User_status(dni: string): boolean {
    const rs = this.prestamos.find(
      (prestamo) => prestamo.idUsuario.dni === dni
    );
    return this.UserService.validate_User_status(dni);
  }

  getPrestamoById(id: number): IPrestamos | undefined {
    return this.prestamos.find((prestamo) => prestamo.id === id);
  }

  getPrestamoByDNI(dni: string): IPrestamos | undefined {
    return this.prestamos.find((prestamo) => prestamo.idUsuario.dni === dni);
  }

  editPrestamo(id: number,ISBN: string,dni: string,fechaDevolucion: string): string {
    const index = this.prestamos.findIndex((prestamo) => prestamo.id === id);
    if (index !== -1) {
      const formattedDate = new Date(fechaDevolucion);
      formattedDate.setMinutes(
        formattedDate.getMinutes() + formattedDate.getTimezoneOffset()
      );
      //const formatBigint = BigInt(dni);
      if (this.validate_Libro_status(ISBN)) {
        return 'El libro no está disponible.';
      } else {
        if (this.validate_User_status(dni)) {
          return 'El usuario está suspendido.';
        } else {
          const getUser = this.UserService.getUserByDNI(dni)!;
          const getBook = this.BookService.getBookById(ISBN)!;
          const getEditUser: IPrestamos = {
            id: id,
            idUsuario: {
              dni: getUser.dni,
              nombre: getUser.nombre,
              apellido: getUser.apellido,
              email: getUser.email,
              fechanac: getUser.fechanac,
              tipouser: getUser.tipouser,
              estadouser: getUser.estadouser,
            },
            idLibro: {
              titulo: getBook.titulo,
              autor: getBook.autor,
              ISBN: getBook.ISBN,
              fechaPublicacion: getBook.fechaPublicacion,
              genero: getBook.genero,
              disponibilidad: getBook.disponibilidad,
            },
            fechaDevolucion: formattedDate,
            fechaRegistro: new Date(),
          };
          this.prestamos[index] = getEditUser;
          return 'ok';
        }
      }
    }else{
      return 'Err';
    }
  }
}
