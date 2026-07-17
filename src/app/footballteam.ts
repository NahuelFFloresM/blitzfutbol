import { inject, Service } from '@angular/core';
import { Jugador } from './models/jugador';
import { environment } from './../environments/environment';
import { HttpClient, httpResource } from '@angular/common/http';

@Service()

export class Footballteam {

  protected apiBaseUrl = environment.apiUrl;
  private http = inject(HttpClient);

  // protected Team = httpResource<Jugador[]>(()=> `${this.apiBaseUrl}/jugador`, {defaultValue: []});

  getTeamList(){
    return httpResource<Jugador[]>(()=> `${this.apiBaseUrl}/jugador`, {defaultValue: []}).value();
  }

  postNewPlayer(jugador:any){
    this.http.post<Jugador>(`${this.apiBaseUrl}/jugador`,jugador).subscribe((res) => {
      return res;
    })
  }

}
