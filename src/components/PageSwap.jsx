import { useMemo } from 'react';
import CardSwap, { Card } from './CardSwap.jsx';
import { useViewportSize } from '../hooks/useMediaQuery.js';
import './PageSwap.css';

export const PAGE_TITLES = ['About', 'Projects', 'Experience'];

const BASE = { width: 500, height: 400, cardDistance: 60, verticalDistance: 70 };

/**
 * Fit the fanned stack of `count` cards inside the viewport. The stack
 * footprint is roughly (w + (count-1)*dx) by (h + (count-1)*dy), so scale
 * the desktop geometry down uniformly until it fits with a margin.
 */
function fitCards(vw, vh, count) {
  const steps = Math.max(0, count - 1);
  const margin = Math.min(48, Math.max(20, vw * 0.06));
  const footW = BASE.width + steps * BASE.cardDistance;
  const footH = BASE.height + steps * BASE.verticalDistance;
  const scale = Math.min(1, (vw - margin * 2) / footW, (vh - margin * 2) / footH);
  const s = Math.max(0.42, scale);
  return {
    width: Math.round(BASE.width * s),
    height: Math.round(BASE.height * s),
    cardDistance: Math.round(BASE.cardDistance * s),
    verticalDistance: Math.round(BASE.verticalDistance * s),
    scale: s,
  };
}

export function PageSheet({ title, closing, onBack }) {
  return (
    <div
      className={`page-sheet${closing ? ' is-out' : ''}`}
      onClick={onBack}
      role="presentation"
    >
      <h1 className="page-sheet__title">{title}</h1>
    </div>
  );
}

export default function PageSwap({
  titles = PAGE_TITLES,
  closing,
  covered,
  swapSignal = 0,
  swapIndex = null,
  onDismiss,
  onSelect,
}) {
  const { width: vw, height: vh } = useViewportSize();
  const geo = useMemo(() => fitCards(vw, vh, titles.length), [vw, vh, titles.length]);

  return (
    <div
      className={`page-swap${closing ? ' is-out' : ''}${covered ? ' is-covered' : ''}`}
      onClick={onDismiss}
      role="presentation"
    >
      <div
        className="page-swap__stage"
        onClick={e => e.stopPropagation()}
        style={{
          '--cs-dx': `${geo.cardDistance}px`,
          '--cs-dy': `${geo.verticalDistance}px`,
          '--cs-scale': geo.scale,
        }}
      >
        <CardSwap
          width={geo.width}
          height={geo.height}
          cardDistance={geo.cardDistance}
          verticalDistance={geo.verticalDistance}
          autoPlay={false}
          swapSignal={swapSignal}
          swapIndex={swapIndex}
          pauseOnHover={false}
          skewAmount={6}
          easing="elastic"
        >
          {titles.map(title => (
            <Card key={title} customClass="swap-card">
              <button
                type="button"
                className="swap-card__header"
                onClick={e => {
                  e.stopPropagation();
                  const card = e.currentTarget.closest('.card');
                  onSelect?.(title, (card || e.currentTarget).getBoundingClientRect());
                }}
              >
                {title}
              </button>
              <div className="swap-card__body" />
            </Card>
          ))}
        </CardSwap>
      </div>
    </div>
  );
}
