# Scene2D experimental
Default artistic direction for flat cartoon shots: frontal facades, solid colors, restrained shadows, consistent outlines. Logical depth does not imply perspective or automatic scaling.
Import scene2d from scene2d.mjs and surface from spatial.mjs.
Declare support('street',{line:surface({x:0,y:800},{x:720,y:800}),depth:2}).
Add objects with id, svg, x, y, depth, optional foot:[localX,localY], scale, layer, solid:{halfWidth,halfDepth}. Add actors with on:'street' to derive y and depth from support.
Larger depth draws in front within the same layer. Opaque SVG shapes naturally occlude lower items. Use explicit layers for backgrounds and foregrounds; split props when partial occlusion is needed.
Use blockers(id,targetX,{halfWidth,halfDepth}) before scheduling a horizontal GSAP move; use move for static state updates. Obstacles use ground footprints, not canopy or visual bounding boxes. Different logical lanes can pass freely. Do not use a different depth override to validate motion on an unchanged support.
This is a static SVG composition helper and horizontal swept collision check, not a physics engine or live GSAP integration. No dynamic depth sorting, diagonal paths, door portals, seating constraints, automatic shadows or semantic image recognition yet. Explicitly annotate semantic roles and anchors. Validate actual frames before approval.
Run node --test miolonario/engine/*.test.mjs. Existing episode remains unchanged. Review retrospective reports before broader integration.
