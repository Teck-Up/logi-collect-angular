
import { Component, OnInit, signal, computed } from '@angular/core';
import { ClientService } from '../../../generale/services/client.service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-gestion-clients',
  standalone: true,
  templateUrl: './gestion-clients.component.html',
  styleUrl: './gestion-clients.component.css',
  imports: [FormsModule],
})
export class GestionClientsComponent implements OnInit {
  clients = signal<any[]>([]);
  searchQuery = signal('');
  error = signal<string | null>(null);
  loading = signal(true);


  // Filtrage intelligent
  filteredClients = computed(() => {
    const q = this.searchQuery().toLowerCase();
    return this.clients().filter(
      (c) =>
        c.fullName.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.shopId?.shopName?.toLowerCase().includes(q),
    );
  });

  constructor(
    private clientService: ClientService,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    this.loadClients();
  }








  loadClients() {
    this.loading.set(true);
    this.clientService.getClients().subscribe({
      next: (res) => {
        this.clients.set(res.data || []);
        this.loading.set(false);
      },
      error: () => {
        this.toastr.error('Erreur de chargement');
        this.loading.set(false);
      },
    });
  }



}
