import { Component, inject, ViewChild } from '@angular/core';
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

  @ViewChild('closePostModal') closeModal: { nativeElement: { click: () => void; }; } | undefined;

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
  // TODO emitir evento de carga de jugador para que el servicio recarge la lista.
  onSubmit(){
    if (this.formNewPl.valid){
      this.teamService.postNewPlayer(this.formNewPl.value);
      this.formNewPl.reset();
      this.closeModal?.nativeElement.click();
    } else {
      this.formNewPl.markAllAsTouched();
    }
  }

  markAllAsTouched(group: FormGroup) {
  group.markAsTouched({ onlySelf: true });
  Object.keys(group.controls).forEach(field => {
    const control = group.get(field);
    if (control instanceof FormControl) {
      control.markAsTouched({ onlySelf: true });
    } else if (control instanceof FormGroup) {
      this.markAllAsTouched(control);
    }
  });
}
}


