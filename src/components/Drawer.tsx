import {useContext, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {ArrowRight, Plus, X} from 'lucide-react';
import type {Drawer as DrawerData} from '../content/scenes.de';
import {Navigate, StageOverlay, useFocusTrap} from '../lib/util';
import {Rich} from './Rich';

/** Schublade auf der Bühne («Daten und Systeme», «Methodik & Annahmen»). Standard: geschlossen. */
export function Drawer({data}: {data: DrawerData}) {
  const [open, setOpen] = useState(false);
  const overlay = useContext(StageOverlay);
  const navigate = useContext(Navigate);
  const panel = useRef<HTMLDivElement>(null);
  useFocusTrap(panel, open);
  return (
    <>
      <button className="drawer-trigger body" aria-expanded={open} onClick={() => setOpen(true)}>
        <Plus size={16} aria-hidden/> {data.title}
      </button>
      {open && overlay && createPortal(
        <div className="drawer-scrim" onClick={() => setOpen(false)}>
          <div
            ref={panel} className="drawer-panel" role="dialog" aria-modal="true" aria-label={data.title}
            onClick={e => e.stopPropagation()}
            onKeyDown={e => {
              if (e.key === 'Tab') return;
              e.stopPropagation(); // Pfeiltasten und Leertaste wechseln die Szene nicht, solange die Schublade offen ist
              if (e.key === 'Escape') setOpen(false);
            }}
          >
            <div className="drawer-head">
              <p className="kicker drawer-title">{data.title}</p>
              <button className="icon-btn" aria-label="Schliessen" onClick={() => setOpen(false)}><X size={18}/></button>
            </div>
            <ul className="drawer-list">
              {data.items.map((item, i) => <li key={i} className="body"><Rich text={item}/></li>)}
            </ul>
            {data.link && (
              <button className="drawer-link body" onClick={() => navigate(data.link!.href)}>
                {data.link.label} <ArrowRight size={16} aria-hidden/>
              </button>
            )}
          </div>
        </div>,
        overlay,
      )}
    </>
  );
}
