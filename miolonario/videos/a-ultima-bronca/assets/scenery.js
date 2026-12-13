window.roomArt = (present) => {
  const wall = present ? "#d8d0be" : "#ecd8b3";
  const floor = present ? "#a78e73" : "#bc9169";
  const blanket = present ? "#77928b" : "#b77768";
  return `<g>
    <path fill="${wall}" d="M-1500-1300h3600v2400h-3600z"/>
    <path fill="${floor}" d="M-1500 920h3600v1800h-3600z"/>
    <path fill="#9c816b" d="M-1500 910h3600v15h-3600z"/>
    <path fill="none" stroke="#856e5b" stroke-width="2" opacity=".55" d="M-700 988h2200M-700 1060h2200M-700 1142h2200M-700 1238h2200"/>
    <path fill="#eebd84" opacity="${present ? .19 : .38}" d="M55 601l247-48 540 534-471 72z"/>
    <g stroke="#76624f" stroke-width="5" stroke-linejoin="round">
      <path fill="#b68f70" d="M38 343h288v277H38z"/>
      <path fill="${present ? "#aebdc2" : "#bacec6"}" d="M52 358h260v245H52z"/>
      <path fill="#e4ded0" stroke="none" d="M54 500q32-29 66 0 27-15 58 16h-124z"/>
      <path fill="#80988a" stroke="none" d="M54 554q34-53 76 9 32-40 69-5 54-48 111-17v61H54z"/>
      <path fill="#233957" class="night-pane" stroke="none" opacity="0" d="M54 360h256v242H54z"/>
      <path fill="none" d="M183 359v243M53 478h259"/>
      <path fill="${present ? "#e5e0d0" : "#e8c39c"}" d="M19 339q20 10 55 0-22 137 0 275-29 14-59 3 21-156 4-278zm281 0q34 8 51-1-16 135 11 275-25 15-55-1 11-165-7-273z"/>
      <path fill="#ad896a" d="M26 612h318v15H26z"/>
    </g>
    <g stroke="#80644f" stroke-width="4" stroke-linejoin="round">
      <path fill="#a77b5f" d="M486 671h188v192H486z"/>
      <path fill="#bf9674" d="M474 664h209v23H474zM495 697h169v60H495zM495 768h169v58H495z"/>
      <path fill="none" d="M560 726h38m-38 69h38m-96 68v22m151-22v22"/>
      ${present ? `<path fill="#797d69" d="M622 623h30l-5 40h-19z"/><path fill="none" stroke="#627a60" d="M636 623q-3-30 19-39m-18 30q-6-27-22-34"/><path fill="#e5ded0" d="M511 643h75v17h-75z"/><path fill="#8c7463" d="M540 570h100v-119H540z"/><path fill="#d5b28c" d="M549 559h82v-98h-82z"/><path fill="#86988b" stroke="none" d="M552 551l25-44 18 22 32-31v53z"/>`
        : `<path fill="#707a76" d="M515 620h68v43h-68z"/><circle fill="#b5a895" cx="549" cy="641" r="12"/><path fill="#c6a477" d="M534 441l92 19-19 89-92-19z"/><path fill="none" stroke="#a46a58" d="M541 508l20-29 13 22 23-12m-45 31h30"/>`}
    </g>
    <ellipse fill="#745b53" opacity=".23" cx="334" cy="1040" rx="288" ry="45"/>
    <g stroke="#715747" stroke-width="5" stroke-linejoin="round">
      <path fill="#936b50" d="M44 778Q37 742 65 734L262 722Q282 723 286 750L289 972 47 990Z"/>
      <path fill="#ad8060" d="M48 944l495-28 30 53-2 52-520 25z"/>
      <path fill="#e5cbb0" d="M48 870Q53 842 91 841L431 829Q494 827 528 863L571 936Q581 959 545 973L94 994Q49 990 44 967Z"/>
      <path fill="#f5e4cb" d="M66 875q-2-26 35-33l112-10q38 6 27 32l-45 33q-76 10-129-22z"/>
      <path fill="${blanket}" d="M188 910q35-63 122-70l126-6q60-2 95 35l43 69q5 21-10 40l-47 17-335 13q-27-13-21-36z"/>
      <path fill="none" stroke="#f0d4b5" opacity=".57" stroke-width="3" d="M195 927q155-1 339-30M186 951q182-8 359-33M184 974q179-8 375-35"/>
      <path fill="#916e57" d="M54 1010l-2 46 22-2 2-46m465-23 2 52 25-3 1-55z"/>
    </g>
  </g>`;
};

window.towelArt = `<path fill="#52696a" opacity=".35" d="M-96 18Q-81-14-35-12Q45-24 95 15Q82 39-9 42Q-84 42-96 18Z"/>
  <g stroke="#46605f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path fill="#91bab5" d="M-86 9Q-65-14-48-15Q-21-9-10-20Q15-28 44-9L78-4 100 25Q72 39 48 32Q21 39 0 32L-53 34Q-68 21-86 9Z"/>
    <path fill="#6e9693" d="M-48-15Q-18-5 0 12L48 32Q18 39 0 32L-26 16-58 11Z"/>
    <path fill="none" stroke="#c9dfd5" d="M-71 7Q-56 1-51-5M54 7l23 4 11 13M49 13l23 4 8 10"/>
  </g>`;
