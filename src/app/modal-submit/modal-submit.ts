import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import { environment } from '../../environments/environment';
import { Footballteam } from '../footballteam';
import { Jugador } from '../models/jugador';

@Component({
  selector: 'app-modal-submit',
  imports: [ReactiveFormsModule ],
  templateUrl: './modal-submit.html',
  styleUrl: './modal-submit.scss',
})

export class ModalSubmit {


  protected apiUrl = environment.apiUrl;

  teamService: Footballteam = inject(Footballteam);

  // Agregar CSS y colores al FORM por valores incompletos
  formNewPl = new FormGroup({
    nombre: new FormControl('',[Validators.required]),
    apellido: new FormControl('',[Validators.required]),
    posicion: new FormControl('',[Validators.required]),
    numero: new FormControl('',[Validators.required, Validators.minLength(1)]),
    fotoUrl: new FormControl('',[Validators.required]),
  });

  // Testing de evento POST en MOCKAPI - Cambiara "recibar OK y cerrar modal"
  onSubmit(){
    this.teamService.postNewPlayer(this.formNewPl.value);
  }
}
