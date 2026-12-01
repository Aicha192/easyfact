
import { useClientStore } from '../store/clientStore';
import { useFactureStore } from '../store/factureStore';
import { useProduitStore } from '../store/produitStore';
import { useProformaStore } from '../store/proformaStore';
import { useNotificationStore } from '../store/notificationStore';

export function clearBusinessData() {
  useClientStore.getState().clearClients();
  useFactureStore.getState().clearFactures();
  useProduitStore.getState().clearProduits();
  useProformaStore.getState().clearProformas();
  useNotificationStore.getState().clearNotifications();
}
