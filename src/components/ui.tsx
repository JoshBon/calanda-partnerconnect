// Gemeinsame Bausteine des Design-Systems «Caleira Pitch». Farben nur über Tokens (styles.css).
import {useContext, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {ASSUMPTION_LEGEND, type ExceptionBox as ExceptionData, type Kpi, type SceneBase, type Stage, type StagePillGroup, type Statement, type Step} from '../content/scenes.de';
import {ReducedMotion} from '../lib/util';
import {hasMarkup, Rich, usesAssumptions} from './Rich';

const STAGE_KEY: Record<Stage, string> = {'MVP': 'mvp', 'Stufe 2': 's2', 'Stufe 3': 's3', 'KI-Pilot': 'ki'};

export function StagePill({stage, label}: {stage: Stage; label?: string}) {
  return <span className="stage-pill kicker" data-stage={STAGE_KEY[stage]}>{label ?? stage}</span>;
}

export function ReqTag({id}: {id: string}) {
  return <span className="req-tag kicker">{id}</span>;
}

export function PillGroup({group}: {group: StagePillGroup}) {
  return (
    <span className="pill-group">
      <StagePill stage={group.stage} label={group.label}/>
      {group.reqs.map(r => <ReqTag key={r} id={r}/>)}
    </span>
  );
}

/** Kicker (mit Stufen-Pills rechts) und Satztitel. */
export function KickerTitle({kicker, title, pills = [], hero = false}: {kicker: string; title: string; pills?: StagePillGroup[]; hero?: boolean}) {
  return (
    <header className="kt">
      <div className="kt-line">
        <p className="kicker kt-kicker">{kicker}</p>
        {pills.length > 0 && <div className="kt-pills">{pills.map(g => <PillGroup key={g.stage + (g.label ?? '')} group={g}/>)}</div>}
      </div>
      <h1 className={hero ? 'title-hero kt-title' : 'slide-title kt-title'}>{title}</h1>
    </header>
  );
}

/** Ein- und Ausblenden pro Schritt. Unsichtbares bleibt im Layout, ist aber nicht fokussierbar. */
export function Reveal({show, children, className = '', style}: {show: boolean; children: ReactNode; className?: string; style?: CSSProperties}) {
  return <div className={`reveal ${show ? 'is-shown' : ''} ${className}`} aria-hidden={!show} inert={!show} style={style}>{children}</div>;
}

export function StepCircle({children, soot = false}: {children: ReactNode; soot?: boolean}) {
  return <span className={`step-circle step ${soot ? 'is-soot' : ''}`}>{children}</span>;
}

/** Schrittfolge mit Kreisen, 1,5 px Verbindungslinie, Akteur und optional Stufen-Pill. shown = Anzahl sichtbarer Schritte. */
export function StepRow({steps, shown, kpiLabel = 'KPI-Messpunkt'}: {steps: Step[]; shown: number; kpiLabel?: string}) {
  return (
    <ol className="step-row" style={{'--n': steps.length} as CSSProperties}>
      {steps.map((s, i) => (
        <li key={i} className={`step-item reveal ${i < shown ? 'is-shown' : ''}`} aria-hidden={i >= shown} inert={i >= shown}>
          <div className="step-head">
            {s.kpi && <span className="kicker step-kpi">{kpiLabel}</span>}
            <StepCircle>{i + 1}</StepCircle>
          </div>
          <p className="body step-text"><Rich text={s.text}/></p>
          <p className="caption step-actor">{s.actor}</p>
          {s.pill && <StagePill stage={s.pill}/>}
        </li>
      ))}
    </ol>
  );
}

/** Zahl einmal hochzählen (nur ganze Zahlen ohne weitere Ziffern im Text). */
export function CountUp({value, run}: {value: string; run: boolean}) {
  const reduced = useContext(ReducedMotion);
  const [shown, setShown] = useState(value);
  const done = useRef(false);
  useLayoutEffect(() => {
    const m = /^(\D*?)(\d[\d’]*)(\D*)$/.exec(value);
    if (!m || !run || reduced || done.current) return;
    done.current = true;
    const target = Number(m[2].replace(/’/g, ''));
    const fmt = (n: number) => m[1] + Math.round(n).toLocaleString('de-CH').replace(/[’']/g, '’') + m[3];
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 700);
      setShown(fmt(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    setShown(fmt(0));
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); setShown(value); };
  }, [run, reduced, value]);
  return <>{shown}</>;
}

/** KPI-Kachel: Zahl, eine Zeile Text, optional Detail. key = die eine Schlüsselzahl der Szene (gross, ember). */
export function KpiTile({kpi, run = true}: {kpi: Kpi; run?: boolean}) {
  return (
    <div className={`kpi-tile ${kpi.key ? 'is-key' : ''}`}>
      <p className={`${kpi.key ? 'kpi-xl' : 'kpi'} kpi-value`}>{hasMarkup(kpi.value) ? <Rich text={kpi.value}/> : <CountUp value={kpi.value} run={run}/>}</p>
      <p className="body kpi-label">{kpi.label}</p>
      {kpi.detail && <p className="caption kpi-detail">{kpi.detail}</p>}
    </div>
  );
}

/** Volle Breite, Russ-Fläche, Lead-Text in Creme, Kicker in Amber. Max. eine pro Szene. */
export function StatementBox({statement}: {statement: Statement}) {
  return (
    <div className="statement" data-theme="dark">
      <p className="kicker statement-kicker">{statement.kicker}</p>
      <p className="lead statement-text"><Rich text={statement.text}/></p>
    </div>
  );
}

/** Ausnahmefall: Karte mit 3 px Flammen-Balken oben. */
export function ExceptionBox({data}: {data: ExceptionData}) {
  return (
    <div className="exception">
      <p className="kicker exception-title">{data.title}</p>
      {data.lines.map((l, i) => <p key={i} className="body"><Rich text={l}/></p>)}
    </div>
  );
}

export function SourceLine({children}: {children: ReactNode}) {
  return <p className="caption source-line">Quelle: {children}</p>;
}

/** Caption-Bereich unten in der Szene: Quellen, Hinweise und automatisch die Legende für Annahmen. */
export function CaptionArea({scene, children}: {scene: SceneBase; children?: ReactNode}) {
  const legend = usesAssumptions(scene);
  if (!children && !legend) return null;
  return (
    <div className="caption-area">
      {children}
      {legend && <p className="caption legend"><sup className="assumption-mark">A</sup> {ASSUMPTION_LEGEND.replace(/^A /, '')}</p>}
    </div>
  );
}
