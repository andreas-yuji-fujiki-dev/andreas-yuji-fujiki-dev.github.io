import { useState } from 'react';
import { Image as ImageIcon, Info } from 'lucide-react';
import { Language, LocalizedText } from '../types/portfolio';
import './SpotlightPhotoPair.scss';

export interface SpotlightPhotoItem {
  id: string;
  url?: string;
  caption: LocalizedText;
  placeholderHint: string;
  fit?: 'cover' | 'contain';
  position?: string;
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
                <>
                  <img
                    src={photo.url}
                    alt={photo.caption[lang]}
                    className={`spotlight-photo__img ${photo.fit === 'contain' ? 'spotlight-photo__img--contain' : ''}`}
                    style={photo.position ? { objectPosition: photo.position } : undefined}
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [photo.id]: true }))
                    }
                  />

                  {/* Dark veil that fades out on hover */}
                  <div className="spotlight-photo__veil" aria-hidden="true" />

                  {/* Caption that animates from center to top-right corner on hover */}
                  <figcaption className="spotlight-photo__caption">
                    {photo.caption[lang]}
                  </figcaption>

                  <span
                    className="spotlight-photo__ai-note"
                    title={
                      lang === 'pt'
                        ? 'Foto restaurada com upscaling por IA'
                        : 'Photo restored with AI upscaling'
                    }
                  >
                    <Info size={11} aria-hidden="true" />
                    <span>{lang === 'pt' ? 'Upscaling com IA' : 'Upscaled with AI'}</span>
                  </span>
                </>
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
