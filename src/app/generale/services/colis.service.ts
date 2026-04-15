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

  unassignDriver(colisId: string): Observable<any> {
    const url = `${this.apiUrl}/${colisId}/unassign`; // Assurez-vous que cet endpoint correspond à votre backend
    return this.http.patch<any>(url, {} ).pipe(
      map(response => {
        if (response && response.data) {
          return response; // Retourne l'objet complet {success, data} pour le colis mis à jour
        } else {
          console.error('Format de réponse inattendu lors de la désaffectation du chauffeur:', response);
          throw new Error(response.message || 'Erreur inconnue lors de la désaffectation du chauffeur.');
        }
      })
    );
  }

  assignDriver(colisId: string, driverId: string): Observable<any> {
    const url = `${this.apiUrl}/${colisId}/assign`; // Assurez-vous que cet endpoint correspond à votre backend
    return this.http.patch<any>(url, { driverId } ).pipe(
      map(response => {
        if (response && response.data) {
          return response; // Retourne l'objet complet {success, data} pour le colis mis à jour
        } else {
          console.error('Format de réponse inattendu lors de l\'affectation du chauffeur:', response);
          throw new Error(response.message || 'Erreur inconnue lors de l\'affectation du chauffeur.');
        }
      })
    );
  }
}
