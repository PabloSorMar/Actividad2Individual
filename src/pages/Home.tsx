import React, { useState, useMemo } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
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
  refreshOutline,
  hourglassOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  flashOutline,
  shieldCheckmarkOutline,
  appsOutline
} from 'ionicons/icons';

import { PackagePriority, WarehousePackage } from '../models/package.model';
import { usePackages } from '../hooks/usePackages';
import { useReactiveFilter } from '../hooks/useReactiveFilter';
import { PackageCard, StatusChangeEvent } from '../components/PackageCard';
import './Home.css';

const Home: React.FC = () => {
  const { packages, loading, isUsingSupabase, updateStatus, refresh } = usePackages();

  const [priorityFilter, setPriorityFilter] = useState<PackagePriority | 'ALL'>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filtrado reactivo optimizado con operadores RxJS y gestión de memoria (Tarea 5)
  const { searchTerm, filteredPackages, onSearchChange } = useReactiveFilter(packages, {
    priorityFilter,
    debounceMs: 250
  });

  // Contadores estadísticos de la cinta transportadora
  const stats = useMemo(() => {
    const total = packages.length;
    const inTransit = packages.filter((p) => p.status === 'IN_TRANSIT').length;
    const inspected = packages.filter((p) => p.status === 'INSPECTED').length;
    const rejected = packages.filter((p) => p.status === 'REJECTED').length;
    const completed = inspected + rejected;
    const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      inTransit,
      inspected,
      rejected,
      progressPercent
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
            <div className="brand-icon-box" aria-hidden="true">
              <IonIcon icon={cubeOutline} className="brand-icon" />
            </div>
            <div>
              <h1 className="logitrack-title">LogiTrack Express</h1>
              <span style={{ fontSize: '0.72rem', color: '#94a3b8', display: 'block', fontWeight: 600 }}>
                Control de Cinta &bull; Almacén Central
              </span>
            </div>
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

        {/* Barra de Filtro con Selector de Segmentos Ergonómico */}
        <IonToolbar className="filter-toolbar">
          <IonSegment
            value={priorityFilter}
            aria-label="Filtrar paquetes por nivel de prioridad"
            className="priority-segment"
            onIonChange={(e) => setPriorityFilter(e.detail.value as PackagePriority | 'ALL')}
          >
            <IonSegmentButton value="ALL" className="priority-segment-btn">
              <IonIcon icon={appsOutline} aria-hidden="true" />
              <IonLabel>Todos</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="CRITICAL" className="priority-segment-btn">
              <IonIcon icon={flashOutline} aria-hidden="true" style={{ color: '#ef4444' }} />
              <IonLabel>Crítica</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="STANDARD" className="priority-segment-btn">
              <IonIcon icon={shieldCheckmarkOutline} aria-hidden="true" style={{ color: '#3b82f6' }} />
              <IonLabel>Estándar</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="LOW" className="priority-segment-btn">
              <IonLabel>Baja</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>

        {/* Searchbar para búsqueda en tiempo real por trackingCode */}
        <div className="search-container" role="search">
          <IonSearchbar
            value={searchTerm}
            placeholder="Buscar tracking (ej. LTK-4821-ES)..."
            aria-label="Buscar paquetes por código de seguimiento"
            onIonInput={(e) => onSearchChange(e.detail.value ?? '')}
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

        {/* Dashboard de KPIs y métricas en cinta transportadora */}
        <section
          className="dashboard-wrapper"
          aria-label="Métricas de cinta de paquetes"
          aria-live="polite"
        >
          {/* Tarjeta de Progreso General de la Cinta */}
          <div className="progress-card">
            <div className="progress-header">
              <span>Progreso de Clasificación</span>
              <span style={{ color: '#2563eb' }}>{stats.progressPercent}% completado</span>
            </div>
            <div className="progress-bar-bg" role="progressbar" aria-valuenow={stats.progressPercent} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-bar-fill" style={{ width: `${stats.progressPercent}%` }}></div>
            </div>
          </div>

          {/* Cuadrícula de KPIs Visuales */}
          <div className="kpi-grid">
            <div className="kpi-card kpi-total">
              <div className="kpi-icon-box" aria-hidden="true">
                <IonIcon icon={cubeOutline} />
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Total:</span>
                <span className="kpi-value">{stats.total}</span>
              </div>
            </div>

            <div className="kpi-card kpi-transit">
              <div className="kpi-icon-box" aria-hidden="true">
                <IonIcon icon={hourglassOutline} />
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Tránsito:</span>
                <span className="kpi-value" style={{ color: '#d97706' }}>{stats.inTransit}</span>
              </div>
            </div>

            <div className="kpi-card kpi-inspected">
              <div className="kpi-icon-box" aria-hidden="true">
                <IonIcon icon={checkmarkCircleOutline} />
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Inspeccionados:</span>
                <span className="kpi-value" style={{ color: '#059669' }}>{stats.inspected}</span>
              </div>
            </div>

            <div className="kpi-card kpi-rejected">
              <div className="kpi-icon-box" aria-hidden="true">
                <IonIcon icon={closeCircleOutline} />
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Rechazados:</span>
                <span className="kpi-value" style={{ color: '#dc2626' }}>{stats.rejected}</span>
              </div>
            </div>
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

        {/* Renderizado de lista de paquetes con el componente visual reutilizable */}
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
                {searchTerm}&quot; o la prioridad seleccionada.
              </p>
              {(searchTerm !== '' || priorityFilter !== 'ALL') && (
                <IonButton
                  fill="outline"
                  className="clear-filters-btn"
                  aria-label="Restablecer filtros de búsqueda y prioridad"
                  onClick={() => {
                    onSearchChange('');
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
