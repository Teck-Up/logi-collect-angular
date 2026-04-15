import { Component, Input, Output, EventEmitter, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../generale/services/user.service';
import { ColisService } from '../../../generale/services/colis.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-assign-driver-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assign-driver-modal.component.html',
  styleUrl: './assign-driver-modal.component.css',
})
export class AssignDriverModalComponent implements OnInit {
  @Input() colisId!: string;
  @Input() colisShortId!: string;
  @Output() close = new EventEmitter<void>();
  @Output() driverAssigned = new EventEmitter<any>();

  drivers = signal<any[]>([]);
  selectedDriverId = signal<string | null>(null);
  loadingDrivers = signal<boolean>(false);
  assigning = signal<boolean>(false);

  constructor(
    private userService: UserService,
    private colisService: ColisService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.loadDrivers();
  }

  loadDrivers(): void {
    this.userService.getDrivers().subscribe({
      next: (response: any) => {
        if (response) {
          console.log("okkk");
          this.drivers.set(response);
        } else {
          this.drivers.set([]);
        }
        console.log("response",response);
        console.log("this.drivers",this.drivers());
      },
      error: (err) => {
        console.error('Erreur lors du chargement des chauffeurs:', err);
        this.toastr.error(err.error?.message || 'Impossible de charger les chauffeurs.', 'Erreur');
        this.drivers.set([]);
        this.loadingDrivers.set(false);
      }
    });
  }

  handleAssign(): void {
    if (!this.selectedDriverId() || !this.colisId) {
      this.toastr.warning('Veuillez sélectionner un chauffeur.', 'Attention');
      return;
    }

    this.assigning.set(true);
    this.colisService.assignDriver(this.colisId, this.selectedDriverId()!).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.toastr.success('Chauffeur affecté avec succès.', 'Affectation réussie');
          this.driverAssigned.emit(response.data);
        } else {
          this.toastr.error(response.message || 'Erreur lors de l\'affectation du chauffeur.', 'Erreur');
        }
        this.assigning.set(false);
      },
      error: (err) => {
        console.error('Erreur lors de l\'affectation du chauffeur:', err);
        this.toastr.error(err.error?.message || 'Impossible d\'affecter le chauffeur.', 'Erreur');
        this.assigning.set(false);
      }
    });
  }

  onClose(): void {
    this.close.emit();
  }
}
