import { Component, inject, OnInit } from '@angular/core';
import { iUser } from '../../interfaces/iusers';
import { UserServices } from '../../services/user-services';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserCard } from '../user-card/user-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-users-list',
  imports: [CommonModule, FormsModule, UserCard, RouterLink],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css'
})
export class UsersList implements OnInit {
  users:iUser[] =[];
  filteredUsers:iUser[] =[];
  searchNombre:string = '';
  searchEmail:string = '';
  selectedTipoUsers:string = 'all';
  selectedEstadoUsers:string = 'all';
  tiposUsers:string[] = [];
  estadosUsers:string[] = [];
  private UserService = inject(UserServices);

  ngOnInit(){
    this.loadUsers();
    this.loadTiposUsers();
    this.loadEstadosUsers();
  }

  loadUsers(){
    this.users = this.UserService.getUsers();
    this.filteredUsers = this.users;
  }

  onSearchChange() {
    this.applyFilters();
  }

  applyFilters(){
    let filtered = this.users;
    let search = '';
    if (this.searchNombre) {
      search = this.searchNombre.toLowerCase();
      filtered = filtered.filter(user =>
        user.nombre.toLowerCase().includes(search) || user.apellido.toLowerCase().includes(search)
      );
    }

    if (this.searchEmail) {
      search = this.searchEmail.toLowerCase();
      filtered = filtered.filter(user =>
        user.email.toLowerCase().includes(search)
      );
    }

    if (this.selectedTipoUsers !== 'all') {
      filtered = filtered.filter(user => user.tipouser === this.selectedTipoUsers);
    }

    if (this.selectedEstadoUsers !== 'all') {
      filtered = filtered.filter(user => user.estadouser === this.selectedEstadoUsers);
    }

    this.filteredUsers = filtered;
  }

  onTipoUserChange() {
    this.applyFilters();
  }

  onEstadoUserChange() {
    this.applyFilters();
  }

  loadTiposUsers() {
    this.tiposUsers = this.UserService.getTiposUsers();
  }

  loadEstadosUsers() {
    this.estadosUsers = this.UserService.getEstadosUsers();
  }

  get totalFilteredUsers(): number {
    return this.filteredUsers.length;
  }

  trackByUserId(index: number, user: iUser): string {
    return user.dni.toString();
  }

}
