import { Component, inject, OnInit } from '@angular/core';
import { PrestamoServices } from '../../services/prestamo-services';
import { IPrestamos } from '../../interfaces/iprestamo';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PrestarbookCard } from "../prestarbook-card/prestarbook-card";

@Component({
  selector: 'app-prestarbook-list',
  imports: [CommonModule, FormsModule, RouterLink, PrestarbookCard],
  templateUrl: './prestarbook-list.html',
  styleUrl: './prestarbook-list.css'
})
export class PrestarbookList implements OnInit {
  private PrestamoService = inject(PrestamoServices);
  
  prestamos: IPrestamos[] = [];
  filteredPrestamos: IPrestamos[] = [];
  estadosPrestamo: string[] = [];
  searchCodLibro: string = '';
  searchDni: string = '';
  selectedEstados: string = 'all';

  ngOnInit() {
    this.loadPrestamos();
    this.loadEstadosPrestamo();
  }

  loadPrestamos() {
    this.prestamos = this.PrestamoService.getPrestamos();
    this.filteredPrestamos = this.prestamos;
  }

  loadEstadosPrestamo() {
    this.estadosPrestamo = this.PrestamoService.getEstadosPrestamo();
  }

  onSearchChange() {
    this.applyFilters();
  }

  applyFilters(){
    let filtered = this.prestamos;
    let search = '';
    if (this.searchCodLibro) {
      search = this.searchCodLibro.toLowerCase();
      filtered = filtered.filter(prestamo => prestamo.idLibro.ISBN.toLowerCase().includes(search));
    }

    if (this.searchDni) {
      search = this.searchDni.toLowerCase();
      filtered = filtered.filter(prestamo => prestamo.idUsuario.dni.toString().toLowerCase().includes(search));
    }

    if (this.selectedEstados !== 'all') {
      if (this.selectedEstados === 'Activo'){
        filtered = filtered.filter(prestamo => prestamo.fechaDevolucion >= new Date());
      }else{
        filtered = filtered.filter(prestamo => prestamo.fechaDevolucion < new Date());
      }
    }

    this.filteredPrestamos = filtered;
  }

  get totalFilteredProducts(): number {
    return this.filteredPrestamos.length;
  }

}
