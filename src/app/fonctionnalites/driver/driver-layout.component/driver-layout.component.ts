import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule,DatePipe  } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ColisService } from '../../../generale/services/colis.service'; // Assurez-vous du chemin correct
import { AuthService } from '../../../generale/services/auth.service'; // Pour récupérer l'ID du chauffeur
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-driver-layout.component',
  imports: [CommonModule,DatePipe ],
  standalone: true,
  templateUrl: './driver-layout.component.html',
  styleUrl: './driver-layout.component.css',
})
export class DriverLayoutComponent implements OnInit {
  private colisService = inject(ColisService);
  private authService = inject(AuthService);
  private toastr = inject(ToastrService);
  private router =inject(Router);

  assignedColis = signal<any[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  // Calcul des statistiques
  stats = computed(() => {
    const colis = this.assignedColis();
    return {
      assigned: colis.length,
      inProgress: colis.filter(c => c.status === 'demande' || c.status === 'affecte'|| c.status === 'en_route' || c.status === 'ramasse' ).length,
      delivered: colis.filter(c => c.status === 'livre').length,
      failed: colis.filter(c => c.status === 'echec').length,
    };
  });

  // Colis actifs (ceux qui ne sont pas livrés ou en échec)
  activeColis = computed(() => {
    return this.assignedColis().filter(c => c.status !== 'Livré' && c.status !== 'Échec');
  });

  ngOnInit(): void {
    this.loadDriverColis();
  }

  loadDriverColis() {
    this.loading.set(true);
    this.error.set(null);
    const test=this.authService.utilisateurConnecte();
    console.log("user test",test);
    const driverId = this.authService.utilisateurConnecte()?._id;

    if (!driverId) {
      this.error.set('ID du chauffeur non trouvé. Veuillez vous reconnecter.');
      this.loading.set(false);
      this.toastr.error('ID du chauffeur non trouvé.', 'Erreur');
      return;
    }

    this.colisService.getColisByDriver(driverId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.assignedColis.set(response.data);
        } else {
          this.error.set(response.message || 'Erreur lors du chargement des colis.');
          this.toastr.error(response.message || 'Erreur lors du chargement des colis.', 'Erreur');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des colis du chauffeur:', err);
        this.error.set(err.error?.message || 'Impossible de charger les colis.');
        this.loading.set(false);
        this.toastr.error(err.error?.message || 'Impossible de charger les colis.', 'Erreur');
      }
    });
  }

  voirDetailsColis(colisId: string): void {
    this.router.navigate(['/chauffeur/colis', colisId]); // Navigue vers l'URL /admin/colis/:id
  }
}
