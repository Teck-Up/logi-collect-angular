import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';


// Interface pour la structure de la réponse API (générique )
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Interface pour un utilisateur (à adapter selon votre modèle de données)
// J'ai inclus les champs que je vois dans votre capture d'écran MongoDB Compass
export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: 'ADMIN' | 'DRIVER' | 'SHOP_MANAGER' | 'CLIENT'; // Adaptez les rôles selon votre application
  status: 'active' | 'inactive'; // Ou d'autres statuts
  driverProfile?: { // Optionnel, si l'utilisateur est un chauffeur
    // Ajoutez ici les propriétés spécifiques au profil du chauffeur
    // Par exemple: licenseNumber: string; vehicleId: string;
  };
  createdAt: string;
  updatedAt: string;
  // passwordHash: string; // Ne pas inclure dans les objets User récupérés côté client pour des raisons de sécurité
  // Ajoutez d'autres propriétés si nécessaire
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient ) { }

  // ----------------------------------------------------------------------------------
  // getUsers: Récupérer tous les utilisateurs ou filtrer par rôle
  // ----------------------------------------------------------------------------------
  getUsers(role?: string): Observable<ApiResponse<User[]>> {
    let url = this.apiUrl;
    if (role) {
      url = `${this.apiUrl}?role=${role}`;
    }
    return this.http.get<ApiResponse<User[]>>(url ).pipe(
      map(response => {
        if (response && response.success && response.data) {
          return response;
        } else {
          console.error('Format de réponse inattendu pour les utilisateurs:', response);
          return { success: false, data: [], message: 'Format de réponse inattendu' };
        }
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération des utilisateurs:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la récupération des utilisateurs.'));
      })
    );
  }

  // La méthode getDrivers existante peut maintenant appeler getUsers avec le rôle 'DRIVER'
  // getDrivers(): Observable<ApiResponse<User[]>> {
  //   return this.getUsers('DRIVER');
  // }
  getDrivers(): Observable<any[]> {
    const url = `${this.apiUrl}?role=DRIVER`; // Endpoint pour récupérer les chauffeurs
    return this.http.get<any>(url ).pipe(
      map(response => {
        // Assurez-vous que votre backend renvoie un objet avec une propriété 'data'
        // qui contient le tableau des chauffeurs. Adaptez si nécessaire.
        if (response && response.data) {
          return response.data; // Retourne le tableau des chauffeurs
        } else {
          console.error('Format de réponse inattendu pour les chauffeurs:', response);
          return []; // Retourne un tableau vide en cas d'erreur ou de format inattendu
        }
      })
    );
  }

  // ----------------------------------------------------------------------------------
  // getUserById: Récupérer un seul utilisateur par ID
  // ----------------------------------------------------------------------------------
  getUserById(id: string): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(`${this.apiUrl}/${id}` ).pipe(
      map(response => {
        if (response && response.success && response.data) {
          return response;
        } else {
          console.error('Format de réponse inattendu pour l\'utilisateur:', response);
          return { success: false, data: {} as User, message: 'Format de réponse inattendu' };
        }
      }),
      catchError(error => {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la récupération de l\'utilisateur.'));
      })
    );
  }

  // ----------------------------------------------------------------------------------
  // createUser: Créer un nouvel utilisateur
  // Note: Le mot de passe doit être inclus ici pour la création
  // ----------------------------------------------------------------------------------
  createUser(userData: Omit<User, '_id' | 'createdAt' | 'updatedAt'> & { password?: string }): Observable<ApiResponse<User>> {
    return this.http.post<ApiResponse<User>>(this.apiUrl, userData ).pipe(
      catchError(error => {
        console.error('Erreur lors de la création de l\'utilisateur:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la création de l\'utilisateur.'));
      })
    );
  }

  // ----------------------------------------------------------------------------------
  // updateUser: Mettre à jour un utilisateur existant
  // Note: Le mot de passe est optionnel pour la mise à jour
  // ----------------------------------------------------------------------------------
  updateUser(id: string, userData: Partial<User> & { password?: string }): Observable<ApiResponse<User>> {
    return this.http.put<ApiResponse<User>>(`${this.apiUrl}/${id}`, userData ).pipe(
      catchError(error => {
        console.error('Erreur lors de la mise à jour de l\'utilisateur:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la mise à jour de l\'utilisateur.'));
      })
    );
  }

  // ----------------------------------------------------------------------------------
  // deleteUser: Supprimer un utilisateur
  // ----------------------------------------------------------------------------------
  deleteUser(id: string): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}` ).pipe(
      catchError(error => {
        console.error('Erreur lors de la suppression de l\'utilisateur:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la suppression de l\'utilisateur.'));
      })
    );
  }

  // ----------------------------------------------------------------------------------
  // updateDriverAvailability: Mettre à jour la disponibilité d'un chauffeur
  // ----------------------------------------------------------------------------------
  updateDriverAvailability(id: string, isAvailable: boolean): Observable<ApiResponse<User>> {
    return this.http.patch<ApiResponse<User>>(`${this.apiUrl}/${id}/availability`, { isAvailable } ).pipe(
      catchError(error => {
        console.error('Erreur lors de la mise à jour de la disponibilité du chauffeur:', error);
        return throwError(() => new Error(error.error?.message || 'Erreur serveur lors de la mise à jour de la disponibilité.'));
      })
    );
  }
}
