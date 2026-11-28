/**
 * Stato condiviso (mutabile, fuori da React) tra lo scroll e la scena WebGL.
 * Le sezioni impostano il "target"; la scena interpola verso di esso ogni frame,
 * così le transizioni restano fluide a qualsiasi velocità di scroll.
 */
export type SceneTarget = {
  /** 0 = sfera (Conoscere) · 1 = vetrina (Organizzare) · 2 = borsa (Realizzare) · 3 = nodo (Espandere) */
  morph: number;
  /** spostamento orizzontale in unità scena (desktop) */
  x: number;
  y: number;
  scale: number;
  opacity: number;
  /** override per schermi stretti (unità scena reali) */
  mx?: number;
  my?: number;
  mopacity?: number;
};

export const sceneTarget: SceneTarget = { morph: 0, x: 2.55, y: 0.1, scale: 0.95, opacity: 1, mx: 1.25, my: 1.25, mopacity: 0.42 };
export const pointer = { x: 0, y: 0 };

export function setSceneTarget(t: Partial<SceneTarget>) {
  // gli override mobile valgono solo per la sezione che li dichiara
  if (t.x !== undefined || t.morph === undefined) {
    sceneTarget.mx = undefined;
    sceneTarget.my = undefined;
    sceneTarget.mopacity = undefined;
  }
  Object.assign(sceneTarget, t);
}
