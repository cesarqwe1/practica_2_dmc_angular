import { Component, inject, OnInit } from '@angular/core';
import { BooksService } from '../../services/books-service';
import { iBook } from '../../interfaces/ibooks';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookCard } from '../book-card/book-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-books-list',
  imports: [CommonModule, FormsModule, BookCard, RouterLink],
  templateUrl: './books-list.html',
  styleUrl: './books-list.css'
})
export class BooksList implements OnInit {
  private BookService = inject(BooksService);

  books:iBook[] =[];
  filteredBooks:iBook[] =[];
  searchTitulo:string = '';
  searchAutor:string = '';
  generos:string[] = [];
  selectedGeneros:string = 'all';
  disponibilidad:boolean = false;

  ngOnInit(){
    this.loadBooks();
    this.loadGeneros();
  }

  loadBooks(){
    this.books = this.BookService.getBooks();
    this.filteredBooks = this.books;
  }

  loadGeneros(){
    this.generos = this.BookService.getGeneros();
  }

  onGeneroChange() {
    this.applyFilters();
  }

  onDisponibilidadChange() {
    this.applyFilters();
  }

  onSearchChange() {
    this.applyFilters();
  }

  onDeleteBook(id: string) {
    this.BookService.deleteBook(id);
    this.loadBooks();
  }

  applyFilters(){
    let filtered = this.books;
    let search = '';
    if (this.searchTitulo) {
      search = this.searchTitulo.toLowerCase();
      filtered = filtered.filter(book => book.titulo.toLowerCase().includes(search));
    }

    if (this.searchAutor) {
      search = this.searchAutor.toLowerCase();
      filtered = filtered.filter(book => book.autor.toLowerCase().includes(search));
    }

    if (this.selectedGeneros !== 'all') {
      filtered = filtered.filter(book => book.genero === this.selectedGeneros);
    }

    if (this.disponibilidad) {
      filtered = filtered.filter(book => book.disponibilidad);
    }

    this.filteredBooks = filtered;
  }

  get totalFilteredProducts(): number {
    return this.filteredBooks.length;
  }

  trackByProductId(index: number, product: iBook): string {
    return product.ISBN;
  }

  // onEditBook(id: string) {
  //   console.log(`Codigo:${id}`);
  // }



}
