import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { Jugador } from '../models/jugador';
import { Footballteam } from '../footballteam';

@Component({
  selector: 'app-data-list',
  imports: [CdkDropList, CdkDrag],
  templateUrl: './data-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './data-list.scss',
})
export class DataList {
  teamService: Footballteam = inject(Footballteam);
  // Variables locales
  Jugadores: any = [];

  constructor() {
    this.Jugadores = this.teamService.getTeamList();
  }

  drop(event: CdkDragDrop<string[]>) {
    // moveItemInArray(this.Jugadores, event.previousIndex, event.currentIndex);
    let oldtarget = this.Jugadores[event.previousIndex];
    this.Jugadores[event.previousIndex] = this.Jugadores[event.currentIndex];
    this.Jugadores[event.currentIndex] = oldtarget;
  }
}
