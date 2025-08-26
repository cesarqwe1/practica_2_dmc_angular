import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'availableBook'
})
export class AvailableBookPipe implements PipeTransform {

  transform(disponibilidad: boolean): string {
    return disponibilidad ? 'Disponible' : 'No disponible';
  }

}
