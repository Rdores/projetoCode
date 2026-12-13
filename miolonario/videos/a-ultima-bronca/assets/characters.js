const wardrobe = {
  lucia: { skin: "#d3976d", shade: "#b97758", cloth: "#a06471", dark: "#784958", pants: "#625354", width: 1.04 },
  teen: { skin: "#e8ae7c", shade: "#bd7f5b", cloth: "#638b80", dark: "#42665e", pants: "#4a626a", width: .92 },
  adult: { skin: "#dca076", shade: "#bc7f5f", cloth: "#738c86", dark: "#4b6866", pants: "#405356", width: 1.12 },
  son: { skin: "#e9b381", shade: "#c88d65", cloth: "#dbad5b", dark: "#a77743", pants: "#657477", width: .86 },
};

window.drawActor = (name) => {
  const { skin, shade, cloth, dark, pants, width } = wardrobe[name];
  const lucia = name === "lucia", adult = name === "adult", son = name === "son";
  const face = lucia
    ? "M-71-249 C-69-302 68-306 74-246 C76-208 57-175 16-168 C-27-164-65-190-71-249Z"
    : adult
      ? "M-67-259 C-62-301 64-303 72-253 L68-209 Q64-183 29-171 Q3-161-25-174 Q-63-190-67-221Z"
      : "M-66-254 C-63-294 60-299 67-251 Q77-205 39-179 Q12-162-17-170 Q-63-179-66-219Z";
  const hair = lucia
    ? "M-68-218 Q-92-247-77-277 Q-62-320-9-315 Q49-328 73-291 Q94-270 72-227 L58-267 Q29-262 9-291 Q-21-253-58-248Z"
    : son
      ? "M-67-226 Q-88-240-73-263 Q-88-286-62-295 Q-58-316-32-309 Q-17-329 4-313 Q29-326 43-305 Q71-310 70-286 Q92-270 67-237 L55-261 Q36-259 30-278 Q13-263-3-278 Q-25-260-48-268Z"
      : "M-65-225 Q-82-254-69-274 Q-79-287-62-297 Q-38-314-10-300 Q23-328 63-306 Q88-291 75-273 Q76-259 67-236 L55-266 Q27-261 10-284 Q-16-259-53-263Z";
  return `<g data-part="root" stroke="#182724" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <g data-part="hips" fill="${pants}">
      <path d="M-43-100Q0-110 43-100L48-23Q45-16 21-17L10-69 0-70-13-17Q-44-12-48-24Z"/>
      <path fill="#334345" d="M-46-28Q-34-16-14-25L-12-13Q-9-4-21-4H-63Q-69-15-46-28ZM22-25Q34-15 46-26L59-15Q69-3 52-4H19Q14-8 22-25Z"/>
      <path d="M-63-9h45m40 0h31" fill="none" stroke="#a3a597" stroke-width="2"/>
    </g>
    <g data-part="torso" transform="scale(${width} 1)">
      <path fill="${dark}" d="M-43-160Q-64-165-69-145L-76-107Q-69-95-54-101L-42-139Z"/>
      <path fill="${cloth}" d="M-22-171Q-54-167-58-150Q-47-116-42-86Q-5-73 45-86Q43-111 59-149Q54-166 25-172Z"/>
      <path fill="${dark}" stroke="none" d="M-42-128Q-31-105-12-90Q-29-87-40-92Z"/>
      <path fill="${shade}" d="M-19-181L-20-162Q4-148 23-165L21-185Z"/>
      ${lucia ? `<path fill="none" stroke="#e4aba7" stroke-width="2" d="M-37-156Q-14-132 25-153M-42-145Q-19-120 18-137M-35-129Q-16-110 10-121"/>`
        : `<path fill="none" stroke="${dark}" stroke-width="2" d="M-23-160Q0-141 28-160M23-132h15l-3 16-13-2Z"/>`}
    </g>
    <g data-part="head">
      ${lucia ? `<path fill="#4f4643" d="M-69-273Q-103-272-98-237Q-100-221-71-224Z"/>` : ""}
      <path fill="${shade}" d="M-58-240Q-86-255-85-230Q-83-208-61-207M61-241Q84-248 82-226Q79-210 62-209"/>
      <path fill="${skin}" d="${face}"/>
      <path fill="${shade}" stroke="none" d="M-66-235Q-61-189-19-176Q-47-190-52-231Z"/>
      <path fill="${lucia ? "#514541" : son ? "#563e34" : "#304039"}" d="${hair}"/>
      <path stroke="${lucia ? "#a1887f" : "#747267"}" stroke-width="2.3" fill="none" d="${lucia ? "M-66-273Q-51-304-23-301 M-52-274Q-34-288-32-296" : son ? "M-51-290Q-42-301-28-295M12-304Q25-308 33-294" : "M-53-291Q-38-299-22-289M18-302Q39-312 54-300"}"/>
      <g data-part="eyes" stroke-width="2.5">
        <path fill="#fff3df" d="M-48-232Q-37-244-23-238Q-13-234-10-225Q-31-217-48-232ZM18-228Q24-241 40-240Q52-239 56-230Q46-218 18-228Z"/>
        <g data-part="pupils" fill="#29342f" stroke="none">
          <ellipse cx="-25" cy="-230" rx="5.5" ry="7"/><ellipse cx="43" cy="-232" rx="5" ry="7"/>
          <circle fill="#fff4e2" cx="-23" cy="-233" r="1.5"/><circle fill="#fff4e2" cx="45" cy="-235" r="1.5"/>
        </g>
      </g>
      <path data-part="eyebrows" fill="none" stroke-width="${lucia ? 3 : 4}" d="M-46-248Q-33-255-14-247M18-249Q37-259 52-248"/>
      <path fill="none" stroke="${shade}" stroke-width="2.5" d="M8-232Q6-221 0-214Q4-206 15-212"/>
      ${lucia ? `<path fill="none" stroke="${shade}" stroke-width="1.6" d="M-54-226l5 3m-7 1 6 4m105-8 5-3m-4 8 5-3M-29-205q-5 3-5 8"/>` : ""}
      ${adult ? `<path fill="#785648" fill-opacity=".37" stroke="none" d="M-59-218Q-55-193-30-182Q5-157 42-180Q59-194 63-215Q58-196 37-196Q10-215-17-194Q-42-191-59-218Z"/>` : ""}
      ${son ? `<path fill="${shade}" stroke="none" d="M-35-216h3v2h-3zm8 2h3v2h-3zm63-2h3v2h-3zm8-2h3v2h-3z"/>` : ""}
      ${lucia ? `<circle cx="-69" cy="-213" r="5" fill="#e4bb76" stroke-width="2"/>` : ""}
      <g data-part="mouth" stroke-width="2.5">
        <path data-mouth="rest" fill="none" d="M-13-196Q1-191 22-197"/>
        <path data-mouth="open" fill="#743e3d" d="M-12-196Q4-202 22-197Q10-178-5-187Z"/>
        <path data-mouth="wide" fill="#743e3d" d="M-17-195Q2-200 25-196Q12-184-5-188Z"/>
        <path data-mouth="round" fill="#743e3d" d="M-4-198Q10-203 14-192Q12-181 1-186Q-6-190-4-198Z"/>
      </g>
    </g>
    <g data-part="upper-arm">
      <path data-part="sleeve" fill="${cloth}"/>
      <path data-part="forearm" fill="${skin}"/>
      <g data-part="hand">
        <path fill="${skin}" stroke-width="3.4" d="M-8-12Q-1-14 7-8L11-10Q16-9 12-3L8 2Q7 10-2 12Q-11 11-12 5L-14-4Q-14-10-8-12Z"/>
        <path fill="none" stroke="${shade}" stroke-width="1.3" d="M-7 0l3 5m1-7 5 6"/>
      </g>
    </g>
  </g>`;
};

window.actorColors = wardrobe;
