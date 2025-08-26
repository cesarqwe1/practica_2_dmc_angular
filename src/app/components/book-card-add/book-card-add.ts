import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BooksService } from '../../services/books-service';
import {ValidatorList } from '../../validators/create-validators';
import { iBook } from '../../interfaces/ibooks';

@Component({
  selector: 'app-book-card-add',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-card-add.html',
  styleUrl: './book-card-add.css',
})
export class BookCardAdd implements OnInit {
  bookID: string = '';
  book: any = null;
  crudBookForm: FormGroup = new FormGroup({});
  flag_enviado: boolean = false;
  selectedGeneros: string = 'all';
  private BookService = inject(BooksService);
  generos: string[] = [];
  edValuesBook: iBook | undefined;
  mensajeExito: string = '';
  mensajeError: string = '';
  textHeader: string = '';
  viewISBN: boolean = true;
  pipe = new DatePipe('en-US');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.crudBookForm = this.fb.group({
      titulo: ['', [Validators.required]],
      autor: ['', [Validators.required]],
      ISBN: ['', [Validators.required]],
      fechaPublicacion: ['', [Validators.required]],
      genero: ['', [Validators.required, ValidatorList('all')]],
      disponibilidad: [false],
    });
  }

  get titulo() {
    return this.crudBookForm.get('titulo');
  }

  get autor() {
    return this.crudBookForm.get('autor');
  }

  get fechaPublicacion() {
    return this.crudBookForm.get('fechaPublicacion');
  }

  get ISBN() {
    return this.crudBookForm.get('ISBN');
  }

  get genero() {
    return this.crudBookForm.get('genero');
  }

  get disponibilidad() {
    return this.crudBookForm.get('disponibilidad');
  }

  onSubmit() {
    this.mensajeExito = '';
    this.mensajeError = '';
    if (this.crudBookForm.valid) {
      this.flag_enviado = true;
      console.log('Formulario válido:', this.crudBookForm.value);
      setTimeout(() => {
        if (this.existsIdinURL()) {
          this.editBook();
        } else {
          const rsadd: string = this.addBook();
          if (rsadd === 'ok') {
            this.crudBookForm.reset();
          }
        }
        this.flag_enviado = false;
      }, 2000);
    } else {
      this.crudBookForm.markAllAsDirty();
      this.mensajeError = 'Por favor, complete todos los campos requeridos';
    }

    //this.crudBookForm.reset();
  }

  existsIdinURL(): boolean {
    if (this.route.snapshot.paramMap.get('id') !== null) {
      return true;
    } else {
      return false;
    }
  }

  ngOnInit() {
    this.mensajeExito = '';
    this.mensajeError = '';
    this.loadGeneros();
    this.textHeader = 'Agregar Libro: ';
    this.viewISBN = true;
    //this.crudBookForm.patchValue({genero: 'all'});
    if (this.existsIdinURL()) {
      this.textHeader = 'Editar Libro: ';
      this.bookID = this.route.snapshot.paramMap.get('id') || '';
      this.buscarProducto();
      console.log(this.crudBookForm.value);
      this.viewISBN = false;
      //this.crudBookForm.get('ISBN')?.disable();
    }
  }

  buscarProducto() {
    const id = this.bookID;
    this.book = this.BookService.getBookById(id);
    this.crudBookForm.patchValue({
      titulo: this.book.titulo,
      autor: this.book.autor,
      ISBN: this.book.ISBN,
      fechaPublicacion: this.pipe.transform(
        new Date(this.book.fechaPublicacion),
        'yyyy-MM-dd'
      ),
      genero: this.book.genero,
      disponibilidad: this.book.disponibilidad === true,
    });
  }

  volver() {
    this.router.navigate(['/books-list']);
  }

  isFieldInvalid(ControlName: string): boolean {
    const control = this.crudBookForm.get(ControlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  hasError(ControlName: string, errorType: string): boolean {
    const control = this.crudBookForm.get(ControlName);
    return !!(
      control &&
      control.hasError(errorType) &&
      (control.dirty || control.touched)
    );
  }

  hasErrorList(ControlName: string, errorType: string): boolean {
    return !!this.crudBookForm.get(ControlName)?.hasError(errorType);
  }

  loadGeneros() {
    this.generos = this.BookService.getGeneros();
  }

  editBook() {
    this.BookService.editBook(this.bookID, this.crudBookForm.value);
    this.mensajeExito = 'Libro editado con éxito';
  }

  addBook(): string {
    const rs = this.BookService.addBook(this.crudBookForm.value);
    if (rs === 'ok') this.mensajeExito = 'Libro agregado con éxito';
    else this.mensajeError = rs;
    return rs;
  }
}
