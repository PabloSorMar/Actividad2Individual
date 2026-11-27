import React, { useState, useMemo } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonChip,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonLabel,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  IonToast,
  RefresherEventDetail
} from '@ionic/react';
import {
  cubeOutline,
  cloudDoneOutline,
  cloudOfflineOutline,
  refreshOutline
} from 'ionicons/icons';

import { PackagePriority, WarehousePackage } from '../models/package.model';
import { usePackages } from '../hooks/usePackages';
import { PackageCard, StatusChangeEvent } from '../components/PackageCard';
import './Home.css';

const Home: React.FC = () => {
  const { packages, loading, isUsingSupabase, updateStatus, refresh } = usePackages();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<PackagePriority | 'ALL'>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Control reactivo y memoizado de filtrado
  const filteredPackages = useMemo(() => {
    return packages.filter((pkg: WarehousePackage) => {
      const matchesSearch = pkg.trackingCode
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesPriority =
        priorityFilter === 'ALL' || pkg.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [packages, searchQuery, priorityFilter]);

  // Contadores estadísticos de la cinta transportadora
  const stats = useMemo(() => {
    return {
      total: packages.length,
      inTransit: packages.filter((p) => p.status === 'IN_TRANSIT').length,
      inspected: packages.filter((p) => p.status === 'INSPECTED').length,
      rejected: packages.filter((p) => p.status === 'REJECTED').length
    };
  }, [packages]);

  // Manejo de refresher nativo
  const handleRefresh = async (event: CustomEvent<RefresherEventDetail>) => {
    await refresh();
    event.detail.complete();
  };

  // Captura del evento emitido por el componente hijo PackageCard (Tarea 3)
  const handleStatusChange = async ({ id, newStatus }: StatusChangeEvent) => {
    try {
      await updateStatus(id, newStatus);
      const pkg = packages.find((p) => p.id === id);
      const code = pkg ? pkg.trackingCode : id;
      const statusText = newStatus === 'INSPECTED' ? 'INSPECCIONADO' : 'RECHAZADO';
      setToastMessage(`Paquete ${code} marcado como ${statusText}`);
    } catch (err: unknown) {
      setToastMessage(err instanceof Error ? err.message : 'Error al actualizar el paquete');
    }
  };

  return (
    <IonPage>
      {/* Cabecera Corporativa LogiTrack Express accesible */}
      <IonHeader role="banner">
        <IonToolbar className="logitrack-header">
          <div className="logitrack-brand" slot="start">
            <IonIcon icon={cubeOutline} aria-hidden="true" />
            <h1 className="logitrack-title">LogiTrack Express</h1>
          </div>
          <IonChip
            slot="end"
            color={isUsingSupabase ? 'success' : 'medium'}
            className="connection-chip"
            role="status"
            aria-label={`Modo de base de datos actual: ${isUsingSupabase ? 'Conectado a Supabase API en la nube' : 'Modo local mock de contingencia'}`}
          >
            <IonIcon icon={isUsingSupabase ? cloudDoneOutline : cloudOfflineOutline} aria-hidden="true" />
            <IonLabel>{isUsingSupabase ? 'Supabase API' : 'Local Mock'}</IonLabel>
          </IonChip>
        </IonToolbar>

        {/* Barra de Filtro de Prioridad accesible */}
        <IonToolbar className="filter-toolbar">
          <IonSelect
            value={priorityFilter}
            placeholder="Filtrar Prioridad"
            aria-label="Filtrar paquetes por nivel de prioridad"
            interface="popover"
            className="priority-select"
            onIonChange={(e) => setPriorityFilter(e.detail.value as PackagePriority | 'ALL')}
          >
            <IonSelectOption value="ALL">Todas las Prioridades</IonSelectOption>
            <IonSelectOption value="CRITICAL">Prioridad Crítica</IonSelectOption>
            <IonSelectOption value="STANDARD">Prioridad Estándar</IonSelectOption>
            <IonSelectOption value="LOW">Prioridad Baja</IonSelectOption>
          </IonSelect>
        </IonToolbar>

        {/* Searchbar para búsqueda en tiempo real por trackingCode */}
        <div className="search-container" role="search">
          <IonSearchbar
            value={searchQuery}
            placeholder="Buscar tracking (ej. LTK-4821-ES)..."
            aria-label="Buscar paquetes por código de seguimiento"
            debounce={200}
            onIonInput={(e) => setSearchQuery(e.detail.value ?? '')}
            showClearButton="focus"
            className="custom-searchbar"
          />
        </div>
      </IonHeader>

      <IonContent fullscreen role="main">
        {/* Pull to refresh */}
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent pullingText="Desliza para actualizar" refreshingSpinner="circles" />
        </IonRefresher>

        {/* Barra de métricas de cinta de paquetes con actualización en vivo para lectores de pantalla */}
        <section
          className="stats-bar"
          aria-label="Métricas de cinta de paquetes"
          aria-live="polite"
        >
          <div className="stat-entry">
            <span>Total:</span> <strong className="stat-value">{stats.total}</strong>
          </div>
          <div className="stat-entry">
            <span style={{ color: '#b45309' }}>Tránsito:</span> <strong className="stat-value">{stats.inTransit}</strong>
          </div>
          <div className="stat-entry">
            <span style={{ color: '#047857' }}>Inspeccionados:</span> <strong className="stat-value">{stats.inspected}</strong>
          </div>
          <div className="stat-entry">
            <span style={{ color: '#b91c1c' }}>Rechazados:</span> <strong className="stat-value">{stats.rejected}</strong>
          </div>
        </section>

        {/* Spinner de carga inicial */}
        {loading && packages.length === 0 && (
          <div
            style={{ display: 'flex', justifyContent: 'center', padding: '32px' }}
            role="status"
            aria-label="Cargando paquetes desde el servidor"
          >
            <IonSpinner name="crescent" />
          </div>
        )}

        {/* Renderizado de lista de paquetes accesible */}
        <section
          className="package-list-container"
          aria-label="Lista de paquetes en cinta transportadora"
          role="region"
        >
          {filteredPackages.map((pkg: WarehousePackage) => (
            <PackageCard
              key={pkg.id}
              packageItem={pkg}
              onStatusChange={handleStatusChange}
            />
          ))}
        </section>

        {/* Estado vacío declarativo */}
        {!loading && filteredPackages.length === 0 && (
          <IonCard className="empty-state-card" role="alert">
            <IonCardContent className="empty-state-content">
              <IonIcon icon={cubeOutline} className="empty-state-icon" aria-hidden="true" />
              <h2 className="empty-state-title">No se encontraron paquetes</h2>
              <p className="empty-state-subtitle">
                No hay paquetes en cinta que coincidan con el código de seguimiento &quot;
                {searchQuery}&quot; o la prioridad seleccionada.
              </p>
              {(searchQuery !== '' || priorityFilter !== 'ALL') && (
                <IonButton
                  fill="outline"
                  className="clear-filters-btn"
                  aria-label="Restablecer filtros de búsqueda y prioridad"
                  onClick={() => {
                    setSearchQuery('');
                    setPriorityFilter('ALL');
                  }}
                >
                  <IonIcon slot="start" icon={refreshOutline} aria-hidden="true" />
                  Limpiar filtros
                </IonButton>
              )}
            </IonCardContent>
          </IonCard>
        )}

        {/* Notificaciones Toast accesibles */}
        <IonToast
          isOpen={toastMessage !== null}
          message={toastMessage ?? ''}
          duration={2500}
          onDidDismiss={() => setToastMessage(null)}
          position="bottom"
          role="status"
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;
