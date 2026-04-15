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
import { ColisDetailsComponent } from './fonctionnalites/admin/colis-details.component/colis-details.component';
import { GestionClientsComponent } from './fonctionnalites/admin/gestion-clients.component/gestion-clients.component';
import {
  GestionUtilisateursComponent
} from './fonctionnalites/admin/gestion-utilisateurs.component/gestion-utilisateurs.component';
import {
  DriverDashboardComponent
} from './fonctionnalites/driver/driver-dashboard.component/driver-dashboard.component';
import { DriverLayoutComponent } from './fonctionnalites/driver/driver-layout.component/driver-layout.component';
import { DriverColisComponent } from './fonctionnalites/driver/driver-colis.component/driver-colis.component'; // Correction du chemin d'importation si nécessaire

export const routes: Routes = [

  { path: 'connexion', component: ConnexionComponent },
  { // Route parente pour le dashboard
    path: 'admin',
    component: DashboardComponent,
    children: [
      { path: 'accueil', component: AccueilAdminComponent },
      { path: 'colis', component: GestionColisComponent },
      { path: 'utilisateurs', component: GestionUtilisateursComponent },
      { path: 'boutiques', component: GestionBoutiquesComponent },
      { path: 'client', component: GestionClientsComponent },
      { path: 'colis/:id', component: ColisDetailsComponent },
      { path: '', redirectTo: 'accueil', pathMatch: 'full' }
    ]
  },
  { // Route parente pour le dashboard
    path: 'chauffeur',
    component: DriverDashboardComponent,
    children: [
      { path: 'accueil', component: DriverLayoutComponent },
      { path: 'colis/:id', component: DriverColisComponent },
      { path: '', redirectTo: 'accueil', pathMatch: 'full' }
    ]
  },
  { path: 'boutique', component: ConnexionComponent },
  { path: '', redirectTo: 'connexion', pathMatch: 'full' },
];
