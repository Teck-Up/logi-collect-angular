import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColisService } from '../../../generale/services/colis.service';
import { parseJson } from '@angular/cli/src/utilities/json-file';
import { Router } from '@angular/router';

@Component({
  selector: 'app-accueil-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accueil-admin.component.html',
  styleUrl: './accueil-admin.component.css',
})
export class AccueilAdminComponent implements OnInit {
  colis = signal<any>({ success: false, count: 0, data: [] }); // Initialisation avec la structure attendue
  list_colis :any[] =[]

  constructor(private colisService: ColisService,private router: Router) { }

  ngOnInit(): void {
    this.colisService.getTousLesColis().subscribe({
      next: (data) => {
        this.list_colis=data;
        this.colis.set(data); // Met à jour le signal avec l'objet complet {success, count, data}
        console.log('Colis récupérés (via signal) :', this.colis());
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des colis :', err);
      }
    });
  }

  // --- Computed Signals pour les KPIs ---
  // Nombre total de colis
  totalColis = computed(() => this.colis().data.length); // Accéder à .data.length

  // Colis par statut
  colisEnDemande = computed(() =>
    this.colis().data.filter((c: any) => c.status === 'demande').length // Accéder à .data.filter
  );

  colisAffectes = computed(() =>
    this.colis().data.filter((c: any) => c.status === 'affecte').length
  );

  colisEnCours = computed(() =>
    this.colis().data.filter((c: any) => c.status === 'en cours').length
  );

  colisLivres = computed(() =>
    this.colis().data.filter((c: any) => c.status === 'livre').length
  );

  colisAnnules = computed(() =>
    this.colis().data.filter((c: any) => c.status === 'annule').length
  );

  colisRamasses = computed(() =>
    this.colis().data.filter((c: any) => c.status === 'ramasse').length
  );

  colisEchec = computed(() =>
    this.colis().data.filter((c: any) => c.status === 'echec').length
  );

  voirDetailsColis(colisId: string): void {
    this.router.navigate(['/admin/colis', colisId]); // Navigue vers l'URL /admin/colis/:id
  }
  // protected readonly parseJson = parseJson;
}
