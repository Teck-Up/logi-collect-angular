import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Shop } from '../modeles/Shop'; // Importation de votre classe DTO Shop

// Interface pour la structure de la réponse API (générique )
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ShopService {
  private apiUrl = 'http://localhost:5000/api/shops';

  constructor(private http: HttpClient ) { }

  getShops(): Observable<ApiResponse<Shop[]>> {
    return this.http.get<ApiResponse<Shop[]>>(this.apiUrl ).pipe(
      map(response => {
        if (response && response.success && response.data) {
          return response;
        } else {
          console.error('Format de réponse inattendu pour les boutiques:', response);
          return { success: false, data: [], message: 'Format de réponse inattendu' };
        }
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération des boutiques:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la récupération des boutiques.'));
      })
    );
  }

  getOneShop(id: string): Observable<ApiResponse<Shop>> {
    return this.http.get<ApiResponse<Shop>>(`${this.apiUrl}/${id}` ).pipe(
      map(response => {
        if (response && response.success && response.data) {
          return response;
        } else {
          console.error('Format de réponse inattendu pour la boutique:', response);
          return { success: false, data: new Shop(), message: 'Format de réponse inattendu' }; // Utilise new Shop()
        }
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération de la boutique:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la récupération de la boutique.'));
      })
    );
  }

  createShop(shopData: Shop): Observable<ApiResponse<Shop>> {
    return this.http.post<ApiResponse<Shop>>(this.apiUrl, shopData ).pipe(
      catchError(error => {
        console.error('Erreur lors de la création de la boutique:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la création de la boutique.'));
      })
    );
  }

  updateShop(id: string, shopData: Partial<Shop>): Observable<ApiResponse<Shop>> {
    return this.http.put<ApiResponse<Shop>>(`${this.apiUrl}/${id}`, shopData ).pipe(
      catchError(error => {
        console.error('Erreur lors de la mise à jour de la boutique:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la mise à jour de la boutique.'));
      })
    );
  }

  deleteShop(id: string): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}` ).pipe(
      catchError(error => {
        console.error('Erreur lors de la suppression de la boutique:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la suppression de la boutique.'));
      })
    );
  }
}
