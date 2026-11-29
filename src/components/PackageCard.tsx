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
  barcodeOutline,
  flashOutline,
  shieldCheckmarkOutline,
  arrowDownOutline,
  hourglassOutline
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
}

/**
 * Componente visual reutilizable para la representación y clasificación de un paquete en cinta.
 * Diseño moderno de "Etiqueta Logística Inteligente" optimizado para ergonomía y accesibilidad WCAG 2.1 AA.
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
        return (
          <IonBadge color="warning" className="card-badge" aria-label="Estado: En Tránsito">
            <IonIcon icon={hourglassOutline} className="badge-icon" aria-hidden="true" />
            En Tránsito
          </IonBadge>
        );
      case 'INSPECTED':
        return (
          <IonBadge color="success" className="card-badge" aria-label="Estado: Inspeccionado">
            <IonIcon icon={checkmarkCircleOutline} className="badge-icon" aria-hidden="true" />
            Inspeccionado
          </IonBadge>
        );
      case 'REJECTED':
        return (
          <IonBadge color="danger" className="card-badge" aria-label="Estado: Rechazado">
            <IonIcon icon={closeCircleOutline} className="badge-icon" aria-hidden="true" />
            Rechazado
          </IonBadge>
        );
    }
  };

  const getPriorityBadge = (currentPriority: PackagePriority) => {
    switch (currentPriority) {
      case 'CRITICAL':
        return (
          <IonBadge color="danger" className="card-badge" aria-label="Prioridad: Crítica">
            <IonIcon icon={flashOutline} className="badge-icon" aria-hidden="true" />
            CRÍTICO
          </IonBadge>
        );
      case 'STANDARD':
        return (
          <IonBadge color="primary" className="card-badge" aria-label="Prioridad: Estándar">
            <IonIcon icon={shieldCheckmarkOutline} className="badge-icon" aria-hidden="true" />
            ESTÁNDAR
          </IonBadge>
        );
      case 'LOW':
        return (
          <IonBadge color="medium" className="card-badge" aria-label="Prioridad: Baja">
            <IonIcon icon={arrowDownOutline} className="badge-icon" aria-hidden="true" />
            BAJA
          </IonBadge>
        );
    }
  };

  return (
    <IonCard
      className={`package-card ${getStatusClass(status)}`}
      role="article"
      aria-label={`Paquete ${trackingCode}, destino ${destinationHub}, peso ${weightKg.toFixed(2)} kilos, prioridad ${priority}, estado ${status}`}
    >
      <IonCardContent className="package-card-content">
        {/* Cabecera con Código de Seguimiento, Icono de Escáner e Insignias */}
        <div className="card-top-row">
          <div className="tracking-wrapper">
            <IonIcon icon={barcodeOutline} className="barcode-icon" aria-hidden="true" />
            <span className="card-tracking-code font-mono-code">{trackingCode}</span>
          </div>
          <div className="card-badges" role="group" aria-label="Etiquetas del paquete">
            {getPriorityBadge(priority)}
            {getStatusBadge(status)}
          </div>
        </div>

        {/* Rejilla de información técnica y logística estructurada */}
        <div className="card-details-grid">
          <div className="card-detail-item card-destination">
            <IonIcon icon={locationOutline} aria-hidden="true" />
            <span>Destino: <strong>{destinationHub}</strong></span>
          </div>

          <div className="card-detail-item">
            <IonIcon icon={scaleOutline} aria-hidden="true" />
            <span>Peso: <strong>{weightKg.toFixed(2)} kg</strong></span>
          </div>

          <div className="card-detail-item">
            <IonIcon icon={timeOutline} aria-hidden="true" />
            <span>Hora: <strong>{timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong></span>
          </div>
        </div>

        {/* Botones de acción rápida con objetivo táctil industrial >= 44px (WCAG 2.5.5) */}
        <div className="card-actions-row" role="group" aria-label="Acciones de clasificación del paquete">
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
      </IonCardContent>
    </IonCard>
  );
};

export default PackageCard;
