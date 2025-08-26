import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidatorList } from '../../validators/create-validators';
import { ActivatedRoute, Router } from '@angular/router';
import { UserServices } from '../../services/user-services';
import { BooksService } from '../../services/books-service';
import { iUser } from '../../interfaces/iusers';
import { iBook } from '../../interfaces/ibooks';
import { PrestamoServices } from '../../services/prestamo-services';

@Component({
  selector: 'app-prestarbook-card-add',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './prestarbook-card-add.html',
  styleUrl: './prestarbook-card-add.css'
})
export class PrestarbookCardAdd implements OnInit {
  private PrestarService = inject(PrestamoServices);
  private UserService = inject(UserServices);
  private BookService = inject(BooksService);
  crudPrestarForm: FormGroup = new FormGroup({});
  flag_enviado: boolean = false;
  mensajeExito: string = '';
  mensajeError: string = '';
  prestarID: string = '';
  textHeader: string = '';
  generos: string[] = [];
  libros: iBook[] = [];
  usuarios: iUser[] = [];
  presta: any = null;
  pipe = new DatePipe('en-US');
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.crudPrestarForm = this.fb.group({
      idLibro: ['', [Validators.required, ValidatorList('all')]],
      idUsuario: ['', [Validators.required, ValidatorList('all')]],
      fechaDevolucion: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.getUsers();
    this.getBooks();
    this.mensajeExito = '';
    this.mensajeError = '';
    this.textHeader = 'Registrar prestamo: ';
    //this.crudBookForm.patchValue({genero: 'all'});
    if (this.existsIdinURL()) {
      this.textHeader = 'Editar prestamo: ';
      this.prestarID = this.route.snapshot.paramMap.get('id') || '';
      this.buscarProducto();
      this.deshabSelect();
      console.log("a1:", this.crudPrestarForm.value);
      //this.crudBookForm.get('ISBN')?.disable();
    }
  }

  buscarProducto() {
    const id = Number(this.prestarID);
    this.presta = this.PrestarService.getPrestamoById(id);
    this.crudPrestarForm.patchValue({
      idLibro: this.presta.idLibro.ISBN,
      idUsuario: this.presta.idUsuario.dni,
      fechaDevolucion: this.pipe.transform(
        new Date(this.presta.fechaDevolucion),
        'yyyy-MM-dd'
      )
    });
  }

  onSubmit(): void {
    this.mensajeExito = '';
    this.mensajeError = '';
    if (this.crudPrestarForm.valid) {
      this.flag_enviado = true;
      console.log('Formulario válido:', this.crudPrestarForm.value);
      setTimeout(() => {
        if (this.existsIdinURL()) {
          this.editPrestar();
        } else {
          const rsadd: string = this.addPrestar();
          if (rsadd === 'ok') {
            this.crudPrestarForm.reset();
          }
        }
        this.flag_enviado = false;
      }, 2000);
    } else {
      //this.crudPrestarForm.markAllAsDirty();
      this.mensajeError = 'Por favor, complete todos los campos requeridos';
    }
  }

  addPrestar(): string {
    console.log('Adding prestamo:', this.crudPrestarForm.value);
    const rs = this.PrestarService.addPrestamo(this.idLibro?.value, this.idUsuario?.value, this.fechaDevolucion?.value);
    if (rs === 'ok') this.mensajeExito = 'Prestamo agregado con éxito.';
    else this.mensajeError = rs;
    return rs;
  }

  editPrestar() {
    const rs = this.PrestarService.editPrestamo(Number(this.prestarID), this.idLibro?.value, this.idUsuario?.value, this.fechaDevolucion?.value);
    if (rs === 'ok') this.mensajeExito = 'Prestamo editado con éxito.';
    else this.mensajeError = rs;
  }

  existsIdinURL(): boolean {
    if (this.route.snapshot.paramMap.get('id') !== null) {
      return true;
    } else {
      return false;
    }
  }

  volver() {
    this.router.navigate(['/prestarbook-list']);
  }

  isFieldInvalid(ControlName: string): boolean {
    const control = this.crudPrestarForm.get(ControlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  hasError(ControlName: string, errorType: string): boolean {
    const control = this.crudPrestarForm.get(ControlName);
    return !!(
      control &&
      control.hasError(errorType) &&
      (control.dirty || control.touched)
    );
  }

  hasErrorList(ControlName: string, errorType: string): boolean {
    return !!this.crudPrestarForm.get(ControlName)?.hasError(errorType);
  }

  getUsers() {
    return this.usuarios = this.UserService.getUsers();
  }

  getBooks() {
    return this.libros = this.BookService.getBooks();
  }

  get idLibro() {
    return this.crudPrestarForm.get('idLibro');
  }

  get idUsuario() {
    return this.crudPrestarForm.get('idUsuario');
  }

  get fechaDevolucion() {
    return this.crudPrestarForm.get('fechaDevolucion');
  }

  deshabSelect() {
    this.crudPrestarForm.get('idLibro')?.disable();
    this.crudPrestarForm.get('idUsuario')?.disable();
  }

}
