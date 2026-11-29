import React, { useState, useMemo, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonToolbar,
  IonSearchbar,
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
  gridOutline,
  listOutline,
  moonOutline,
  sunnyOutline,
  alertCircleOutline,
  shieldCheckmarkOutline,
  informationCircleOutline
} from 'ionicons/icons';

import { PackagePriority, PackageStatus, WarehousePackage } from '../models/package.model';
import { usePackages } from '../hooks/usePackages';
import { useReactiveFilter } from '../hooks/useReactiveFilter';
import { PackageCard, StatusChangeEvent } from '../components/PackageCard';
import './Home.css';

const Home: React.FC = () => {
  const { packages, loading, isUsingSupabase, updateStatus, refresh } = usePackages();

  // Estados de interfaz y preferencias
  const [priorityFilter, setPriorityFilter] = useState<PackagePriority | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<PackageStatus | 'ALL'>('ALL');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modo Oscuro / Claro
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('logitrack_theme');
    if (saved !== null) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('ion-palette-dark');
      localStorage.setItem('logitrack_theme', 'dark');
    } else {
      document.documentElement.classList.remove('ion-palette-dark');
      localStorage.setItem('logitrack_theme', 'light');
    }
  }, [darkMode]);

  // Filtrado reactivo optimizado con operadores RxJS y gestión de memoria (Tarea 5)
  const { searchTerm, filteredPackages, onSearchChange } = useReactiveFilter(packages, {
    priorityFilter,
    statusFilter,
    debounceMs: 250
  });

  // Contadores estadísticos de la cinta transportadora
  const stats = useMemo(() => {
    return {
      total: packages.length,
      inTransit: packages.filter((p) => p.status === 'IN_TRANSIT').length,
      inspected: packages.filter((p) => p.status === 'INSPECTED').length,
      rejected: packages.filter((p) => p.status === 'REJECTED').length
    };
  }, [packages]);

  // Contadores por prioridad para los botones de filtrado
  const priorityCounts = useMemo(() => {
    return {
      ALL: packages.length,
      CRITICAL: packages.filter((p) => p.priority === 'CRITICAL').length,
      STANDARD: packages.filter((p) => p.priority === 'STANDARD').length,
      LOW: packages.filter((p) => p.priority === 'LOW').length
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

  // Alternar filtro de estado al hacer clic en las tarjetas de estadísticas
  const toggleStatusFilter = (status: PackageStatus | 'ALL') => {
    if (statusFilter === status) {
      setStatusFilter('ALL');
    } else {
      setStatusFilter(status);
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

          <div slot="end" className="header-actions">
            {/* Botón de alternar formato de vista: Lista vs Cuadrícula */}
            <IonButton
              fill="clear"
              className="header-icon-btn"
              aria-label={viewMode === 'list' ? 'Cambiar a vista en cuadrícula de múltiples columnas' : 'Cambiar a vista en lista'}
              title={viewMode === 'list' ? 'Vista Cuadrícula' : 'Vista Lista'}
              onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
            >
              <IonIcon slot="icon-only" icon={viewMode === 'list' ? gridOutline : listOutline} aria-hidden="true" />
            </IonButton>

            {/* Botón de alternar Modo Oscuro / Modo Claro */}
            <IonButton
              fill="clear"
              className="header-icon-btn"
              aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={darkMode ? 'Modo Claro' : 'Modo Oscuro'}
              onClick={() => setDarkMode(!darkMode)}
            >
              <IonIcon slot="icon-only" icon={darkMode ? sunnyOutline : moonOutline} aria-hidden="true" />
            </IonButton>

            {/* Chip indicador de conexión a Supabase */}
            <IonChip
              color={isUsingSupabase ? 'success' : 'medium'}
              className="connection-chip"
              role="status"
              aria-label={`Modo de base de datos actual: ${isUsingSupabase ? 'Conectado a Supabase API en la nube' : 'Modo local mock de contingencia'}`}
            >
              <IonIcon icon={isUsingSupabase ? cloudDoneOutline : cloudOfflineOutline} aria-hidden="true" />
              <IonLabel>{isUsingSupabase ? 'Supabase API' : 'Local Mock'}</IonLabel>
            </IonChip>
          </div>
        </IonToolbar>

        {/* Barra de Filtros Mejorada: Botones de Prioridad con contadores e iconos */}
        <div className="filter-toolbar" role="toolbar" aria-label="Filtros de prioridad de paquetes">
          <div className="filter-pills-scroll">
            <button
              type="button"
              className={`filter-pill-btn ${priorityFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => setPriorityFilter('ALL')}
              aria-pressed={priorityFilter === 'ALL'}
              aria-label={`Todas las prioridades, ${priorityCounts.ALL} paquetes`}
            >
              <IonIcon icon={cubeOutline} aria-hidden="true" />
              <span>Todas</span>
              <span className="pill-count">{priorityCounts.ALL}</span>
            </button>

            <button
              type="button"
              className={`filter-pill-btn ${priorityFilter === 'CRITICAL' ? 'active' : ''}`}
              onClick={() => setPriorityFilter('CRITICAL')}
              aria-pressed={priorityFilter === 'CRITICAL'}
              aria-label={`Prioridad Crítica, ${priorityCounts.CRITICAL} paquetes`}
            >
              <IonIcon icon={alertCircleOutline} aria-hidden="true" style={{ color: '#ef4444' }} />
              <span>Crítica</span>
              <span className="pill-count">{priorityCounts.CRITICAL}</span>
            </button>

            <button
              type="button"
              className={`filter-pill-btn ${priorityFilter === 'STANDARD' ? 'active' : ''}`}
              onClick={() => setPriorityFilter('STANDARD')}
              aria-pressed={priorityFilter === 'STANDARD'}
              aria-label={`Prioridad Estándar, ${priorityCounts.STANDARD} paquetes`}
            >
              <IonIcon icon={shieldCheckmarkOutline} aria-hidden="true" style={{ color: '#3b82f6' }} />
              <span>Estándar</span>
              <span className="pill-count">{priorityCounts.STANDARD}</span>
            </button>

            <button
              type="button"
              className={`filter-pill-btn ${priorityFilter === 'LOW' ? 'active' : ''}`}
              onClick={() => setPriorityFilter('LOW')}
              aria-pressed={priorityFilter === 'LOW'}
              aria-label={`Prioridad Baja, ${priorityCounts.LOW} paquetes`}
            >
              <IonIcon icon={informationCircleOutline} aria-hidden="true" style={{ color: '#94a3b8' }} />
              <span>Baja</span>
              <span className="pill-count">{priorityCounts.LOW}</span>
            </button>
          </div>
        </div>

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

        {/* Barra de métricas de cinta de paquetes con alto contraste y clicables para filtrar */}
        <section
          className="stats-bar"
          aria-label="Métricas de cinta de paquetes"
          aria-live="polite"
        >
          <button
            type="button"
            className={`stat-entry stat-total ${statusFilter === 'ALL' ? 'active-filter' : ''}`}
            onClick={() => setStatusFilter('ALL')}
            aria-label={`Filtrar por total de paquetes: ${stats.total}`}
            aria-pressed={statusFilter === 'ALL'}
          >
            <span className="stat-label">Total:</span>
            <strong className="stat-value">{stats.total}</strong>
          </button>

          <button
            type="button"
            className={`stat-entry stat-transit ${statusFilter === 'IN_TRANSIT' ? 'active-filter' : ''}`}
            onClick={() => toggleStatusFilter('IN_TRANSIT')}
            aria-label={`Filtrar paquetes en tránsito: ${stats.inTransit}`}
            aria-pressed={statusFilter === 'IN_TRANSIT'}
          >
            <span className="stat-label">Tránsito:</span>
            <strong className="stat-value">{stats.inTransit}</strong>
          </button>

          <button
            type="button"
            className={`stat-entry stat-inspected ${statusFilter === 'INSPECTED' ? 'active-filter' : ''}`}
            onClick={() => toggleStatusFilter('INSPECTED')}
            aria-label={`Filtrar paquetes inspeccionados: ${stats.inspected}`}
            aria-pressed={statusFilter === 'INSPECTED'}
          >
            <span className="stat-label">Inspeccionados:</span>
            <strong className="stat-value">{stats.inspected}</strong>
          </button>

          <button
            type="button"
            className={`stat-entry stat-rejected ${statusFilter === 'REJECTED' ? 'active-filter' : ''}`}
            onClick={() => toggleStatusFilter('REJECTED')}
            aria-label={`Filtrar paquetes rechazados: ${stats.rejected}`}
            aria-pressed={statusFilter === 'REJECTED'}
          >
            <span className="stat-label">Rechazados:</span>
            <strong className="stat-value">{stats.rejected}</strong>
          </button>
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

        {/* Renderizado de lista o cuadrícula de paquetes según formato seleccionado */}
        <section
          className={`package-container ${viewMode === 'grid' ? 'view-grid' : 'view-list'}`}
          aria-label={`Lista de paquetes en cinta transportadora (vista en ${viewMode === 'grid' ? 'cuadrícula' : 'lista'})`}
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
                No hay paquetes en cinta que coincidan con el código &quot;
                {searchTerm}&quot;, prioridad o estado seleccionado.
              </p>
              {(searchTerm !== '' || priorityFilter !== 'ALL' || statusFilter !== 'ALL') && (
                <IonButton
                  fill="outline"
                  className="clear-filters-btn"
                  aria-label="Restablecer filtros de búsqueda, estado y prioridad"
                  onClick={() => {
                    onSearchChange('');
                    setPriorityFilter('ALL');
                    setStatusFilter('ALL');
                  }}
                >
                  <IonIcon slot="start" icon={refreshOutline} aria-hidden="true" />
                  Limpiar todos los filtros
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
