import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'diasRestantes'
})
export class DiasRestantesPipe implements PipeTransform {

  transform(f_ini: Date): string {
    if (!f_ini) return '';
    const f_hoy = new Date();
    f_ini.setHours(0,0,0,0);
    f_hoy.setHours(0,0,0,0);
    const dias_restantes = f_ini.getTime() - f_hoy.getTime();
    let diff = dias_restantes / (1000*60*60*24);
    if(diff < 0){
      diff = 0;
    }
    return diff.toString();
  }

}
