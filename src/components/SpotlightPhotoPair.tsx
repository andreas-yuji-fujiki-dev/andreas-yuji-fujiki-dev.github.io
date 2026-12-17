import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { Language, LocalizedText } from '../types/portfolio';
import './SpotlightPhotoPair.scss';

export interface SpotlightPhotoItem {
  id: string;
  url?: string;
  caption: LocalizedText;
  placeholderHint: string;
}

interface SpotlightPhotoPairProps {
  photos: SpotlightPhotoItem[];
  lang: Language;
}

export function SpotlightPhotoPair({ photos, lang }: SpotlightPhotoPairProps) {
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  return (
    <div className="spotlight-photos">
      {photos.map((photo) => {
        const hasImg = Boolean(photo.url && !failedPhotos[photo.id]);
        return (
          <figure key={photo.id} className="spotlight-photo">
            <div className="spotlight-photo__frame">
              {hasImg ? (
                <img
                  src={photo.url}
                  alt={photo.caption[lang]}
                  className="spotlight-photo__img"
                  onError={() =>
                    setFailedPhotos((prev) => ({ ...prev, [photo.id]: true }))
                  }
                />
              ) : (
                <div className="spotlight-photo__placeholder">
                  <ImageIcon size={24} strokeWidth={1.5} />
                  <span>{photo.caption[lang]}</span>
                  <code>{photo.placeholderHint}</code>
                </div>
              )}
            </div>
          </figure>
        );
      })}
    </div>
  );
}
