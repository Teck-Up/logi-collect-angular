import { Component, computed, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShopService, ApiResponse } from '../../../generale/services/shop.service'; // Importez Shop et ApiResponse
import { ToastrService } from 'ngx-toastr'; // Pour les notifications
import { Shop } from '../../../generale/modeles/Shop';
@Component({
  selector: 'app-gestion-boutiques.component',
  standalone: true, // Assurez-vous que c'est bien standalone
  imports: [CommonModule, FormsModule], // CommonModule est nécessaire pour @for, @if, etc.
  templateUrl: './gestion-boutiques.component.html',
  styleUrl: './gestion-boutiques.component.css',
})
export class GestionBoutiquesComponent implements OnInit {
  // États
  shops = signal<Shop[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  searchQuery = signal('');
  isModalOpen = signal(false);
  submitting = signal(false);

  // Formulaire
  editingShop = signal<Shop | null>(null); // Typé avec votre classe Shop
  formShopName = signal('');
  formEmail = signal('');
  formPassword = signal('');
  formStatus = signal('active');

  // Filtrage automatique
  filteredShops = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.shops().filter(shop =>
      shop.shopName.toLowerCase().includes(query) ||
      shop.email.toLowerCase().includes(query)
    );
  });

  constructor(
    private shopService: ShopService,
    private toastr: ToastrService // Injection de ToastrService
  ) {}

  ngOnInit() {
    this.loadShops();
  }

  loadShops() {
    this.loading.set(true); // Début du chargement
    this.error.set(null); // Réinitialisation de l'erreur
    this.shopService.getShops().subscribe({
      next: (response: ApiResponse<Shop[]>) => {
        if (response.success && response.data) {
          this.shops.set(response.data);
        } else {
          this.shops.set([]);
          this.toastr.info(response.message || 'Aucune boutique trouvée.', 'Information');
        }
        this.loading.set(false); // Fin du chargement
      },
      error: (err) => {
        console.error('Erreur lors du chargement des boutiques:', err);
        this.error.set(err.message || 'Erreur lors du chargement des boutiques.');
        this.toastr.error(err.message || 'Impossible de charger les boutiques.', 'Erreur');
        this.loading.set(false); // Fin du chargement en cas d'erreur
      }
    });
  }

  handleOpenCreate() {
    this.editingShop.set(null);
    this.resetForm();
    this.isModalOpen.set(true);
  }

  handleEdit(shop: Shop) { // Typé avec votre classe Shop
    console.log('ID de la boutique à éditer:', shop._id);
    this.editingShop.set(shop);
    this.formShopName.set(shop.shopName);
    this.formEmail.set(shop.email);
    this.formStatus.set(shop.status);
    this.formPassword.set(''); // Ne pas pré-remplir le mot de passe pour l'édition
    this.isModalOpen.set(true);
  }

  resetForm() {
    this.formShopName.set('');
    this.formEmail.set('');
    this.formPassword.set('');
    this.formStatus.set('active');
  }

  handleSave() {
    this.submitting.set(true);
    this.error.set(null); // Réinitialisation de l'erreur du formulaire

    const shopData: Shop = new Shop(); // Crée une nouvelle instance de Shop
    shopData.shopName = this.formShopName();
    shopData.email = this.formEmail();
    shopData.status = this.formStatus();

    // Seulement ajouter le mot de passe si c'est une création ou s'il a été modifié
    if (this.formPassword()) {

      (shopData as any).password = this.formPassword();
    }

    if (this.editingShop()) {
      // Mode édition
      const shopId = this.editingShop()!._id;
      console.log("shopId",shopId);
      if (!shopId || shopId === '') {
        this.toastr.error('ID de la boutique manquant ou invalide pour la mise à jour.', 'Erreur');
        this.submitting.set(false);
        return;
      }
      const dataToSend = {
        ...shopData,
        _id: shopId // On force l'ID ici
      };
      this.shopService.updateShop(shopId.toString(), dataToSend).subscribe({
        next: (response: ApiResponse<Shop>) => {
          if (response.success) {
            this.toastr.success('Boutique mise à jour avec succès.', 'Succès');
            this.isModalOpen.set(false);
            this.loadShops(); // Recharge la liste des boutiques
          } else {
            this.toastr.error(response.message || 'Erreur lors de la mise à jour de la boutique.', 'Erreur');
          }
          this.submitting.set(false);
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour de la boutique:', err);
          this.error.set(err.message || 'Erreur lors de la mise à jour de la boutique.');
          this.toastr.error(err.message || 'Impossible de mettre à jour la boutique.', 'Erreur');
          this.submitting.set(false);
        }
      });
    } else {
      // Mode création
      this.shopService.createShop(shopData).subscribe({
        next: (response: ApiResponse<Shop>) => {
          if (response.success) {
            this.toastr.success('Boutique créée avec succès.', 'Succès');
            this.isModalOpen.set(false);
            this.loadShops(); // Recharge la liste des boutiques
          } else {
            this.toastr.error(response.message || 'Erreur lors de la création de la boutique.', 'Erreur');
          }
          this.submitting.set(false);
        },
        error: (err) => {
          console.error('Erreur lors de la création de la boutique:', err);
          this.error.set(err.message || 'Erreur lors de la création de la boutique.');
          this.toastr.error(err.message || 'Impossible de créer la boutique.', 'Erreur');
          this.submitting.set(false);
        }
      });
    }
  }

  handleDelete(shopId: string) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette boutique ?')) {
      this.shopService.deleteShop(shopId).subscribe({
        next: (response: ApiResponse<any>) => {
          if (response.success) {
            this.toastr.success('Boutique supprimée avec succès.', 'Succès');
            this.loadShops(); // Recharge la liste des boutiques
          } else {
            this.toastr.error(response.message || 'Erreur lors de la suppression de la boutique.', 'Erreur');
          }
        },
        error: (err) => {
          console.error('Erreur lors de la suppression de la boutique:', err);
          this.toastr.error(err.message || 'Impossible de supprimer la boutique.', 'Erreur');
        }
      });
    }
  }

  // Fonction pour fermer le modal (utilisée par le bouton de fermeture du modal)
  handleCloseModal() {
    this.isModalOpen.set(false);
    this.resetForm(); // Réinitialise le formulaire à la fermeture
    this.editingShop.set(null); // Assurez-vous que editingShop est null
  }
}
