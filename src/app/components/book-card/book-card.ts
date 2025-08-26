import { Component, EventEmitter, Input, Output } from '@angular/core';
import { iBook } from '../../interfaces/ibooks';
import { AvailableBookPipe } from "../../pipes/available-book-pipe";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book-card',
  imports: [AvailableBookPipe, RouterLink],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css'
})
export class BookCard {
  @Input() book: iBook = {
    titulo: '',
    autor: '',
    ISBN: '',
    fechaPublicacion: '',
    genero: '',
    disponibilidad: false
  };

  @Output() editBook = new EventEmitter<string>();
  @Output() viewDetails = new EventEmitter<iBook>();

  // onEdit() {
  //   this.editBook.emit(this.book.ISBN);
  // }

}
