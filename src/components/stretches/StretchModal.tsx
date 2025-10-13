import { Stretch } from '@/types/stretch';
import { formatStretchTiming, getYouTubeVideoId, formatCommaSeparatedList } from '@/utils/format';

interface StretchModalProps {
  stretch: Stretch | null;
  onClose: () => void;
}

export function StretchModal({ stretch, onClose }: StretchModalProps) {
  if (!stretch) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
    >
      <div 
        className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold">{stretch.Stretch}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg mb-2">Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <p><span className="font-medium">Target Area:</span> {stretch['Target Area']}</p>
              {stretch['Sub-Target'] && (
                <p><span className="font-medium">Sub-Target Area:</span> {stretch['Sub-Target']}</p>
              )}
              {stretch.Timing && (
                <p><span className="font-medium">Timing:</span> {formatStretchTiming(stretch.Timing)}</p>
              )}
            </div>
          </div>

          {stretch.Additional && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Additional Information</h3>
              <p className="text-gray-700">{stretch.Additional}</p>
            </div>
          )}

          {stretch.Sports && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Recommended for</h3>
              <p className="text-gray-700">{formatCommaSeparatedList(stretch.Sports)}</p>
            </div>
          )}

          {(stretch.Assitance || stretch['Required Equipment']) && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Equipment & Assistance</h3>
              {stretch['Required Equipment'] && (
                <p><span className="font-medium">Required Equipment:</span> {stretch['Required Equipment']}</p>
              )}
              {stretch.Assitance && (
                <p><span className="font-medium">Assistance Needed:</span> {stretch.Assitance}</p>
              )}
            </div>
          )}

          {(stretch.Variants || stretch['Recommended Stretches']) && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Related Stretches</h3>
              {stretch.Variants && (
                <p><span className="font-medium">Variations:</span> {formatCommaSeparatedList(stretch.Variants)}</p>
              )}
              {stretch['Recommended Stretches'] && (
                <p><span className="font-medium">Recommended Combinations:</span> {formatCommaSeparatedList(stretch['Recommended Stretches'])}</p>
              )}
            </div>
          )}

          {stretch['Video Link'] && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Video Tutorial</h3>
              <div className="relative w-full aspect-video">
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src={`https://www.youtube.com/embed/${getYouTubeVideoId(stretch['Video Link'])}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}