import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
} )
export class ColisService {
  // Correction de l'URL de l'API pour les colis
  private apiUrl = 'http://localhost:5000/api/colis';

  constructor(private http: HttpClient ) { }

  getTousLesColis(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl ).pipe(
      map(response => {

        console.log("getTousLesColis",response);
        // Assurez-vous que votre backend renvoie un objet avec une propriété 'data'
        // qui contient le tableau des colis. Adaptez si nécessaire.
        // D'après les API, le backend renvoie directement le tableau de colis.
        // Donc, nous retournons la réponse directement.
        if (response) {
          return response; // Retourne le tableau des colis directement
        } else {
          console.error('Format de réponse inattendu pour les colis:', response);
          return []; // Retourne un tableau vide en cas d'erreur ou de format inattendu
        }
      })
    );
  }


  getColisById(id: string): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url ).pipe(
      map(response => {
        if (response && response.data) {
          return response; // Retourne l'objet complet {success, data} pour un seul colis
        } else {
          console.error('Format de réponse inattendu pour le colis par ID:', response);
          return { success: false, data: null };
        }
      })
    );
  }
}
