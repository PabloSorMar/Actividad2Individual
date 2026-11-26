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
  IonList,
  IonItemSliding,
  IonItem,
  IonItemOptions,
  IonItemOption,
  IonLabel,
  IonBadge,
  IonIcon,
  IonChip,
  IonCard,
  IonCardContent,
  IonButton,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  RefresherEventDetail
} from '@ionic/react';
import {
  cubeOutline,
  locationOutline,
  scaleOutline,
  timeOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  cloudDoneOutline,
  cloudOfflineOutline,
  refreshOutline
} from 'ionicons/icons';

import { PackagePriority, PackageStatus, WarehousePackage } from '../models/package.model';
import { usePackages } from '../hooks/usePackages';
import './Home.css';

const Home: React.FC = () => {
  const { packages, loading, isUsingSupabase, updateStatus, refresh } = usePackages();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<PackagePriority | 'ALL'>('ALL');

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

  // Contadores estadísticos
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

  // Helper de badges de estado
  const getStatusBadge = (status: PackageStatus) => {
    switch (status) {
      case 'IN_TRANSIT':
        return <IonBadge color="warning">En Tránsito</IonBadge>;
      case 'INSPECTED':
        return <IonBadge color="success">Inspeccionado</IonBadge>;
      case 'REJECTED':
        return <IonBadge color="danger">Rechazado</IonBadge>;
    }
  };

  // Helper de badges de prioridad
  const getPriorityBadge = (priority: PackagePriority) => {
    switch (priority) {
      case 'CRITICAL':
        return <IonBadge color="danger">CRÍTICO</IonBadge>;
      case 'STANDARD':
        return <IonBadge color="primary">ESTÁNDAR</IonBadge>;
      case 'LOW':
        return <IonBadge color="medium">BAJA</IonBadge>;
    }
  };

  // Helper para clases dinámicas según estado
  const getStatusClass = (status: PackageStatus): string => {
    switch (status) {
      case 'IN_TRANSIT':
        return 'status-in-transit';
      case 'INSPECTED':
        return 'status-inspected';
      case 'REJECTED':
        return 'status-rejected';
    }
  };

  return (
    <IonPage>
      {/* Cabecera Corporativa LogiTrack Express */}
      <IonHeader>
        <IonToolbar className="logitrack-header">
          <div className="logitrack-brand" slot="start">
            <IonIcon icon={cubeOutline} aria-hidden="true" />
            <IonTitle>LogiTrack Express</IonTitle>
          </div>
          <IonChip
            slot="end"
            color={isUsingSupabase ? 'success' : 'medium'}
            className="connection-chip"
            aria-label={`Modo de base de datos: ${isUsingSupabase ? 'Supabase API' : 'Local Mock'}`}
          >
            <IonIcon icon={isUsingSupabase ? cloudDoneOutline : cloudOfflineOutline} />
            <IonLabel>{isUsingSupabase ? 'Supabase API' : 'Local Mock'}</IonLabel>
          </IonChip>
        </IonToolbar>

        {/* Barra de Filtro de Prioridad */}
        <IonToolbar className="filter-toolbar">
          <IonSelect
            value={priorityFilter}
            placeholder="Filtrar Prioridad"
            aria-label="Filtrar por nivel de prioridad"
            interface="popover"
            className="priority-select"
            onIonChange={(e) => setPriorityFilter(e.detail.value as PackagePriority | 'ALL')}
          >
            <IonSelectOption value="ALL">Todas las Prioridades</IonSelectOption>
            <IonSelectOption value="CRITICAL">Crítica</IonSelectOption>
            <IonSelectOption value="STANDARD">Estándar</IonSelectOption>
            <IonSelectOption value="LOW">Baja</IonSelectOption>
          </IonSelect>
        </IonToolbar>

        {/* Searchbar para búsqueda en tiempo real por trackingCode */}
        <div className="search-container">
          <IonSearchbar
            value={searchQuery}
            placeholder="Buscar por tracking (ej. LTK-4821-ES)..."
            aria-label="Buscar paquetes por código de seguimiento"
            debounce={200}
            onIonInput={(e) => setSearchQuery(e.detail.value ?? '')}
            showClearButton="focus"
            className="custom-searchbar"
          />
        </div>
      </IonHeader>

      <IonContent fullscreen>
        {/* Pull to refresh */}
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent pullingText="Desliza para actualizar" refreshingSpinner="circles" />
        </IonRefresher>

        {/* Barra resumen de métricas en cinta transportadora */}
        <div className="stats-bar" aria-label="Métricas de cinta de paquetes">
          <div className="stat-entry">
            <span>Total:</span> <strong>{stats.total}</strong>
          </div>
          <div className="stat-entry">
            <span style={{ color: '#d97706' }}>Tránsito:</span> <strong>{stats.inTransit}</strong>
          </div>
          <div className="stat-entry">
            <span style={{ color: '#059669' }}>Inspeccionados:</span> <strong>{stats.inspected}</strong>
          </div>
          <div className="stat-entry">
            <span style={{ color: '#dc2626' }}>Rechazados:</span> <strong>{stats.rejected}</strong>
          </div>
        </div>

        {/* Spinner de carga */}
        {loading && packages.length === 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '32px' }}>
            <IonSpinner name="crescent" />
          </div>
        )}

        {/* Lista de paquetes declarativa con ion-list y ion-item-sliding */}
        <IonList className="package-list" lines="none">
          {filteredPackages.map((pkg: WarehousePackage) => (
            <IonItemSliding key={pkg.id} className="package-item-sliding">
              {/* Opción deslizante izquierda: Marcar como Inspeccionado */}
              <IonItemOptions side="start">
                <IonItemOption
                  color="success"
                  aria-label={`Aprobar e inspeccionar paquete ${pkg.trackingCode}`}
                  onClick={() => updateStatus(pkg.id, 'INSPECTED')}
                >
                  <IonIcon slot="icon-only" icon={checkmarkCircleOutline} />
                </IonItemOption>
              </IonItemOptions>

              {/* Contenido principal del item con estilos dinámicos de estado */}
              <IonItem className={`package-item ${getStatusClass(pkg.status)}`}>
                <div className="package-main-info">
                  <div className="package-header-row">
                    <span className="package-code">{pkg.trackingCode}</span>
                    <div className="badges-group">
                      {getPriorityBadge(pkg.priority)}
                      {getStatusBadge(pkg.status)}
                    </div>
                  </div>

                  <div className="package-details-grid">
                    <div className="detail-item destination-text">
                      <IonIcon icon={locationOutline} aria-hidden="true" />
                      <span>{pkg.destinationHub}</span>
                    </div>

                    <div className="detail-item">
                      <IonIcon icon={scaleOutline} aria-hidden="true" />
                      <span>{pkg.weightKg.toFixed(2)} kg</span>
                    </div>

                    <div className="detail-item">
                      <IonIcon icon={timeOutline} aria-hidden="true" />
                      <span>
                        {pkg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              </IonItem>

              {/* Opción deslizante derecha: Marcar como Rechazado */}
              <IonItemOptions side="end">
                <IonItemOption
                  color="danger"
                  aria-label={`Rechazar paquete ${pkg.trackingCode}`}
                  onClick={() => updateStatus(pkg.id, 'REJECTED')}
                >
                  <IonIcon slot="icon-only" icon={closeCircleOutline} />
                </IonItemOption>
              </IonItemOptions>
            </IonItemSliding>
          ))}
        </IonList>

        {/* Estado vacío declarativo (Equivalente al @empty de Angular) */}
        {!loading && filteredPackages.length === 0 && (
          <IonCard className="empty-state-card">
            <IonCardContent className="empty-state-content">
              <IonIcon icon={cubeOutline} className="empty-state-icon" aria-hidden="true" />
              <h3 className="empty-state-title">No se encontraron paquetes</h3>
              <p className="empty-state-subtitle">
                No hay paquetes en cinta que coincidan con el código de seguimiento &quot;
                {searchQuery}&quot; o la prioridad seleccionada.
              </p>
              {(searchQuery !== '' || priorityFilter !== 'ALL') && (
                <IonButton
                  fill="outline"
                  size="small"
                  onClick={() => {
                    setSearchQuery('');
                    setPriorityFilter('ALL');
                  }}
                >
                  <IonIcon slot="start" icon={refreshOutline} />
                  Limpiar filtros
                </IonButton>
              )}
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Home;
