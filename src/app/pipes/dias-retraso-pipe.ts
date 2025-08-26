import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'diasRetraso'
})
export class DiasRetrasoPipe implements PipeTransform {

  transform(f_ini: Date): string {
    if (!f_ini) return '';
    const pago_X_dia = 5;
    const f_hoy = new Date();
    f_ini.setHours(0,0,0,0);
    f_hoy.setHours(0,0,0,0);
    const dias_restantes = f_ini.getTime() - f_hoy.getTime();
    let diff = dias_restantes / (1000*60*60*24);
    let rs:string ='';
    if(diff < 0){
      const calc_pago = Math.abs(diff) * pago_X_dia;
      rs = calc_pago.toString() + ' USD ('+ Math.abs(diff).toString() +' dias)'
    }else{
      rs = '0';
    }
    return rs.toString();
  }

}
