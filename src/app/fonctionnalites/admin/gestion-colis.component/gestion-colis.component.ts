import { Component, computed, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColisService } from '../../../generale/services/colis.service'; // Le chemin est maintenant correct
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { UserService } from '../../../generale/services/user.service';
import { FormsModule } from '@angular/forms'; // Pour les notifications

@Component({
  selector: 'app-gestion-colis.component',
  standalone: true, // Assurez-vous que c'est bien standalone
  imports: [CommonModule, FormsModule], // CommonModule est nécessaire pour @for, @if, etc.
  templateUrl: './gestion-colis.component.html',
  styleUrl: './gestion-colis.component.css',
})
export class GestionColisComponent implements OnInit {
  colis = signal<any[]>([]); // Utilisation d'un signal pour la liste des colis
  loading = signal<boolean>(true); // Signal pour l'état de chargement
  error = signal<string | null>(null); // Signal pour les erreurs
  drivers = signal<any[]>([]);

  // Valeurs des filtres
  searchQuery = signal<string>('');
  selectedStatus = signal<string>('');
  selectedDriverId = signal<string>('');

  filteredColis = computed(() => {
    let list = this.colis();
    const search = this.searchQuery().toLowerCase();
    const status = this.selectedStatus();
    const driverId = this.selectedDriverId();

    return list.filter((item) => {
      const matchesSearch =
        !search ||
        item._id.toLowerCase().includes(search) ||
        item.shopId?.shopName?.toLowerCase().includes(search) ||
        item.clientId?.fullName?.toLowerCase().includes(search);

      const matchesStatus = !status || item.status.toUpperCase() === status;

      const matchesDriver = !driverId || item.assignedDriverUserId?._id === driverId;

      return matchesSearch && matchesStatus && matchesDriver;
    });
  });

  constructor(
    private colisService: ColisService,
    private userService: UserService,
    private toastr: ToastrService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadTousLesColis();
    this.loadDrivers();
  }

  loadDrivers(): void {
    this.userService.getDrivers().subscribe({
      next: (response: any) => {
        if (response) {
          this.drivers.set(response);
        } else {
          this.drivers.set([]);
        }
        console.log('response', response);
        console.log('this.drivers', this.drivers());
      },
      error: (err) => {
        console.error('Erreur lors du chargement des chauffeurs:', err);
        this.toastr.error(err.error?.message || 'Impossible de charger les chauffeurs.', 'Erreur');
        this.drivers.set([]);
      },
    });
  }

  loadTousLesColis(): void {
    this.loading.set(true);
    this.error.set(null);
    this.colisService.getTousLesColis().subscribe({
      next: (response: any) => {
        if (response && response.data) {
          console.log('response', response);
          this.colis.set(response.data);
        } else {
          this.colis.set([]);
          this.toastr.info('Aucun colis trouvé.', 'Information');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des colis:', err);
        this.error.set(err.message || 'Erreur lors du chargement des colis.');
        this.toastr.error(err.error?.message || 'Impossible de charger les colis.', 'Erreur');
        this.loading.set(false);
      },
    });
  }

  voirDetailsColis(colisId: string): void {
    this.router.navigate(['/admin/colis', colisId]); // Navigue vers l'URL /admin/colis/:id
  }
}
