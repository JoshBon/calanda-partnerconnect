import type {ComponentType} from 'react';
import type {DemoCue as DemoData, SceneBase} from '../content/scenes.de';
import {DemoCue} from '../components/DemoCue';
import {KickerTitle} from '../components/ui';
import Scene01 from './Scene01';
import Scene02 from './Scene02';
import Scene03 from './Scene03';
import Scene04 from './Scene04';
import Scene05 from './Scene05';
import Scene06 from './Scene06';
import Scene08 from './Scene08';
import Scene10 from './Scene10';
import Scene11 from './Scene11';
import Scene13 from './Scene13';
import Scene14 from './Scene14';
import Scene16 from './Scene16';

export interface SceneProps { scene: SceneBase; step: number }

function DemoScene({scene}: SceneProps) {
  return <DemoCue scene={scene} cue={scene.body as DemoData}/>;
}

/** Noch nicht gebaute Szene (Phase 2). */
function Placeholder({scene}: SceneProps) {
  return (
    <div className="scene-pad">
      <KickerTitle kicker={scene.kicker} title={scene.title} pills={scene.pills}/>
      <p className="caption placeholder-note">Diese Szene wird in Phase 2 gebaut.</p>
    </div>
  );
}

const REGISTRY: Record<string, ComponentType<SceneProps>> = {
  'scene-1': Scene01,
  'scene-2': Scene02,
  'scene-3': Scene03,
  'scene-4': Scene04,
  'scene-5': Scene05,
  'scene-6': Scene06,
  'scene-7': DemoScene,
  'scene-8': Scene08,
  'scene-10': Scene10,
  'scene-11': Scene11,
  'scene-13': Scene13,
  'scene-14': Scene14,
  'scene-16': Scene16,
  'scene-9': DemoScene,
  'scene-12': DemoScene,
  'scene-15': DemoScene,
};

export const sceneComponent = (id: string): ComponentType<SceneProps> => REGISTRY[id] ?? Placeholder;
