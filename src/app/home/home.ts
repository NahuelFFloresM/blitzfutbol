import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Header } from '../header/header';
import { DataList } from '../data-list/data-list';
import { BodyCancha } from '../body-cancha/body-cancha';
import { ModalSubmit } from "../modal-submit/modal-submit";

@Component({
  selector: 'app-home',
  imports: [Header, DataList, BodyCancha, ModalSubmit],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.scss',
})
export class Home {}
