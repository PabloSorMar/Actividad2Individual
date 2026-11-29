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
  IonModal,
  IonAlert,
  IonItem,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButtons,
  IonTitle,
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
  addOutline,
  shuffleOutline
} from 'ionicons/icons';

import { PackagePriority, PackageStatus, WarehousePackage } from '../models/package.model';
import { usePackages } from '../hooks/usePackages';
import { useReactiveFilter } from '../hooks/useReactiveFilter';
import { PackageCard, StatusChangeEvent } from '../components/PackageCard';
import './Home.css';

interface NewPackageFormState {
  trackingCode: string;
  destinationHub: string;
  weightKg: string;
  priority: PackagePriority;
  status: PackageStatus;
}

const INITIAL_FORM: NewPackageFormState = {
  trackingCode: '',
  destinationHub: '',
  weightKg: '',
  priority: 'STANDARD',
  status: 'IN_TRANSIT'
};

const Home: React.FC = () => {
  const {
    packages,
    loading,
    isUsingSupabase,
    updateStatus,
    createPackage,
    deletePackage,
    refresh
  } = usePackages();

  // Estados de interfaz y preferencias
  const [statusFilter, setStatusFilter] = useState<PackageStatus | 'ALL'>('ALL');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Estados para alta y borrado de paquetes (Sincronización con Base de Datos)
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [formState, setFormState] = useState<NewPackageFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [packageToDelete, setPackageToDelete] = useState<{ id: string; trackingCode: string } | null>(null);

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
    priorityFilter: 'ALL',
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

  // Manejo de eliminación con confirmación
  const handleDeleteClick = (id: string) => {
    const pkg = packages.find((p) => p.id === id);
    if (pkg) {
      setPackageToDelete({ id: pkg.id, trackingCode: pkg.trackingCode });
    }
  };

  const handleConfirmDelete = async () => {
    if (!packageToDelete) return;
    const { id, trackingCode } = packageToDelete;
    try {
      await deletePackage(id);
      setToastMessage(`Paquete ${trackingCode} eliminado de la base de datos con éxito.`);
    } catch (err: unknown) {
      setToastMessage(err instanceof Error ? err.message : 'Error al eliminar el paquete de la base de datos');
    } finally {
      setPackageToDelete(null);
    }
  };

  // Generador de código aleatorio en formato LTK-XXXX-ES
  const generateRandomTrackingCode = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    setFormState((prev) => ({ ...prev, trackingCode: `LTK-${num}-ES` }));
  };

  // Abrir modal de nuevo paquete
  const handleOpenAddModal = () => {
    setFormError(null);
    const num = Math.floor(1000 + Math.random() * 9000);
    setFormState({
      ...INITIAL_FORM,
      trackingCode: `LTK-${num}-ES`
    });
    setIsAddModalOpen(true);
  };

  // Envío del formulario para crear nuevo paquete
  const handleCreatePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trackingTrimmed = formState.trackingCode.trim().toUpperCase();
    if (!/^LTK-\d{4}-ES$/.test(trackingTrimmed)) {
      setFormError('El código de seguimiento debe seguir el formato oficial LTK-XXXX-ES (ej. LTK-4821-ES).');
      return;
    }

    const hubTrimmed = formState.destinationHub.trim();
    if (!hubTrimmed) {
      setFormError('Debe ingresar un centro o Hub de destino válido.');
      return;
    }

    const parsedWeight = parseFloat(formState.weightKg);
    if (isNaN(parsedWeight) || parsedWeight <= 0) {
      setFormError('El peso debe ser un número positivo mayor que 0 kg.');
      return;
    }

    setIsSubmitting(true);
    try {
      await createPackage({
        trackingCode: trackingTrimmed,
        destinationHub: hubTrimmed,
        weightKg: parsedWeight,
        priority: formState.priority,
        status: formState.status
      });

      setToastMessage(`Paquete ${trackingTrimmed} registrado con éxito en la base de datos.`);
      setIsAddModalOpen(false);
      setFormState(INITIAL_FORM);
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Error al registrar el paquete en la base de datos');
    } finally {
      setIsSubmitting(false);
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
            {/* Botón para añadir nuevo paquete (Sincronizado con BD) */}
            <IonButton
              fill="solid"
              color="primary"
              className="add-package-btn"
              aria-label="Añadir nuevo paquete a la base de datos"
              onClick={handleOpenAddModal}
            >
              <IonIcon slot="start" icon={addOutline} aria-hidden="true" />
              <span className="add-btn-label">Añadir Paquete</span>
            </IonButton>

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
              onDelete={handleDeleteClick}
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
              {(searchTerm !== '' || statusFilter !== 'ALL') && (
                <IonButton
                  fill="outline"
                  className="clear-filters-btn"
                  aria-label="Restablecer filtros de búsqueda y estado"
                  onClick={() => {
                    onSearchChange('');
                    setStatusFilter('ALL');
                  }}
                >
                  <IonIcon slot="start" icon={refreshOutline} aria-hidden="true" />
                  Limpiar filtros
                </IonButton>
              )}
            </IonCardContent>
          </IonCard>
        )}

        {/* Modal para Registro de Nuevo Paquete en la Base de Datos */}
        <IonModal
          isOpen={isAddModalOpen}
          onDidDismiss={() => setIsAddModalOpen(false)}
          className="add-package-modal"
        >
          <IonHeader>
            <IonToolbar className="logitrack-header">
              <IonTitle>Registrar Nuevo Paquete</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setIsAddModalOpen(false)} fill="clear" color="light">
                  Cerrar
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>

          <IonContent className="modal-content ion-padding">
            <form onSubmit={handleCreatePackage} className="add-package-form" noValidate>
              <p className="form-description">
                Complete los datos del paquete para darlo de alta en la cinta transportadora y sincronizarlo con{' '}
                {isUsingSupabase ? 'la base de datos Supabase' : 'el almacenamiento local'}.
              </p>

              {formError && (
                <div className="form-error-banner" role="alert">
                  {formError}
                </div>
              )}

              {/* Código de Seguimiento */}
              <div className="form-field-group">
                <label className="form-label" htmlFor="form-tracking">
                  Código de Seguimiento (LTK-XXXX-ES) *
                </label>
                <div className="tracking-input-wrapper">
                  <IonInput
                    id="form-tracking"
                    value={formState.trackingCode}
                    placeholder="LTK-4821-ES"
                    aria-label="Código de seguimiento"
                    onIonInput={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        trackingCode: (e.detail.value ?? '').toUpperCase()
                      }))
                    }
                    className="form-text-input"
                    maxlength={11}
                    required
                  />
                  <IonButton
                    fill="outline"
                    color="primary"
                    type="button"
                    onClick={generateRandomTrackingCode}
                    title="Generar código aleatorio válido"
                    aria-label="Generar código aleatorio válido"
                    className="generate-code-btn"
                  >
                    <IonIcon icon={shuffleOutline} slot="icon-only" aria-hidden="true" />
                  </IonButton>
                </div>
              </div>

              {/* Hub de Destino */}
              <div className="form-field-group">
                <label className="form-label" htmlFor="form-hub">
                  Centro Logístico / Hub de Destino *
                </label>
                <IonInput
                  id="form-hub"
                  value={formState.destinationHub}
                  placeholder="Ej. Hub Madrid-Norte (MAD-01)"
                  aria-label="Centro logístico o hub de destino"
                  onIonInput={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      destinationHub: e.detail.value ?? ''
                    }))
                  }
                  className="form-text-input"
                  required
                />
              </div>

              {/* Peso en Kilogramos */}
              <div className="form-field-group">
                <label className="form-label" htmlFor="form-weight">
                  Peso del Paquete (kg) *
                </label>
                <IonInput
                  id="form-weight"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={formState.weightKg}
                  placeholder="Ej. 3.45"
                  aria-label="Peso en kilogramos"
                  onIonInput={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      weightKg: e.detail.value ?? ''
                    }))
                  }
                  className="form-text-input"
                  required
                />
              </div>

              {/* Nivel de Prioridad */}
              <div className="form-field-group">
                <label className="form-label" htmlFor="form-priority">
                  Nivel de Prioridad Logística *
                </label>
                <IonSelect
                  id="form-priority"
                  value={formState.priority}
                  interface="popover"
                  aria-label="Seleccionar prioridad"
                  onIonChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      priority: e.detail.value as PackagePriority
                    }))
                  }
                  className="form-select-input"
                >
                  <IonSelectOption value="CRITICAL">🔴 CRÍTICO (Alta urgencia)</IonSelectOption>
                  <IonSelectOption value="STANDARD">🔵 ESTÁNDAR (Ordinaria)</IonSelectOption>
                  <IonSelectOption value="LOW">⚪ BAJA (Sin prioridad)</IonSelectOption>
                </IonSelect>
              </div>

              {/* Estado Inicial */}
              <div className="form-field-group">
                <label className="form-label" htmlFor="form-status">
                  Estado Inicial en Cinta *
                </label>
                <IonSelect
                  id="form-status"
                  value={formState.status}
                  interface="popover"
                  aria-label="Seleccionar estado inicial"
                  onIonChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      status: e.detail.value as PackageStatus
                    }))
                  }
                  className="form-select-input"
                >
                  <IonSelectOption value="IN_TRANSIT">🟡 En Tránsito (Cinta)</IonSelectOption>
                  <IonSelectOption value="INSPECTED">🟢 Inspeccionado (Aprobado)</IonSelectOption>
                  <IonSelectOption value="REJECTED">🔴 Rechazado (Desviado)</IonSelectOption>
                </IonSelect>
              </div>

              {/* Botones de acción del Modal */}
              <div className="modal-actions">
                <IonButton
                  type="button"
                  fill="outline"
                  color="medium"
                  onClick={() => setIsAddModalOpen(false)}
                  className="modal-btn"
                  disabled={isSubmitting}
                >
                  Cancelar
                </IonButton>

                <IonButton
                  type="submit"
                  fill="solid"
                  color="primary"
                  className="modal-btn submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <IonSpinner name="dots" slot="start" />
                      Guardando...
                    </>
                  ) : (
                    'Guardar en Base de Datos'
                  )}
                </IonButton>
              </div>
            </form>
          </IonContent>
        </IonModal>

        {/* Alerta de confirmación de eliminación */}
        <IonAlert
          isOpen={packageToDelete !== null}
          header="Confirmar Eliminación"
          subHeader={packageToDelete?.trackingCode}
          message={`¿Está seguro de que desea eliminar permanentemente el paquete ${packageToDelete?.trackingCode} de la base de datos? Esta acción es irreversible.`}
          buttons={[
            {
              text: 'Cancelar',
              role: 'cancel',
              handler: () => setPackageToDelete(null)
            },
            {
              text: 'Eliminar Registro',
              role: 'destructive',
              handler: handleConfirmDelete
            }
          ]}
          onDidDismiss={() => setPackageToDelete(null)}
        />

        {/* Notificaciones Toast accesibles */}
        <IonToast
          isOpen={toastMessage !== null}
          message={toastMessage ?? ''}
          duration={3000}
          onDidDismiss={() => setToastMessage(null)}
          position="bottom"
          role="status"
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;
