import React from 'react';
import CertificateCard from './CertificateCard';
import Icon from '../../../components/AppIcon';


const CertificateGrid = ({ 
  certificates, 
  viewMode, 
  onView, 
  onDownload, 
  onShare, 
  onPrint,
  className = '' 
}) => {
  if (certificates?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Award" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
          No certificates found
        </h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or continue your spiritual journey to earn certificates.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {certificates?.map((certificate) => (
            <CertificateCard
              key={certificate?.id}
              certificate={certificate}
              onView={onView}
              onDownload={onDownload}
              onShare={onShare}
              onPrint={onPrint}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {certificates?.map((certificate) => (
            <CertificateCard
              key={certificate?.id}
              certificate={certificate}
              onView={onView}
              onDownload={onDownload}
              onShare={onShare}
              onPrint={onPrint}
              className="flex flex-col md:flex-row md:items-center"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificateGrid;