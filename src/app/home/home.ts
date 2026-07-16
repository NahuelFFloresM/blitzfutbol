import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Header } from '../header/header';
import { DataList } from '../data-list/data-list';
import { BodyCancha } from '../body-cancha/body-cancha';

@Component({
  selector: 'app-home',
  imports: [Header, DataList, BodyCancha],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.scss',
})
export class Home {}
