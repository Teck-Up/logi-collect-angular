import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Colis, UpdateColisDto } from '../../partage/types';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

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
  updateColisStatus(colisId: string, newStatus: string): Observable<ApiResponse<Colis>> {
    return this.http.patch<ApiResponse<Colis>>(`${this.apiUrl}/${colisId}/status`, { status: newStatus } ).pipe(
      catchError(error => {
        console.error(`Erreur lors de la mise à jour du statut du colis ${colisId}:`, error);
        return throwError(() => new Error(error.error?.message || `Erreur serveur lors de la mise à jour du statut du colis ${colisId}.`));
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

  getColisByDriver(driverId: string, status?: string): Observable<ApiResponse<any[]>> {
    let params = new HttpParams();
    // Le nom du paramètre dans l'URL doit correspondre à votre API, ici 'driverId'
    params = params.append('driverId', driverId);
    if (status) {
      params = params.append('status', status);
    }

    return this.http.get<ApiResponse<any[]>>(this.apiUrl, { params } ).pipe(
      catchError(error => {
        console.error(`Erreur lors de la récupération des colis pour le chauffeur ${driverId}:`, error);
        return throwError(() => new Error(error.error?.message || `Erreur serveur lors de la récupération des colis pour le chauffeur ${driverId}.`));
      })
    );
  }
}
