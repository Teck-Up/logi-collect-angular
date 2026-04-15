import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ColisService } from '../../../generale/services/colis.service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { getNextStatuses, getStatusLabel, statusLabels } from '../../../partage/utils/statusHelpers';
import {ColisStatus } from '../../../partage/types/index';

@Component({
  selector: 'app-driver-colis.component',
  standalone: true,
  imports: [CommonModule, DatePipe,FormsModule],
  templateUrl: './driver-colis.component.html',
  styleUrl: './driver-colis.component.css',
})
export class DriverColisComponent implements OnInit {
  colis = signal<any | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  updating = signal<boolean>(false);
  selectedStatus = signal<ColisStatus | ''>('');

  nextStatuses = computed(() => {
    const currentStatus = this.colis()?.status as ColisStatus;
    return currentStatus ? getNextStatuses(currentStatus) : [];
  });

  getLabel(status: string) {
    return getStatusLabel(status as ColisStatus);
  }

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
        this.toastr.error('Colis non trouvé.', 'Erreur');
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
        this.toastr.error(err.message || 'Colis non trouvé.', 'Erreur');
        this.error.set(err.message || 'Erreur lors du chargement des détails du colis.');
        this.loading.set(false);
      }
    });
  }

  handleUpdateStatus(): void {
    const currentColis = this.colis();
    const newStatus = this.selectedStatus();

    if (!currentColis || !newStatus) {
      this.toastr.warning('Veuillez sélectionner un nouveau statut.', 'Attention');
      return;
    }

    this.updating.set(true);
    this.colisService.updateColisStatus(currentColis._id, newStatus).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.toastr.success('Statut du colis mis à jour avec succès.', 'Succès');
          this.colis.set(response.data); // Mettre à jour le colis avec les nouvelles données
        } else {
          this.toastr.error(response.message || 'Erreur lors de la mise à jour du statut.', 'Erreur');
        }
        this.updating.set(false);
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour du statut du colis:', err);
        this.toastr.error(err.error?.message || 'Impossible de mettre à jour le statut du colis.', 'Erreur');
        this.updating.set(false);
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
    this.router.navigate(['/chauffeur/accueil']);
  }


}
