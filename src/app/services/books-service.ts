import { Injectable } from '@angular/core';
import { iBook } from '../interfaces/ibooks';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
  private GeneroBooks: string[] = [
    'Realismo mágico',
    'Aventura',
    'Distopía',
    'Romance',
  ];
  private books: iBook[] = [
    {
      titulo: 'Cien años de soledad',
      autor: 'Gabriel García Márquez',
      ISBN: '925001',
      fechaPublicacion: '01/02/1967',
      genero: 'Realismo mágico',
      disponibilidad: true,
    },
    {
      titulo: 'Don Quijote de la Mancha',
      autor: 'Miguel de Cervantes',
      ISBN: '925002',
      fechaPublicacion: '01/01/1605',
      genero: 'Aventura',
      disponibilidad: true,
    },
    {
      titulo: '1984',
      autor: 'George Orwell',
      ISBN: '925003',
      fechaPublicacion: '01/01/1949',
      genero: 'Distopía',
      disponibilidad: false,
    },
    {
      titulo: 'Orgullo y Prejuicio',
      autor: 'Jane Austen',
      ISBN: '925004',
      fechaPublicacion: '01/01/1813',
      genero: 'Romance',
      disponibilidad: true,
    },
    {
      titulo: 'El amor en los tiempos del cólera',
      autor: 'Gabriel García Márquez',
      ISBN: '925005',
      fechaPublicacion: '01/01/1985',
      genero: 'Realismo mágico',
      disponibilidad: true,
    },
    {
      titulo: 'El túnel',
      autor: 'Ernesto Sabato',
      ISBN: '925006',
      fechaPublicacion: '01/01/1948',
      genero: 'Aventura',
      disponibilidad: false,
    },
    {
      titulo: 'Fahrenheit 451',
      autor: 'Ray Bradbury',
      ISBN: '925007',
      fechaPublicacion: '01/01/1953',
      genero: 'Distopía',
      disponibilidad: true,
    },
    {
      titulo: 'Cumbres borrascosas',
      autor: 'Emily Brontë',
      ISBN: '925008',
      fechaPublicacion: '01/01/1847',
      genero: 'Romance',
      disponibilidad: true,
    },
  ];

  getBooks(): iBook[] {
    return this.books;
  }

  deleteBook(ISBN: string): void {
    this.books = this.books.filter((book) => book.ISBN !== ISBN);
  }

  getGeneros(): string[] {
    const generos = this.GeneroBooks.map((genero) => genero);

    return ['all', ...new Set(generos)];
  }

  getBooksByGenero(genero: string): iBook[] {
    if (genero === 'all') {
      return this.getBooks();
    }
    return this.books.filter((book) => book.genero === genero);
  }

  getBookById(id: string): iBook | undefined {
    return this.books.find((book) => book.ISBN === id);
  }

  addBook(book: iBook): string {
    try {
      if (this.getBookById(book.ISBN)) {
        return 'El libro ya existe.';
      } else {
        this.books.push(book);
        return 'ok';
      }
    } catch (error) {
      return 'Err';
    }
  }

  editBook(ISBN: string, updatedBook: iBook): void {
    const index = this.books.findIndex((book) => book.ISBN === ISBN);
    if (index !== -1) {
      this.books[index] = updatedBook;
    }
  }

  validate_Libro_status(ISBN: string): boolean {
    const rs = this.books.find(
      (book) => book.ISBN === ISBN
    );
    return rs?.disponibilidad === false;
  }

}
