(() => {
  const c = window.cinemaCast.cast.teen;
  const ink = "#233732";
  const contour = `stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"`;
  const mix = (a,b,q) => a+(b-a)*q;
  const pt = ([x,y]) => `${x.toFixed(2)} ${y.toFixed(2)}`;

  function keyPose(t) {
    // Head, neck, shoulder and hip stay on the same authored diagonal as the mattress.
    const keys = [
      [0,    [485,682, 481,739, 480,747, 498,839, 555,824, 545,948, 588,830, 583,951, 503,788, 509,838, 465,781, 449,830, -5]],
      [.26,  [480,699, 493,749, 495,761, 513,834, 568,815, 567,909, 590,835, 584,949, 534,793, 569,793, 464,785, 450,819, -14]],
      [.62,  [445,744, 491,773, 509,779, 570,815, 613,789, 656,847, 616,831, 650,885, 537,802, 571,807, 511,746, 489,730, -53]],
      [1,    [420,772, 464,786, 483,792, 557,816, 605,837, 653,857, 588,852, 635,878, 526,822, 541,815, 505,770, 541,785, -72]],
    ];
    const right = keys.findIndex(([p]) => p >= t);
    if (right < 1) return keys[right === -1 ? keys.length-1 : 0][1];
    const [a,from] = keys[right-1], [b,to] = keys[right];
    const progress = (t-a)/(b-a);
    const ease = progress*progress*(3-2*progress);
    return from.map((n,i) => mix(n,to[i],ease));
  }

  function treatment(group) {
    group.innerHTML = `<g ${contour}>
      <ellipse data-rest-shadow fill="#402e39" opacity=".23" stroke="none" rx="117" ry="16"/>
      <path data-leg-far fill="${c.leg}"/><path data-shoe-far fill="#425451"/>
      <path data-leg-near fill="${c.pants}"/><path data-shoe-near fill="#405951"/>
      <path data-arm-far fill="${c.shade}"/><path data-shirt fill="${c.cloth}"/>
      <path data-shirt-seam fill="none" stroke="${c.light}" stroke-width="2"/>
      <path data-arm-near fill="${c.skin}"/><path data-rest-sleeve fill="${c.cloth}"/>
      <path data-hand-far fill="${c.shade}" stroke-width="2.3"/><path data-hand-near fill="${c.skin}" stroke-width="2.3"/>
      <path data-rest-mark fill="${c.light}" stroke="none"/>
      <g data-rest-face>${window.cinemaCast.head("teen","quarter",c)}</g>
    </g>`;
    const selectors = Object.fromEntries([...group.firstElementChild.children].map(node=>[node.getAttributeNames().find(name=>name.startsWith("data-")),node]));
    const put = (key,attrs) => {
      for (const [name,value] of Object.entries(attrs)) selectors["data-"+key].setAttribute(name,value);
    };
    function limb(points,widths) {
      const side = (sign) => points.map((point,i) => {
        const a = points[Math.max(i-1,0)], b = points[Math.min(i+1,points.length-1)];
        const dx=b[0]-a[0],dy=b[1]-a[1],h=Math.hypot(dx,dy)||1;
        return [point[0]-dy/h*widths[i]*sign,point[1]+dx/h*widths[i]*sign];
      });
      const [a,b,d]=side(1), [e,f,g]=side(-1);
      return `M${pt(a)}Q${pt(b)} ${pt(d)}Q${pt(points[2])} ${pt(g)}Q${pt(f)} ${pt(e)}Q${pt(points[0])} ${pt(a)}Z`;
    }
    function shoe(ankle,knee) {
      const angle=Math.atan2(ankle[1]-knee[1],ankle[0]-knee[0])*180/Math.PI-90;
      return {d:"M-10-9Q4-5 11-8L24 2Q28 10 18 12H-12Q-18 8-10-9Z",transform:`translate(${pt(ankle)}) rotate(${angle})`};
    }
    return (progress) => {
      const q=keyPose(progress);
      const points=Array.from({length:12},(_,i)=>[q[i*2],q[i*2+1]]);
      const [head,neck,shoulder,hip,k1,a1,k2,a2,e1,w1,e2,w2]=points;
      const body=[neck,shoulder,hip];
      const bias=progress<.3?0:Math.min(1,(progress-.3)/.7);
      put("rest-shadow",{cx:531+bias*15,cy:831+bias*8,opacity:.08+bias*.16,transform:`rotate(15 ${531+bias*15} ${831+bias*8})`});
      put("leg-far",{d:limb([[hip[0]+6,hip[1]+7],k1,a1],[21,17,11])});
      put("leg-near",{d:limb([[hip[0]-5,hip[1]+7],k2,a2],[21,17,12])});
      put("shoe-far",shoe(a1,k1)); put("shoe-near",shoe(a2,k2));
      put("arm-far",{d:limb([[shoulder[0]-9,shoulder[1]-6],e2,w2],[11,10,8])});
      put("shirt",{d:limb(body,[23,38,31])});
      put("shirt-seam",{d:`M${pt([shoulder[0]-18,shoulder[1]+18])}Q${pt([hip[0]-21,hip[1]-13])} ${pt([hip[0]-12,hip[1]+13])}`});
      put("arm-near",{d:limb([[shoulder[0]+6,shoulder[1]+7],e1,w1],[13,11,8])});
      const fist = (elbow,wrist) => ({
        d:"M-7-3q7-4 13 0l5 6q2 4-2 8l-8 2q-7 0-9-5Z",
        transform:`translate(${pt(wrist)}) rotate(${Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0])*180/Math.PI-90})`,
      });
      put("hand-far",fist(e2,w2)); put("hand-near",fist(e1,w1));
      put("rest-mark",{d:"M0-5l5 5-5 5-5-5Z",transform:`translate(${pt([mix(shoulder[0],hip[0],.26)+10,mix(shoulder[1],hip[1],.26)+4])}) rotate(${q[24]})`});
      const upper=[shoulder[0]+3,shoulder[1]+4], half=upper.map((n,i)=>mix(n,e1[i],.33));
      put("rest-sleeve",{d:limb([upper,half,half.map((n,i)=>mix(n,e1[i],.26))],[17,14,13])});
      const face=selectors["data-rest-face"];
      face.setAttribute("transform",`translate(${pt(head)}) rotate(${q[24]}) scale(.93) translate(0 373)`);
      for (const eye of face.querySelectorAll("[data-eye]")) {
        const y=Number(eye.dataset.y);
        const visible=progress<.8?1:Math.max(.08,1-(progress-.8)*5);
        eye.setAttribute("transform",`translate(0 ${y}) scale(1 ${visible}) translate(0 ${-y})`);
      }
      const lips=face.querySelector("[data-lips]");
      lips.setAttribute("d","M-7 0q6 2 14-1");
      face.querySelector("[data-teeth]").setAttribute("opacity","0");
    };
  }

  window.cinemaBlocking={treatment};
})();
