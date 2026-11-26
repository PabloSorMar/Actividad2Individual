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
  timeOutline
} from 'ionicons/icons';

import { PackagePriority, PackageStatus, WarehousePackage } from '../models/package.model';
import './PackageCard.css';

/**
 * Evento emitido por el componente al cambiar el estado del paquete (equivalente a @Output)
 */
export interface StatusChangeEvent {
  id: string;
  newStatus: 'INSPECTED' | 'REJECTED';
}

/**
 * Props del componente PackageCard (equivalente a @Input y @Output en Angular)
 */
export interface PackageCardProps {
  // @Input() el objeto WarehousePackage
  packageItem: WarehousePackage;
  // @Output() statusChange = new EventEmitter<{ id: string, newStatus: string }>()
  onStatusChange?: (event: StatusChangeEvent) => void;
}

/**
 * Componente visual reutilizable para la representación y gestión de un paquete en cinta.
 * Sigue el patrón Component-Driven Architecture / desacoplamiento completo de la capa de datos.
 */
export const PackageCard: React.FC<PackageCardProps> = ({
  packageItem,
  onStatusChange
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
        return <IonBadge color="warning">En Tránsito</IonBadge>;
      case 'INSPECTED':
        return <IonBadge color="success">Inspeccionado</IonBadge>;
      case 'REJECTED':
        return <IonBadge color="danger">Rechazado</IonBadge>;
    }
  };

  const getPriorityBadge = (currentPriority: PackagePriority) => {
    switch (currentPriority) {
      case 'CRITICAL':
        return <IonBadge color="danger">CRÍTICO</IonBadge>;
      case 'STANDARD':
        return <IonBadge color="primary">ESTÁNDAR</IonBadge>;
      case 'LOW':
        return <IonBadge color="medium">BAJA</IonBadge>;
    }
  };

  return (
    <IonCard className={`package-card ${getStatusClass(status)}`}>
      <IonCardContent className="package-card-content">
        {/* Cabecera con Código de Seguimiento e Insignias */}
        <div className="card-top-row">
          <span className="card-tracking-code">{trackingCode}</span>
          <div className="card-badges">
            {getPriorityBadge(priority)}
            {getStatusBadge(status)}
          </div>
        </div>

        {/* Rejilla de información técnica y logística */}
        <div className="card-details-grid">
          <div className="card-detail-item card-destination">
            <IonIcon icon={locationOutline} aria-hidden="true" />
            <span>{destinationHub}</span>
          </div>

          <div className="card-detail-item">
            <IonIcon icon={scaleOutline} aria-hidden="true" />
            <span>{weightKg.toFixed(2)} kg</span>
          </div>

          <div className="card-detail-item">
            <IonIcon icon={timeOutline} aria-hidden="true" />
            <span>
              {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        {/* Botones de acción rápida requeridos por la Tarea 3 */}
        <div className="card-actions-row">
          <IonButton
            fill={status === 'INSPECTED' ? 'solid' : 'outline'}
            color="success"
            size="small"
            className="quick-action-btn"
            aria-label={`Marcar paquete ${trackingCode} como INSPECCIONADO`}
            onClick={handleInspect}
          >
            <IonIcon slot="start" icon={checkmarkCircleOutline} />
            Inspeccionar
          </IonButton>

          <IonButton
            fill={status === 'REJECTED' ? 'solid' : 'outline'}
            color="danger"
            size="small"
            className="quick-action-btn"
            aria-label={`Marcar paquete ${trackingCode} como RECHAZADO`}
            onClick={handleReject}
          >
            <IonIcon slot="start" icon={closeCircleOutline} />
            Rechazar
          </IonButton>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default PackageCard;
