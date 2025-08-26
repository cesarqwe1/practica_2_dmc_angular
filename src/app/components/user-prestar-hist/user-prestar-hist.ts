import { Component, inject, Input, OnInit } from '@angular/core';
import { IPrestamos } from '../../interfaces/iprestamo';
import { StatusRefundColorPipe } from "../../pipes/status-refund-color-pipe";
import { StatusRefundPipe } from "../../pipes/status-refund-pipe";
import { DiasRestantesPipe } from "../../pipes/dias-restantes-pipe";
import { DiasRetrasoPipe } from "../../pipes/dias-retraso-pipe";
import { CommonModule, DatePipe } from '@angular/common';
import { PrestamoServices } from '../../services/prestamo-services';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-prestar-hist',
  imports: [
    StatusRefundColorPipe,
    StatusRefundPipe,
    DiasRestantesPipe,
    DiasRetrasoPipe,
    DatePipe,
    CommonModule, FormsModule
  ],
  templateUrl: './user-prestar-hist.html',
  styleUrl: './user-prestar-hist.css',
})
export class UserPrestarHist implements OnInit {
  historial: IPrestamos[] = [];
  private PrestamoService = inject(PrestamoServices);

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.historial = this.PrestamoService.loadPrestamosByDNI(id);
  }

}
