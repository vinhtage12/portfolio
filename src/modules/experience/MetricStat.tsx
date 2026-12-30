import { MetricIcon } from '@modules/content/types';
import {
  Clock,
  Database,
  Layers,
  ListChecks,
  Users,
  Workflow
} from 'lucide-react';

const METRIC_ICONS: Record<MetricIcon, typeof Users> = {
  [MetricIcon.Users]: Users,
  [MetricIcon.Database]: Database,
  [MetricIcon.ListChecks]: ListChecks,
  [MetricIcon.Clock]: Clock,
  [MetricIcon.Workflow]: Workflow,
  [MetricIcon.Layers]: Layers
};

interface IMetricStatProps {
  icon: MetricIcon;
  value: string;
  label: string;
}

export const MetricStat = ({ icon, value, label }: IMetricStatProps) => {
  const Icon = METRIC_ICONS[icon];
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
      <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <div className="flex flex-col leading-tight">
        <span className="text-base font-semibold text-foreground">{value}</span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
    </div>
  );
};
