import { Service } from '@angular/core';
import { Jugador } from './models/jugador';
import { environment } from './../environments/environment';
import { HttpClient, httpResource } from '@angular/common/http';

@Service()

export class Footballteam {

  protected apiBaseUrl = environment.apiUrl;

  protected Team = httpResource(()=> `${this.apiBaseUrl}/jugador`, {defaultValue: []});

  getTeamList(){
    return this.Team.value();
  }

}
