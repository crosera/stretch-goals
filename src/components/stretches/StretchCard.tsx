import { Stretch } from '@/types/stretch';
import { formatStretchTiming, formatCommaSeparatedList } from '@/utils/format';

interface StretchCardProps {
  stretch: Stretch;
  onClick: () => void;
}

export function StretchCard({ stretch, onClick }: StretchCardProps) {
  return (
    <div
      className="border rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
    >
      <h3 className="text-lg font-semibold mb-2">{stretch.Stretch || 'Unnamed Stretch'}</h3>
      <div className="space-y-1 text-sm">
        {stretch['Target Area'] && (
          <p><span className="font-medium">Target Area:</span> {stretch['Target Area']}</p>
        )}
        {stretch['Sub-Target'] && (
          <p><span className="font-medium">Sub-Target:</span> {stretch['Sub-Target']}</p>
        )}
        {stretch.Timing && (
          <p><span className="font-medium">Timing:</span> {formatStretchTiming(stretch.Timing)}</p>
        )}
          {stretch.Sports && (
          <p><span className="font-medium">Sports:</span> {formatCommaSeparatedList(stretch.Sports)}</p>
        )}
      </div>
      <button
        className="mt-4 text-blue-600 hover:text-blue-800"
        onClick={onClick}
      >
        View Details →
      </button>
    </div>
  );
}