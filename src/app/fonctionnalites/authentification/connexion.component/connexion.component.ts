import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../generale/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-connexion.component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.css'
})
export class ConnexionComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Définition du formulaire avec validations
  formulaireConnexion: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse : ['', [Validators.required, Validators.minLength(6)]]
  });


  soumettre() {
    if (this.formulaireConnexion.valid) {
      const identifiants = {
        email: this.formulaireConnexion.value.email,
        password: this.formulaireConnexion.value.motDePasse // <-- Changement ici
      };

      debugger
      console.log('Tentative de connexion avec :', identifiants.email);
      // On utilise notre service avec le Signal !
      this.authService.connexion( identifiants ).subscribe({
        next: (reponse) => {

          console.log("reponse",reponse);
          // On vérifie si le backend a renvoyé un succès
          if (reponse && reponse.success) {
            console.log('Connexion réussie !', reponse.data.user.role);

            // 3. REDIRECTION RÉELLE selon le rôle du backend
            const role = reponse.data.role;
            if (role === 'ADMIN') {
              this.router.navigate(['/admin/accueil']);
            } else if (role === 'SHOP') {
              this.router.navigate(['/boutique']);
            } else {
              this.router.navigate(['/chauffeur']);
            }
          } else {
            alert('Identifiants incorrects (Backend)');
          }
        },
        error: (err) => {
          // 4. GESTION DE L'ERREUR (Si le mot de passe est faux)
          console.error('Erreur de connexion API :', err);
          alert('Email ou mot de passe incorrect !');
        }
      });



    }
  }
}
