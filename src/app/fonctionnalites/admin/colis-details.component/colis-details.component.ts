import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ColisService } from '../../../generale/services/colis.service';

@Component({
  selector: 'app-colis-details',
  standalone: true,
  imports: [CommonModule], // Assurez-vous que DatePipe est importé ici
  templateUrl: './colis-details.component.html',
  styleUrl: './colis-details.component.css',
})
export class ColisDetailsComponent implements OnInit {
  colis = signal<any | null>(null); // Signal pour stocker les détails du colis
  loading = signal<boolean>(true); // Signal pour l'état de chargement
  error = signal<string | null>(null); // Signal pour les erreurs

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private colisService: ColisService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const colisId = params.get('id');
      if (colisId) {
        this.loading.set(true);
        this.error.set(null);
        this.colisService.getColisById(colisId).subscribe({
          next: (response) => { // La réponse est l'objet complet {success, data}
            if (response && response.data) {
              this.colis.set(response.data); // Stocke seulement le tableau de données
              console.log('Détails du colis récupérés :', this.colis());
            } else {
              this.error.set('Détails du colis introuvables ou format inattendu.');
            }
            this.loading.set(false);
          },
          error: (err) => {
            console.error('Erreur lors de la récupération des détails du colis :', err);
            this.error.set('Impossible de charger les détails du colis. ' + (err.message || ''));
            this.loading.set(false);
          }
        });
      } else {
        this.error.set('ID du colis manquant dans l\'URL.');
        this.loading.set(false);
      }
    });
  }

  // --- Méthodes pour extraire les informations (Computed Signals pour la réactivité) ---
  // Ces méthodes sont des exemples et devront être adaptées à la structure exacte de vos données

  // Utilisation de computed pour les propriétés dérivées, si elles sont complexes ou utilisées plusieurs fois
  // Sinon, un simple accès dans le template est suffisant.

  getShopName = computed(() => this.colis()?.shopId?.shopName || 'N/A');
  getShopEmail = computed(() => this.colis()?.shopId?.email || 'N/A');
  getClientName = computed(() => this.colis()?.clientId?.fullName || 'N/A');
  getClientPhone = computed(() => this.colis()?.clientId?.phone || 'N/A');
  getDriverName = computed(() => this.colis()?.assignedDriverUserId?.fullName || 'Non assigné');
  getDriverMail = computed(()=>this.colis()?.assignedDriverUserId?.email)



  // Méthodes pour les actions (Affecter/Désaffecter Chauffeur)
  handleAssignDriver(): void {
    // Logique pour ouvrir le modal d'affectation
    console.log('Affecter chauffeur');
    // Exemple: this.router.navigate(['/admin/assign-driver', this.colis()!._id]);
  }

  handleUnassignDriver(): void {
    // Logique pour désaffecter le chauffeur
    console.log('Désaffecter chauffeur');
    // Exemple: this.colisService.unassignDriver(this.colis()!._id).subscribe(...);
  }

  // Méthode pour la navigation de retour
  goBack(): void {
    this.router.navigate(['/admin/accueil']); // Ou une autre route pertinente
  }
}
