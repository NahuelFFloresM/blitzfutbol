import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { Jugador } from '../models/jugador';
import { Footballteam } from '../footballteam';

@Component({
  selector: 'app-body-cancha',
  imports: [],
  templateUrl: './body-cancha.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './body-cancha.scss',
})
export class BodyCancha {
  
  Opcion: any = 1;
  Jugadores: any = [];
  teamService: Footballteam = inject(Footballteam);

  constructor() {
    this.Jugadores = this.teamService.getTeamList();
  }

  onChange(option: any) {
    this.Opcion = option;
  }
}
