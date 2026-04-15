import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ColisService } from '../../../generale/services/colis.service';
import { ToastrService } from 'ngx-toastr';
import { AssignDriverModalComponent } from '../assign-driver-modal.component/assign-driver-modal.component';

@Component({
  selector: 'app-colis-details',
  standalone: true,
  imports: [CommonModule, DatePipe, AssignDriverModalComponent],
  templateUrl: './colis-details.component.html',
  styleUrl: './colis-details.component.css',
})
export class ColisDetailsComponent implements OnInit {
  colis = signal<any | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  showAssignDriverModal = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private colisService: ColisService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const colisId = params.get('id');
      if (colisId) {
        this.loadColisDetails(colisId);
      } else {
        this.error.set('ID de colis manquant.');
        this.loading.set(false);
      }
    });
  }

  loadColisDetails(colisId: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.colisService.getColisById(colisId).subscribe({
      next: (response) => {
        if (response && response.data) {
          this.colis.set(response.data);
        } else {
          this.error.set('Détails du colis introuvables.');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des détails du colis:', err);
        this.error.set(err.message || 'Erreur lors du chargement des détails du colis.');
        this.loading.set(false);
      }
    });
  }

  getShopName(): string {
    console.log(this.colis());
    return this.colis()?.shopId?.shopName || 'N/A';
  }

  getShopEmail(): string {
    return this.colis()?.shopId?.email || 'N/A';
  }

  getClientName(): string {
    return this.colis()?.clientId?.fullName || 'N/A';
  }

  getClientPhone(): string {
    return this.colis()?.clientId?.phone || 'N/A';
  }

  getDriverName(): string {
    return this.colis()?.assignedDriverUserId?.fullName || 'Non assigné';
  }

  getDriverMail(): string {
    return this.colis()?.assignedDriverUserId?.email || 'N/A';
  }

  getDriverAvailability(): string {
    return this.colis()?.driver?.driverProfile?.availability || 'N/A';
  }

  goBack(): void {
    this.router.navigate(['/admin/accueil']);
  }

  handleUnassignDriver(): void {
    const currentColis = this.colis();
    if (!currentColis || !currentColis._id) {
      this.toastr.error('Impossible de désaffecter le chauffeur: ID de colis manquant.', 'Erreur');
      return;
    }

    this.colisService.unassignDriver(currentColis._id).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.colis.set(response.data);
          this.toastr.success('Le chauffeur a été désaffecté du colis.', 'Chauffeur désaffecté');
          this.loadColisDetails(currentColis._id);
        } else {
          this.toastr.error(response.message || 'Erreur inconnue lors de la désaffectation du chauffeur.', 'Erreur');
        }
      },
      error: (err) => {
        console.error('Erreur lors de la désaffectation du chauffeur:', err);
        this.toastr.error(err.error?.message || 'Impossible de désaffecter le chauffeur.', 'Erreur');
      }
    });
  }

  openAssignDriverModal(): void {
    this.showAssignDriverModal.set(true);
  }

  closeAssignDriverModal(): void {
    this.showAssignDriverModal.set(false);
  }

  onDriverAssigned(updatedColis: any): void {
    this.loadColisDetails(updatedColis._id);

    this.toastr.success('Chauffeur affecté avec succès.', 'Affectation réussie');
    this.closeAssignDriverModal();
  }
}
