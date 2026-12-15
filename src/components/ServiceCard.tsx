import { ArrowUpRight, BatteryCharging, Boxes, Cable, ClipboardCheck, Cog, Construction, PackageSearch, Settings2, Truck, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '../data/types';

const iconByService: Record<string, typeof Wrench> = {
  'mhe-rental-solutions': Truck,
  'spare-parts-supply': PackageSearch,
  'equipment-maintenance-repair': Wrench,
  'amc-cmc': ClipboardCheck,
  'mhe-restoration-refurbishment': Cog,
  'lead-acid-battery-regeneration': BatteryCharging,
  'mhe-retrofitting-modernization': Settings2,
  'equipment-installation-commissioning': Construction,
  'conveyor-installation-commissioning': Cable,
  'customized-material-handling-solutions': Boxes,
};

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = iconByService[service.id] ?? Wrench;
  return (
    <article className="service-card">
      <div className="service-card-topline"><span className="service-number">{String(index + 1).padStart(2, '0')}</span><Icon size={23} strokeWidth={1.65} aria-hidden="true" /></div>
      <div className="service-card-body">
        <h3><Link to={`/services/${service.slug}`}>{service.name}</Link></h3>
        <p>{service.shortDescription}</p>
        <Link className="service-card-link" to={`/services/${service.slug}`}>Explore service<ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
