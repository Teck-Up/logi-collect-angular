import { Routes } from '@angular/router';
import { ConnexionComponent } from './fonctionnalites/authentification/connexion.component/connexion.component';
import { DashboardComponent } from './fonctionnalites/admin/dashboard.component/dashboard.component';
import { GestionColisComponent } from './fonctionnalites/admin/gestion-colis.component/gestion-colis.component';
import {
  GestionChauffeursComponent
} from './fonctionnalites/admin/gestion-chauffeurs.component/gestion-chauffeurs.component';
import {
  GestionBoutiquesComponent
} from './fonctionnalites/admin/gestion-boutiques.component/gestion-boutiques.component';
import { AccueilAdminComponent } from './fonctionnalites/admin/accueil-admin.component/accueil-admin.component';
import { ColisDetailsComponent } from './fonctionnalites/admin/colis-details.component/colis-details.component'; // Correction du chemin d'importation si nécessaire

export const routes: Routes = [

  { path: 'connexion', component: ConnexionComponent },
  { // Route parente pour le dashboard
    path: 'admin',
    component: DashboardComponent,
    children: [
      { path: 'accueil', component: AccueilAdminComponent },
      { path: 'colis', component: GestionColisComponent },
      { path: 'chauffeurs', component: GestionChauffeursComponent },
      { path: 'boutiques', component: GestionBoutiquesComponent },
      // CORRECTION ICI : Le chemin doit être relatif à 'admin'
      { path: 'colis/:id', component: ColisDetailsComponent },
      { path: '', redirectTo: 'accueil', pathMatch: 'full' }
    ]
  },
  { path: 'boutique', component: ConnexionComponent },
  { path: 'chauffeur', component: ConnexionComponent },
  { path: '', redirectTo: 'connexion', pathMatch: 'full' },
];
