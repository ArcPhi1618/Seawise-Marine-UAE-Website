import { SERVICE_DIVISIONS } from '@/content/services';
import type { PageId } from '@/config/navigation';
export function RelatedServices({
  currentService,
  onNavigate,
}: {
  currentService: string;
  onNavigate: (page: PageId) => void;
}) {
  return (
    <div className="mt-6 pt-5 border-t border-neutral-700">
      <p className="text-sm text-neutral-400 mb-3">Looking for a different kind of support?</p>
      <div className="space-y-3">
        {SERVICE_DIVISIONS.filter((item) => item.id !== currentService).map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(event) => {
              if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                onNavigate(item.id);
              }
            }}
            className="block text-sm text-neutral-300 hover:text-white underline underline-offset-4"
          >
            {item.title}: {item.description}
          </a>
        ))}
      </div>
    </div>
  );
}
