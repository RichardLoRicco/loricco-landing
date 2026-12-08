/*
  How the phone fan answers the pointer. This is the one function that decides
  how the 3D reads: a product photo that breathes, or a toy that wobbles.
*/

/** Where the pointer is over the featured panel. Both axes run -1 to 1; the
    centre is 0,0, right is +x and up is +y. Already smoothed by the scene. */
export type Pointer = { x: number; y: number };

/** The fan's pose in radians. rotY turns it left and right (positive shows
    its left edge), rotX nods it (positive tips the top toward the viewer). */
export type Tilt = { rotX: number; rotY: number };

/**
  Map the pointer to a pose. Called on every frame while the fan is moving.

  The default is conservative: the fan turns to face the pointer, linearly, by
  at most 7° side to side and 2.5° up and down. Nodding gets less range because
  it foreshortens the screenshots. To change the feel, weigh:
  - How far it turns at the edges. 0.05 rad (3°) is barely there, 0.25 (14°) is a toy.
  - Toward the pointer or away from it (the sign of each axis).
  - Linear, or eased so it is calm near the centre and only moves at the edges.
*/
const MAX_TURN = 0.12;
const MAX_NOD = 0.045;

export function tiltFor(pointer: Pointer): Tilt {
  return { rotX: -pointer.y * MAX_NOD, rotY: pointer.x * MAX_TURN };
}
