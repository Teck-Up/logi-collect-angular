import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, catchError, switchMap } from 'rxjs/operators';
import { of, throwError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
} )
export class AuthService {
  private http = inject(HttpClient );
  private apiUrl = 'http://localhost:5000/api';

  // Signal pour l'utilisateur (Réactivité Angular 19 )
  private utilisateurConnecteSignal = signal<any | null>(this.getInfosSession());
  utilisateurConnecte = this.utilisateurConnecteSignal.asReadonly();
  estAuthentifie = computed(() => this.utilisateurConnecteSignal() !== null);

  // MÉTHODE DE CONNEXION DOUBLE (Automatique)
  connexion(identifiants: { email: string, password: string }): Observable<any> {
    // 1. On tente d'abord la plateforme (Admin/Chauffeur)
    return this.http.post<any>(`${this.apiUrl}/auth/platform/login`, identifiants ).pipe(
      catchError(() => {
        // 2. Si échec, on tente automatiquement la boutique
        console.log("Tentative de connexion Boutique...");
        return this.http.post<any>(`${this.apiUrl}/auth/shop/login`, identifiants );
      }),
      tap(reponse => {
        // 3. Si l'un réussit, on enregistre tout comme dans le code React
        if (reponse.success && reponse.data) {
          const { token, user, role } = reponse.data;
          this.saveSession(token, user, role);
        }
      }),
      catchError(err => throwError(() => new Error('Identifiants incorrects')))
    );
  }

  private saveSession(token: string, user: any, role: string) {
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('userRole', role);
    this.utilisateurConnecteSignal.set(user);
  }

  private getInfosSession() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  deconnexion() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
    this.utilisateurConnecteSignal.set(null);
  }
}
