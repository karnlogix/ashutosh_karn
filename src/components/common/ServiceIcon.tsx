import React from 'react';
import {
  BookOpenCheck,
  ReceiptText,
  FileSpreadsheet,
  Percent,
  Building2,
  ClipboardCheck,
  BarChart3,
  BriefcaseBusiness,
} from 'lucide-react';
import { ServiceIconKey } from '../../data/servicesData';

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'BookOpenCheck':
      return <BookOpenCheck className={className} aria-hidden="true" />;
    case 'ReceiptText':
      return <ReceiptText className={className} aria-hidden="true" />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'Percent':
      return <Percent className={className} aria-hidden="true" />;
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'BarChart3':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'BriefcaseBusiness':
      return <BriefcaseBusiness className={className} aria-hidden="true" />;
  }
}
