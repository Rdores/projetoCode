(() => {
  const ink = "#182724";
  const cast = {
    lucia: { skin: "#d29a75", shade: "#a76453", hair: "#493e38", shine: "#a68a77", cloth: "#ae5c63", light: "#e58e82", dark: "#7f404c", pants: "#447566", leg: "#315b50", height: 1 },
    teen:  { skin: "#e9ad7e", shade: "#bd7755", hair: "#2e3731", shine: "#647368", cloth: "#427e82", light: "#94cac0", dark: "#2b585e", pants: "#425869", leg: "#344956", height: 1 },
    adult: { skin: "#dba27d", shade: "#a96e52", hair: "#2e3731", shine: "#647368", cloth: "#ead1a2", light: "#ffebc1", dark: "#b9996e", pants: "#3d5d59", leg: "#324e4c", height: 1.10 },
    son:   { skin: "#e9b587", shade: "#bc805e", hair: "#563c32", shine: "#99705b", cloth: "#de9350", light: "#ffc777", dark: "#a96642", pants: "#4f7178", leg: "#3d5960", height: .77 },
  };

  const path = (d, fill = "none", other = "") => `<path d="${d}" fill="${fill}" ${other}/>`;
  const detail = (d, color, weight = 1.8) => path(d, "none", `stroke="${color}" stroke-width="${weight}"`);
  const flat = (d, fill) => path(d, fill, 'stroke="none"');
  const geometry = {
    front:   { face: "M-42-372Q-40-411 2-416Q48-413 48-369Q47-333 19-319Q1-311-19-318Q-43-330-42-372Z",
      eyes: [[-18,-363,12],[23,-363,12]], nose: "M5-366q-1 10-6 17q3 5 11 2", mouth: [6,-333], ear: [-40,-353] },
    quarter: { face: "M-42-370Q-40-413 6-417Q40-421 47-382L48-365Q57-353 47-349Q45-328 28-319Q12-312-8-319Q-37-328-42-370Z",
      eyes: [[-9,-365,12],[35,-366,8]], nose: "M27-366q3 9 7 15q-4 5-11 3", mouth: [20,-333], ear: [-40,-353] },
    profile: { face: "M-40-370Q-38-413 2-416Q34-415 38-383L44-370 55-356Q57-351 45-350L48-343 43-335Q46-325 32-320Q0-314-23-337L-39-351Z",
      eyes: [[28,-365,10]], nose: "M46-352q-3 2-8 1", mouth: [40,-335], ear: [-25,-354] },
  };

  function hair(name, view, c) {
    const back = view === "back";
    const profile = view === "profile";
    if (name === "lucia") return flat("M-42-385Q-65-387-71-366Q-72-344-44-341L-32-356Z", c.shade)
      + path("M-45-387Q-63-385-64-368Q-65-348-45-347Q-32-348-32-367Z", c.hair)
      + path(back ? "M-47-368Q-58-406-28-422Q3-439 32-418Q54-404 47-375Q40-350 21-337Q-16-326-39-349Z"
        : "M-43-355Q-56-377-48-401Q-43-424-15-430Q21-440 42-412Q52-402 46-382Q32-398 23-409Q8-389-15-385Q-31-380-37-352Z", c.hair)
      + detail("M-42-391Q-25-421 5-420M-36-383Q-12-412 8-414M-57-372q-3 9 4 15", c.shine, 2);
    if (name === "son") return path(back
      ? "M-48-368Q-59-385-46-400Q-51-421-31-423Q-12-442 3-429Q21-441 38-421Q58-421 52-400Q63-388 47-372Q40-343 4-338Q-30-339-48-368Z"
      : "M-44-356Q-58-366-53-387Q-62-401-46-410Q-43-428-23-422Q-11-443 8-431Q32-438 41-420Q63-419 54-397Q62-383 45-373Q36-387 32-395Q20-384 9-399Q-5-386-24-394Q-34-379-36-357Z", c.hair)
      + detail("M-42-405q8-10 18-5m15-11q13-10 23 1m13 5q9 0 12 8", c.shine, 2);
    return path(back ? "M-47-368Q-61-400-35-417Q-30-436-1-429Q27-443 48-418Q56-404 49-375Q39-347 19-340Q-27-339-47-368Z"
      : profile ? "M-41-343Q-65-366-49-404Q-47-427-17-425Q6-442 38-429Q59-421 45-402L37-387 30-404Q3-389-15-397Q-29-375-29-352Z"
        : "M-42-352Q-57-365-51-388Q-55-412-33-423Q-22-439 3-427Q27-442 49-424Q64-413 52-396L47-377Q40-394 32-405Q10-393-10-403Q-24-389-32-386L-36-351Z", c.hair)
      + detail("M-41-395Q-33-418-15-417M4-420q22-12 35 0", c.shine, 2.2);
  }

  function head(name, view, c) {
    if (view === "back") return `<g data-eye-plane>${path(geometry.front.face, c.skin)}${hair(name, view, c)}</g>`;
    const g = geometry[view];
    const [mx,my] = g.mouth;
    const eyes = g.eyes.map(([x,y,r]) => `<g data-eye data-x="${x}" data-y="${y}">
      ${path(`M${x-r} ${y}q${r} -11 ${r*2} -1q${-r} 10 ${-r*2} 1Z`, "#f8eed8", 'stroke-width="1.6"')}
      <ellipse data-pupil cx="${x+r*.31}" cy="${y-1}" rx="${r*.32}" ry="4.4" fill="${ink}" stroke="none"/>
      <circle cx="${x+r*.33+1}" cy="${y-3}" r="1.1" fill="#fff8e9" stroke="none"/></g>`).join("");
    return `<g data-head>
      ${path(`M${g.ear[0]+7} -364Q${g.ear[0]-13} -369 ${g.ear[0]-11} -351Q${g.ear[0]-8} -336 ${g.ear[0]+6} -341Z`, c.shade)}
      ${path(g.face, c.skin)}
      ${flat("M-40-367Q-33-351-26-342Q-17-326 8-319Q-21-317-34-340Z", c.shade)}
      ${name === "adult" ? flat(view === "profile"
        ? "M-18-342Q-5-326 20-323Q35-323 44-336L39-325Q16-311-14-328Z"
        : "M-27-344Q-15-325 7-325Q29-326 45-343Q43-329 32-322Q5-307-21-327Z", "#9a7160") : ""}
      ${hair(name, view, c)}
      ${eyes}
      <g data-brows>${g.eyes.map(([x,y,r]) => `<path data-brow data-x="${x}" data-y="${y-14}" data-r="${r}" fill="none" stroke-width="${name === "lucia" ? 2.8 : 3.4}"/>`).join("")}</g>
      ${detail(g.nose, c.shade, 1.8)}
      ${name === "lucia" ? `<circle cx="${g.ear[0]-3}" cy="-342" r="4.6" fill="#e9b960" stroke-width="1.4"/>`
        + detail(view === "profile" ? "M20-350l-7 3m5 1-4 3" : "M-22-350l-6 4m6 0-3 3m52-4 3-3", c.shade, 1.2) : ""}
      ${name === "son" ? flat("M12-349h2v2h-2zm5 1h2v2h-2zm5 1h2v2h-2z", c.shade) : ""}
      <g data-mouth transform="translate(${mx} ${my})">
        <path data-lips fill="none" stroke-width="1.8"/>
        <path data-teeth d="M-6-1Q0 1 6-1L5 1Q0 3-5 1Z" fill="#f9e8cd" stroke="none"/>
      </g>
    </g>`;
  }

  function body(name, c, view, seated) {
    const skirt = name === "lucia";
    const profile = view === "profile";
    const legs = seated
      ? path("M-41-171Q-21-194 11-184Q40-172 62-146Q71-132 62-111L48-22 25-23 28-119Q2-133-33-127Z", c.leg)
        + path("M-44-172Q-17-185 13-165L59-124Q69-111 58-90L39-17 14-21 17-98Q-22-112-47-135Z", c.pants)
        + path("M12-24q13 6 28 0l15 10q9 10-4 11H12q-6-6 0-21Z", "#354641")
      : skirt
        ? path("M-29-98L-24-20-8-18-1-107M11-106L14-19 30-19 38-101", c.skin)
          + path("M-42-178Q-9-188 36-175L53-88Q7-72-46-88Z", c.pants)
          + detail("M-25-167l-3 69m46-60 13 60", c.leg, 2)
        : path(profile ? "M-36-185Q-11-194 26-179L17-92 28-17 4-16-10-89-20-145-23-82-31-19-54-19-51-94Z"
          : "M-45-184Q0-192 43-181L45-112 48-21 21-19 10-111 3-135-5-95-20-18-47-23-40-107Z", c.pants)
          + detail(profile ? "M12-169l-13 71 13 73" : "M-29-172l-1 66-13 75m71-129 6 133", c.leg, 2.3)
          + flat(profile ? "M-39-68l-3 47h-10l9-72Z" : "M14-104l13 84-6-1-11-87Z", c.leg);
    const shoes = seated ? "" : path(profile
      ? "M-53-23q12 5 23 0l20 13q6 9-5 10h-39q-7-6 1-23Zm55 0q12 5 25 0L49-9q4 8-8 9H2q-8-6 0-23Z"
      : skirt ? "M-26-23q11 2 20 0l11 12q6 8-5 8h-31q-6-8 5-20Zm39 1q10 4 18-1l14 13q4 7-6 7H11q-6-5 2-19Z"
        : "M-48-25q15 7 28 3l13 10q5 8-6 11h-46q-6-6 11-24Zm68 1q14 5 27-1L65-11q6 9-7 11H19q-7-5 1-24Z", "#374641")
      + detail(profile ? "M-51-5h32m22 0h40" : "M-54-7h34m43 0h34", "#a49a7c", 1.6);
    const outline = profile
      ? "M-29-309Q-5-319 23-307Q32-297 33-273Q26-248 35-216L38-178Q0-158-42-179L-42-243Q-39-281-29-309Z"
      : "M-23-312Q-49-308-55-281Q-47-251-44-218L-49-173Q-9-160 45-173L42-220Q49-255 55-279Q48-307 22-314Z";
    let marks;
    if (name === "lucia") marks = detail("M-19-301Q-6-281 13-296L21-304M-42-181Q-17-171 20-176", c.dark, 2.4)
      + flat("M-50-259Q-38-222-38-181L-48-178Z", c.dark)
      + detail("M-30-267q7-4 13 1m-5 14q8-5 16 0m25-10q6-5 13-2m-42 35q8-5 16 0m19 12q7-7 14-3m-54 14q6-4 13 0", c.light, 2.4);
    else if (name === "adult") marks = path("M-24-309l12 25 14-12 16 11 13-21-11-10-19 15-17-14Z", c.light, 'stroke-width="1.6"')
      + detail("M2-295L-1-178M21-253h19l-4 22H20Z", c.dark, 2)
      + flat("M-45-251Q-36-226-37-178L-47-176Z", c.dark)
      + `<circle cx="2" cy="-266" r="1.8" fill="${ink}" stroke="none"/><circle cx="0" cy="-231" r="1.8" fill="${ink}" stroke="none"/>`;
    else if (name === "son") marks = detail("M-21-302Q0-281 21-301M-13-287l4 30m25-31-2 26M-23-218q19-10 47 0l-3 22h-41Z", c.dark, 2.3)
      + flat("M-37-260l6 73-14 3 3-52Z", c.dark);
    else marks = detail("M-23-307Q-7-289 18-303M-43-184q40 7 75 0", c.light, 2.3)
      + flat("M-45-234q8 36 31 50l-31 1Z", c.dark)
      + flat("M19-268l7-7 6 8-7 7Z", c.light);
    if (view === "back") marks = detail("M-30-302Q-7-288 25-303M8-286Q2-249 7-209", c.dark, 2);
    return `<g data-legs>${legs}${shoes}</g><g data-body>
      ${path(outline, c.cloth)}${marks}
      ${path(view === "back" ? "M-21-331l1 25q23 14 42-2l-1-28Z" : "M-18-334l-2 24q14 13 24 10q12-2 19-11l-2-20Z", c.shade)}
    </g>`;
  }

  function armMarkup(layer, c, name) {
    const skin = layer === "far" ? c.shade : c.skin;
    const cloth = layer === "far" ? c.dark : c.cloth;
    const cuff = name === "lucia" ? 36 : name === "adult" ? 32 : 26;
    return `<g data-arm="${layer}" data-part="upperArm-${layer}" data-pivot="0 0">
      ${path("M-11 16Q-14 41-10 65Q-10 77 1 79Q13 77 12 65L12 17Z",skin)}
      <g data-forearm data-part="forearm-${layer}" data-pivot="0 68">
        ${path("M-10 3Q-12 17-9 34L-7 59Q0 65 8 58L11 34Q14 14 10 3Q1-5-10 3Z",skin)}
        ${detail("M-6 15Q-6 35-4 48",c.shade,1.8)}
        <g data-hand data-part="hand-${layer}" data-pivot="0 60">
          <path data-hand-shape fill="${skin}" stroke-width="2.3"/>
          <path fill="none" stroke="${c.shade}" stroke-width="1.25" d="M-3 5q5 1 8-2"/>
        </g>
      </g>
      ${path(`M-14 3Q-12-12 0-13Q13-13 15 5L13 ${cuff-3}Q1 ${cuff+5}-13 ${cuff}Z`,cloth)}
      ${detail(`M-11 ${cuff-5}Q1 ${cuff-1} 11 ${cuff-6}`,c.light,2)}
    </g>`;
  }

  window.cinemaCast = { cast, geometry, head, draw(name, view, seated = false) {
    const c = cast[name];
    return `<g data-part="root" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      ${armMarkup("far", c, name)}${body(name,c,view,seated)}${armMarkup("near",c,name)}${head(name,view,c)}
    </g>`;
  }};
})();
