import React from 'react';
import {
  IonCard,
  IonCardContent,
  IonBadge,
  IonButton,
  IonIcon
} from '@ionic/react';
import {
  checkmarkCircleOutline,
  closeCircleOutline,
  locationOutline,
  scaleOutline,
  timeOutline,
  trashOutline
} from 'ionicons/icons';

import { PackagePriority, PackageStatus, WarehousePackage } from '../models/package.model';
import './PackageCard.css';

export interface StatusChangeEvent {
  id: string;
  newStatus: 'INSPECTED' | 'REJECTED';
}

export interface PackageCardProps {
  packageItem: WarehousePackage;
  onStatusChange?: (event: StatusChangeEvent) => void;
  onDelete?: (id: string) => void;
}

/**
 * Componente visual reutilizable para la representación y gestión de un paquete en cinta.
 * Optimizado para accesibilidad WCAG 2.1 AA y ergonomía industrial (botones táctiles >= 44px).
 */
export const PackageCard: React.FC<PackageCardProps> = ({
  packageItem,
  onStatusChange,
  onDelete
}) => {
  const { id, trackingCode, destinationHub, weightKg, priority, status, timestamp } = packageItem;

  const handleInspect = () => {
    if (onStatusChange) {
      onStatusChange({ id, newStatus: 'INSPECTED' });
    }
  };

  const handleReject = () => {
    if (onStatusChange) {
      onStatusChange({ id, newStatus: 'REJECTED' });
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(id);
    }
  };

  const getStatusClass = (currentStatus: PackageStatus): string => {
    switch (currentStatus) {
      case 'IN_TRANSIT':
        return 'status-in-transit';
      case 'INSPECTED':
        return 'status-inspected';
      case 'REJECTED':
        return 'status-rejected';
    }
  };

  const getStatusBadge = (currentStatus: PackageStatus) => {
    switch (currentStatus) {
      case 'IN_TRANSIT':
        return <IonBadge color="warning" className="card-badge" aria-label="Estado: En Tránsito">En Tránsito</IonBadge>;
      case 'INSPECTED':
        return <IonBadge color="success" className="card-badge" aria-label="Estado: Inspeccionado">Inspeccionado</IonBadge>;
      case 'REJECTED':
        return <IonBadge color="danger" className="card-badge" aria-label="Estado: Rechazado">Rechazado</IonBadge>;
    }
  };

  const getPriorityBadge = (currentPriority: PackagePriority) => {
    switch (currentPriority) {
      case 'CRITICAL':
        return <IonBadge color="danger" className="card-badge" aria-label="Prioridad: Crítica">CRÍTICO</IonBadge>;
      case 'STANDARD':
        return <IonBadge color="primary" className="card-badge" aria-label="Prioridad: Estándar">ESTÁNDAR</IonBadge>;
      case 'LOW':
        return <IonBadge color="medium" className="card-badge" aria-label="Prioridad: Baja">BAJA</IonBadge>;
    }
  };

  return (
    <IonCard
      className={`package-card ${getStatusClass(status)}`}
      role="article"
      aria-label={`Paquete ${trackingCode}, destino ${destinationHub}, peso ${weightKg.toFixed(2)} kilos, prioridad ${priority}, estado ${status}`}
    >
      <IonCardContent className="package-card-content">
        {/* 1. Nombre / Código de seguimiento en lo más alto */}
        <div className="card-header-name">
          <span className="card-tracking-code">{trackingCode}</span>
        </div>

        {/* 2. Estados e insignias debajo del nombre */}
        <div className="card-badges" role="group" aria-label="Etiquetas del paquete">
          {getPriorityBadge(priority)}
          {getStatusBadge(status)}
        </div>

        {/* 3. Hub de destino debajo de los estados */}
        <div className="card-destination-row">
          <div className="card-detail-item card-destination">
            <IonIcon icon={locationOutline} aria-hidden="true" />
            <span>Destino: <strong className="card-detail-value">{destinationHub}</strong></span>
          </div>
        </div>

        {/* 4. Datos del paquete (Peso y Hora) */}
        <div className="card-meta-row">
          <div className="card-detail-item">
            <IonIcon icon={scaleOutline} aria-hidden="true" />
            <span>Peso: <strong className="card-detail-value">{weightKg.toFixed(2)} kg</strong></span>
          </div>

          <div className="card-detail-item">
            <IonIcon icon={timeOutline} aria-hidden="true" />
            <span>Hora: <strong className="card-detail-value">{timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong></span>
          </div>
        </div>

        {/* 5. Botones de acción rápida debajo del todo */}
        <div className="card-actions-row" role="group" aria-label="Acciones de clasificación y gestión del paquete">
          {onDelete && (
            <IonButton
              fill="clear"
              color="danger"
              className="delete-action-btn"
              aria-label={`Eliminar paquete ${trackingCode} de la base de datos`}
              title="Eliminar registro"
              onClick={handleDelete}
            >
              <IonIcon slot="icon-only" icon={trashOutline} aria-hidden="true" />
            </IonButton>
          )}

          <div className="status-actions-group">
            <IonButton
              fill={status === 'INSPECTED' ? 'solid' : 'outline'}
              color="success"
              className="quick-action-btn"
              aria-label={`Marcar paquete ${trackingCode} como INSPECCIONADO`}
              aria-pressed={status === 'INSPECTED'}
              onClick={handleInspect}
            >
              <IonIcon slot="start" icon={checkmarkCircleOutline} aria-hidden="true" />
              Inspeccionar
            </IonButton>

            <IonButton
              fill={status === 'REJECTED' ? 'solid' : 'outline'}
              color="danger"
              className="quick-action-btn"
              aria-label={`Marcar paquete ${trackingCode} como RECHAZADO`}
              aria-pressed={status === 'REJECTED'}
              onClick={handleReject}
            >
              <IonIcon slot="start" icon={closeCircleOutline} aria-hidden="true" />
              Rechazar
            </IonButton>
          </div>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default PackageCard;
