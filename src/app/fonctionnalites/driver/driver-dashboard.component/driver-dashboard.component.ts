import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../generale/services/auth.service';
import { RouterOutlet, RouterLink, Router, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-driver-dashboard.component',
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './driver-dashboard.component.html',
  styleUrl: './driver-dashboard.component.css',
})
export class DriverDashboardComponent implements OnInit {

  private authService = inject(AuthService);
  private router = inject(Router);

  // Utilisation d'un signal pour le nom du chauffeur
  driverName = signal<string>('');

  ngOnInit(): void {
    // Récupérer le nom complet de l'utilisateur connecté
    const currentUser = this.authService.utilisateurConnecte();
    if (currentUser && currentUser.fullName) {
      this.driverName.set(currentUser.fullName);
    } else {
      this.driverName.set('Chauffeur'); // Valeur par défaut si non trouvé
    }
  }

  logout() {
    this.authService.deconnexion();
    this.router.navigate(['/connexion']);
  }
}
