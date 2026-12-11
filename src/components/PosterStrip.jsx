import Image from 'next/image';
import { posters } from '@/data/content';

/**
 * Two rows of small film and series posters that drift sideways in opposite directions.
 * Pure CSS: pauses on hover and focus, and under reduced motion the rows become plain
 * horizontally scrollable lists. Each row repeats its posters once so the loop has no gap.
 */
function Row({ items, reverse = false, label }) {
  const loop = [...items, ...items];
  return (
    <div className="posters__row" role="group" aria-label={label}>
      <ul className={`posters__track${reverse ? ' posters__track--rev' : ''}`}>
        {loop.map((p, i) => (
          <li key={`${p.n}-${i}`} className="posters__item" aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image
              src={`/images/posters/hx-poster-${p.n}.webp`}
              alt={i >= items.length ? '' : `Poster of ${p.title}`}
              width={180}
              height={270}
              sizes="140px"
              loading="lazy"
              unoptimized
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PosterStrip() {
  const half = Math.ceil(posters.length / 2);
  const a = posters.slice(0, half);
  const b = posters.slice(half).concat(posters.slice(0, 1));
  return (
    <div className="posters" tabIndex={0} aria-label="Film and series posters from the VOD library">
      <Row items={a} label="Films and series, first row" />
      <Row items={b} reverse label="Films and series, second row" />
    </div>
  );
}
