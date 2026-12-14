import { CarFront, Factory, FlaskConical, Package, Pill, Shirt, Utensils, Warehouse } from 'lucide-react';

const iconByApplicationId: Record<string, typeof Warehouse> = {
  automotive: CarFront,
  'warehousing-logistics': Warehouse,
  'engineering-manufacturing': Factory,
  'food-beverage': Utensils,
  pharmaceutical: Pill,
  'plastic-packaging': Package,
  textile: Shirt,
  chemical: FlaskConical,
};

export function ApplicationIcon({ applicationId, size = 22, className }: { applicationId: string; size?: number; className?: string }) {
  const Icon = iconByApplicationId[applicationId] ?? Warehouse;
  return <Icon size={size} strokeWidth={1.6} className={className} aria-hidden="true" />;
}
