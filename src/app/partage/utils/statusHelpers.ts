import { ColisStatus } from '../types/index';

// Status labels in French
export const statusLabels: Record<ColisStatus, string> = {
  demande: 'Demande',
  affecte: 'Affecté',
  ramasse: 'Ramassé',
  en_route: 'En route',
  livre: 'Livré',
  echec: 'Échec',
  annule: 'Annulé',
};

// Status colors for badges
export const statusColors: Record<ColisStatus, string> = {
  demande: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  affecte: 'bg-blue-100 text-blue-800 border-blue-300',
  ramasse: 'bg-purple-100 text-purple-800 border-purple-300',
  en_route: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  livre: 'bg-green-100 text-green-800 border-green-300',
  echec: 'bg-red-100 text-red-800 border-red-300',
  annule: 'bg-gray-100 text-gray-800 border-gray-300',
};

// Valid status transitions for drivers
export const validStatusTransitions: Record<ColisStatus, ColisStatus[]> = {
  demande: [],
  affecte: ['ramasse', 'annule'],
  ramasse: ['en_route', 'annule'],
  en_route: ['livre', 'echec'],
  livre: [],
  echec: [],
  annule: [],
};

// Get next available statuses for a given current status
export const getNextStatuses = (currentStatus: ColisStatus): ColisStatus[] => {
  return validStatusTransitions[currentStatus] || [];
};

// Check if status can be updated
export const canUpdateStatus = (currentStatus: ColisStatus, newStatus: ColisStatus): boolean => {
  const validTransitions = validStatusTransitions[currentStatus] || [];
  return validTransitions.includes(newStatus);
};

// Check if colis can be edited (only in "demande" status)
export const canEditColis = (status: ColisStatus): boolean => {
  return status === 'demande';
};

// Check if colis can be cancelled
export const canCancelColis = (status: ColisStatus): boolean => {
  return status === 'demande';
};

// Check if colis can be deleted
export const canDeleteColis = (status: ColisStatus): boolean => {
  return status === 'demande';
};

// Get status badge class
export const getStatusBadgeClass = (status: ColisStatus): string => {
  return `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColors[status]}`;
};

// Get status label
export const getStatusLabel = (status: ColisStatus): string => {
  return statusLabels[status] || status;
};

