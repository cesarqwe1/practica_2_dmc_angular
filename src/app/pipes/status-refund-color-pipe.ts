import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusRefundColor'
})
export class StatusRefundColorPipe implements PipeTransform {

  transform(value: Date): string {
    if (!value) return '';

    const f_hoy = new Date();
    const dias_restantes = Math.ceil(value.getTime() - f_hoy.getTime());

    if (dias_restantes > 0) {
      return `blue`;
    } else {
      return 'red';
    }
  }

}
