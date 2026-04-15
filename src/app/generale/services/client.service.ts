import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs'; // Ajout de throwError
import { map, catchError } from 'rxjs/operators'; // Ajout de map et catchError
 // Utilisation de l'environnement pour l'URL de l'API

// Interface pour la structure de la réponse API (générique )
// Reprise de celle que nous avons définie précédemment
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Interface pour un client (à adapter selon votre modèle de données)
interface Client {
  _id: string;
  fullName: string;
  email: string;
  phone?: string; // Optionnel
  address?: string; // Optionnel
  shopId?: string; // Si un client est lié à une boutique
  createdAt: string;
  updatedAt: string;
  // ... ajoutez d'autres propriétés du client
}

@Injectable({ providedIn: 'root' })
export class ClientService {
  private apiUrl = 'http://localhost:5000/api/clients';

  constructor(private http: HttpClient ) {}

  // ----------------------------------------------------------------------------------
  // getClients: Récupérer tous les clients ou les clients d'une boutique spécifique
  // ----------------------------------------------------------------------------------
  getClients(shopId?: string): Observable<ApiResponse<Client[]>> {
    let url = this.apiUrl;
    if (shopId) {
      url = `${this.apiUrl}?shopId=${shopId}`;
    }
    return this.http.get<ApiResponse<Client[]>>(url ).pipe(
      map(response => {
        if (response && response.success && response.data) {
          return response;
        } else {
          console.error('Format de réponse inattendu pour les clients:', response);
          return { success: false, data: [], message: 'Format de réponse inattendu' };
        }
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération des clients:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la récupération des clients.'));
      })
    );
  }

  // ----------------------------------------------------------------------------------
  // getClientById: Récupérer un seul client par ID
  // ----------------------------------------------------------------------------------
  getClientById(id: string): Observable<ApiResponse<Client>> {
    return this.http.get<ApiResponse<Client>>(`${this.apiUrl}/${id}` ).pipe(
      map(response => {
        if (response && response.success && response.data) {
          return response;
        } else {
          console.error('Format de réponse inattendu pour le client:', response);
          return { success: false, data: {} as Client, message: 'Format de réponse inattendu' };
        }
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération du client:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la récupération du client.'));
      })
    );
  }


  createClient(clientData: Client ): Observable<ApiResponse<Client>> {
    return this.http.post<ApiResponse<Client>>(this.apiUrl, clientData ).pipe(
      catchError(error => {
        console.error('Erreur lors de la création du client:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la création du client.'));
      })
    );
  }


  updateClient(id: string, clientData: Partial<Client>): Observable<ApiResponse<Client>> {
    return this.http.put<ApiResponse<Client>>(`${this.apiUrl}/${id}`, clientData ).pipe(
      catchError(error => {
        console.error('Erreur lors de la mise à jour du client:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la mise à jour du client.'));
      })
    );
  }

  // ----------------------------------------------------------------------------------
  // deleteClient: Supprimer un client
  // ----------------------------------------------------------------------------------
  deleteClient(id: string): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}` ).pipe(
      catchError(error => {
        console.error('Erreur lors de la suppression du client:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la suppression du client.'));
      })
    );
  }
}
