import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidatorList } from '../../validators/create-validators';
import { UserServices } from '../../services/user-services';

@Component({
  selector: 'app-user-card-add',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-card-add.html',
  styleUrl: './user-card-add.css',
})
export class UserCardAdd implements OnInit {
  mensajeExito: string = '';
  mensajeError: string = '';
  crudUserForm: FormGroup = new FormGroup({});
  private UsersService = inject(UserServices);
  tipousers: string[] = [];
  estados: string[] = [];
  flag_enviado: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.crudUserForm = this.fb.group({
      dni: ['', [Validators.required, Validators.pattern('^[0-9]{8}$')]],
      nombre: ['', [Validators.required]],
      apellido: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      fechanac: ['', [Validators.required]],
      tipouser: ['', [Validators.required, ValidatorList('all')]],
      estadouser: ['', [Validators.required, ValidatorList('all')]],
    });
  }

  ngOnInit() {
    // Inicialización del componente
    this.loadTipoUsers();
    this.loadEstadosUser();
  }

  onSubmit() {
    this.mensajeExito = '';
    this.mensajeError = '';
    if (this.crudUserForm.valid) {
      this.flag_enviado = true;
      console.log('Formulario válido:', this.crudUserForm.value);
      setTimeout(() => {
        const rsadd: string = this.addUser();
        if (rsadd === 'ok') {
          this.crudUserForm.reset();
        }
        this.flag_enviado = false;
      }, 2000);
    } else {
      this.crudUserForm.markAllAsDirty();
      this.mensajeError = 'Por favor, complete todos los campos requeridos';
    }
  }

  addUser(): string {
    const rs = this.UsersService.addUser(this.crudUserForm.value);
    if (rs === 'ok') this.mensajeExito = 'Usuario agregado con éxito';
    else this.mensajeError = rs;
    return rs;
  }

  isFieldInvalid(ControlName: string): boolean {
    const control = this.crudUserForm.get(ControlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  hasError(ControlName: string, errorType: string): boolean {
    const control = this.crudUserForm.get(ControlName);
    return !!(
      control &&
      control.hasError(errorType) &&
      (control.dirty || control.touched)
    );
  }

  hasErrorList(ControlName: string, errorType: string): boolean {
    return !!this.crudUserForm.get(ControlName)?.hasError(errorType);
  }

  loadTipoUsers() {
    this.tipousers = this.UsersService.getTiposUsers();
  }

  loadEstadosUser() {
    this.estados = this.UsersService.getEstadosUsers();
  }

  volver() {
    this.router.navigate(['/users-list']);
  }
}
