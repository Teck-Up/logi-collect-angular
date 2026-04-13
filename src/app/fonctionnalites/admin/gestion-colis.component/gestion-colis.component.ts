import { Component } from '@angular/core';

@Component({
  selector: 'app-gestion-colis.component',
  imports: [],
  templateUrl: './gestion-colis.component.html',
  styleUrl: './gestion-colis.component.css',
})
export class GestionColisComponent {

  colis = [
    { id: 'COL-001', destinataire: 'Sami Ben Ali', statut: 'Livré', date: '2024-04-10' },
    { id: 'COL-002', destinataire: 'Ines Mansour', statut: 'En cours', date: '2024-04-12' },
    { id: 'COL-003', destinataire: 'Omar Trabelsi', statut: 'En attente', date: '2024-04-13' },
  ];
}
