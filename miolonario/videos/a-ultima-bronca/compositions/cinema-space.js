(() => {
  const ns = "http://www.w3.org/2000/svg";
  const g = (target, markup) => {
    const layer = document.createElementNS(ns, "g");
    layer.innerHTML = markup;
    target.append(layer);
    return layer;
  };
  const point = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

  function lattice(mesh, trail) {
    const grid = [];
    const add = (samples, shade) => {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("opacity", shade);
      mesh.append(path);
      grid.push({ path, samples });
    };
    for (let row = 0; row < 25; row++) {
      const y = 798 + row * 9 + row * row * 1.3;
      add(Array.from({ length: 48 }, (_, j) => [-430 + j * 35, y]), row % 4 === 0 ? ".49" : ".24");
    }
    for (let col = -17; col <= 17; col++) {
      add(Array.from({ length: 36 }, (_, j) => [350+col*(18+j*.96), 798+j*23]), col % 4 === 0 ? ".48" : ".22");
    }
    trail.innerHTML = `<ellipse data-memory-halo cx="151" cy="1020" rx="143" ry="113" fill="url(#gold-paper)" stroke="none"/>
      <path data-wave fill="none" stroke-width="2.6"/><path data-echo fill="none" stroke-width="1.5"/>`;
    const [halo, wave, echo] = trail.children;
    return (t, roomFade, strength, trace, memory, x1, x2) => {
      mesh.setAttribute("opacity", roomFade);
      trail.setAttribute("opacity", strength);
      if (roomFade > .001) {
        for (const { path, samples } of grid) {
          path.setAttribute("d", samples.map(([x,y], i) => {
            const hill = (px, a) => a * Math.exp(-(((x-px)/61)**2+((y-1033)/73)**2));
            return `${i ? "L" : "M"}${point(x, y+hill(x1,39)+hill(x2,27))}`;
          }).join(""));
        }
      }
      if (strength > .001) {
        const cx = 137 + (x1 - 137) * trace;
        const ring = (x,y,w,h) => `M${point(x-w,y)}Q${point(x-w*.52,y-h)} ${point(x+w,y-3)}Q${point(x+w*.62,y+h)} ${point(x-w,y)}`;
        halo.setAttribute("cx", cx);
        halo.setAttribute("opacity", .5 + memory*.5);
        const q = .5 + .5 * Math.sin(t * 2);
        wave.setAttribute("d", ring(cx,1043,39+q*12,11+q*5));
        echo.setAttribute("d", ring(137,1045,62+q*20+memory*29,18+memory*9));
        echo.setAttribute("opacity", .30 + memory*.40);
      }
    };
  }
  window.cinemaSpace = { g, lattice };
})();
