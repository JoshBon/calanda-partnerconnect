import {s05} from '../content/scenes.de';
import {CaptionArea, KickerTitle, KpiTile, Reveal, SourceLine} from '../components/ui';
import type {SceneProps} from './index';

type Ref = {label: string; value: string; text: string; source: string[]};

function Evidence({data: r}: {data: Ref}) {
  return (
    <div className="card s05-card">
      <p className="kicker kt-kicker">{r.label}</p>
      <div className="s05-head">
        <span className="kpi s05-value">{r.value}</span>
        <p className="body">{r.text}</p>
      </div>
      <div className="s05-source">
        <SourceLine>{r.source[0]}</SourceLine>
        {r.source.slice(1).map(l => <p key={l} className="caption muted">{l}</p>)}
      </div>
    </div>
  );
}

// Schritte: 0 Evidenz (HBR) · 1 Praxisbeispiel (Anbieterbericht) · 2 unsere Ziele
export default function Scene05({step}: SceneProps) {
  const b = s05.body;
  return (
    <div className="scene-pad">
      <KickerTitle kicker={s05.kicker} title={s05.title} pills={s05.pills}/>
      <div className="row s05-refs">
        <Reveal show={step >= 0} className="grow"><Evidence data={b.evidence}/></Reveal>
        <Reveal show={step >= 1} className="grow"><Evidence data={b.example}/></Reveal>
      </div>
      <Reveal show={step >= 2} className="s05-targets">
        <p className="kicker kt-kicker">{b.targetsLabel}</p>
        <div className="row stagger">
          {b.targets.map(t => <div key={t.value} className="grow"><KpiTile kpi={t} compact run={step >= 2}/></div>)}
        </div>
      </Reveal>
      <CaptionArea scene={s05}><p className="caption muted">{b.caption}</p></CaptionArea>
    </div>
  );
}
