import { Component, inject } from '@angular/core';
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
export class DashboardComponent {
  // On injecte nos services
  private authService = inject(AuthService);
  private router = inject(Router);

  // On expose le Signal de l'utilisateur au HTML
  // Rappel du cours : pour lire un signal, on utilise des parenthèses ()
  utilisateur = this.authService.utilisateurConnecte;

  // Méthode de déconnexion (Étape 2)
  quitter() {
    this.authService.deconnexion();
    this.router.navigate(['/connexion']);
  }

}
