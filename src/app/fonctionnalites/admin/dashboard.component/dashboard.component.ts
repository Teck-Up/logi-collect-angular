import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../generale/services/auth.service';
import { RouterOutlet, RouterLink, Router, RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements  OnInit{
  // On injecte nos services
  private authService = inject(AuthService);
  private router = inject(Router);

  userName = signal<string>('');

  ngOnInit(): void {
    // Récupérer le nom complet de l'utilisateur connecté
    const currentUser = this.authService.utilisateurConnecte();
    if (currentUser && currentUser.fullName) {
      this.userName.set(currentUser.fullName);
    } else {
      this.userName.set('Chauffeur'); // Valeur par défaut si non trouvé
    }
  }

  // On expose le Signal de l'utilisateur au HTML
  // Rappel du cours : pour lire un signal, on utilise des parenthèses ()
  utilisateur = this.authService.utilisateurConnecte;


  // Méthode de déconnexion (Étape 2)
  quitter() {
    this.authService.deconnexion();
    this.router.navigate(['/connexion']);

  }


}
