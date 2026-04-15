import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, ApiResponse, User } from '../../../generale/services/user.service'; // Importez UserService, ApiResponse, User
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-gestion-utilisateurs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-utilisateurs.component.html',
  styleUrl: './gestion-utilisateurs.component.css',
})
export class GestionUtilisateursComponent implements OnInit {
  // États
  users = signal<User[]>([]); // Typé avec l'interface User
  loading = signal<boolean>(true); // Ajout d'un signal pour l'état de chargement
  error = signal<string | null>(null); // Ajout d'un signal pour les erreurs
  searchQuery = signal('');
  isModalOpen = signal(false);
  submitting = signal(false);

  // Formulaire
  editingUser = signal<User | null>(null); // Typé avec l'interface User
  formFullName = signal('');
  formEmail = signal('');
  formPassword = signal('');
  formRole = signal<'ADMIN' | 'DRIVER' | 'SHOP_MANAGER' | 'CLIENT'>('CLIENT'); // Rôle par défaut
  formStatus = signal<'active' | 'inactive'>('active'); // Statut par défaut

  // Filtrage automatique
  filteredUsers = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.users().filter(user =>
      user.fullName.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    );
  });

  constructor(
    private userService: UserService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading.set(true);
    this.error.set(null);
    this.userService.getUsers().subscribe({
      next: (response: ApiResponse<User[]>) => {
        if (response.success && response.data) {
          this.users.set(response.data);
        } else {
          this.users.set([]);
          this.toastr.info(response.message || 'Aucun utilisateur trouvé.', 'Information');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des utilisateurs:', err);
        this.error.set(err.message || 'Erreur lors du chargement des utilisateurs.');
        this.toastr.error(err.message || 'Impossible de charger les utilisateurs.', 'Erreur');
        this.loading.set(false);
      }
    });
  }

  handleOpenCreate() {
    this.editingUser.set(null);
    this.resetForm();
    this.isModalOpen.set(true);
  }

  handleEdit(user: User) {
    this.editingUser.set(user);
    this.formFullName.set(user.fullName);
    this.formEmail.set(user.email);
    this.formRole.set(user.role);
    this.formStatus.set(user.status);
    this.formPassword.set(''); // Ne pas pré-remplir le mot de passe pour l'édition
    this.isModalOpen.set(true);
  }

  resetForm() {
    this.formFullName.set('');
    this.formEmail.set('');
    this.formPassword.set('');
    this.formRole.set('CLIENT');
    this.formStatus.set('active');
  }

  handleSave() {
    this.submitting.set(true);
    this.error.set(null);

    const userData: Partial<User> & { password?: string } = {
      fullName: this.formFullName(),
      email: this.formEmail(),
      role: this.formRole(),
      status: this.formStatus()
    };

    if (this.formPassword()) {
      userData.password = this.formPassword();
    }

    if (this.editingUser()) {
      // Mode édition
      const userId = this.editingUser()!._id;
      this.userService.updateUser(userId, userData).subscribe({
        next: (response: ApiResponse<User>) => {
          if (response.success) {
            this.toastr.success('Utilisateur mis à jour avec succès.', 'Succès');
            this.isModalOpen.set(false);
            this.loadUsers();
          } else {
            this.toastr.error(response.message || 'Erreur lors de la mise à jour de l\'utilisateur.', 'Erreur');
          }
          this.submitting.set(false);
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour de l\'utilisateur:', err);
          this.error.set(err.message || 'Erreur lors de la mise à jour de l\'utilisateur.');
          this.toastr.error(err.message || 'Impossible de mettre à jour l\'utilisateur.', 'Erreur');
          this.submitting.set(false);
        }
      });
    } else {
      // Mode création
      this.userService.createUser(userData as Omit<User, '_id' | 'createdAt' | 'updatedAt'> & { password?: string }).subscribe({
        next: (response: ApiResponse<User>) => {
          if (response.success) {
            this.toastr.success('Utilisateur créé avec succès.', 'Succès');
            this.isModalOpen.set(false);
            this.loadUsers();
          } else {
            this.toastr.error(response.message || 'Erreur lors de la création de l\'utilisateur.', 'Erreur');
          }
          this.submitting.set(false);
        },
        error: (err) => {
          console.error('Erreur lors de la création de l\'utilisateur:', err);
          this.error.set(err.message || 'Erreur lors de la création de l\'utilisateur.');
          this.toastr.error(err.message || 'Impossible de créer l\'utilisateur.', 'Erreur');
          this.submitting.set(false);
        }
      });
    }
  }

  handleDelete(userId: string) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.userService.deleteUser(userId).subscribe({
        next: (response: ApiResponse<any>) => {
          if (response.success) {
            this.toastr.success('Utilisateur supprimé avec succès.', 'Succès');
            this.loadUsers();
          } else {
            this.toastr.error(response.message || 'Erreur lors de la suppression de l\'utilisateur.', 'Erreur');
          }
        },
        error: (err) => {
          console.error('Erreur lors de la suppression de l\'utilisateur:', err);
          this.toastr.error(err.message || 'Impossible de supprimer l\'utilisateur.', 'Erreur');
        }
      });
    }
  }

  handleCloseModal() {
    this.isModalOpen.set(false);
    this.resetForm();
    this.editingUser.set(null);
  }
}
