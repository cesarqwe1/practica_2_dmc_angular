import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusRefund'
})
export class StatusRefundPipe implements PipeTransform {

  transform(value: Date): string {
    if (!value) return '';

    const f_hoy = new Date();
    const dias_restantes = Math.ceil(value.getTime() - f_hoy.getTime());

    if (dias_restantes > 0) {
      return `Activo | Sin Retraso`;
    } else {
      return 'Con Retraso';
    }
  }

}
