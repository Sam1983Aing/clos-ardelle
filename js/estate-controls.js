(()=>{const a=".primary, .book, .sample-cta",r=document.createElement("template");r.innerHTML=`
    <svg class="ec-hill" viewBox="0 0 52 34" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.2">
      <circle class="ec-sun" cx="36" cy="10" r="4" fill="currentColor" stroke="none"/>
      <path d="M2 20Q9 16 17 18M29 18Q42 13 50 18M1 23Q27 13 51 22M3 26Q28 16 49 24"/>
      <path d="M17 18v-7l5-4 5 4v6M15 12l7-6 7 6M26 9h6l3 4h-8m6 0v3M21 17v-3q1-2 2 0v3"/>
      <path fill="currentColor" stroke="none" d="M10 19Q6 18 10 3Q14 17 10 19M14 18Q11 17 14 9Q16 16 14 18M44 16Q41 14 44 6Q47 15 44 16"/>
      <path d="M5 29l10-6m-3 8 9-9m-2 10 6-11m1 11 2-11m5 11-2-11m9 10-6-10m13 8-9-7"/>
    </svg>
    <svg class="ec-card" viewBox="0 0 200 54" preserveAspectRatio="none" aria-hidden="true" focusable="false" fill="none" stroke="currentColor">
      <path fill="#fcf4e4" d="M1 1H199V53H1Z"/>
      <path class="ec-foil" d="M14 5H186Q186 13 195 13V41Q186 41 186 49H14Q14 41 5 41V13Q14 13 14 5Z"/>
      <g fill="currentColor" stroke="none">
        <path d="M21 21Q22 26 26 27Q22 28 21 33Q20 28 16 27Q20 26 21 21Z"/>
        <path d="M179 21Q180 26 184 27Q180 28 179 33Q178 28 174 27Q178 26 179 21Z"/>
      </g>
    </svg>
    <svg class="ec-disc" viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="none">
      <path stroke="currentColor" stroke-width="1.5" d="M11 20h18m-7-7 7 7-7 7"/>
    </svg>
    <svg class="ec-seal" viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <path fill="#521222" d="M5 17Q5 10 14 8Q18 3 25 3Q34 0 43 5Q52 7 54 15Q61 24 57 33Q58 42 53 46Q50 55 39 55Q31 61 22 57Q11 56 8 49Q1 44 3 34Q0 25 5 17Z"/>
      <path fill="#892a3c" d="M5 18Q7 9 15 9Q19 4 25 4Q33 1 42 6Q51 7 53 16Q59 24 56 33Q56 42 51 45Q48 53 39 53Q31 58 22 55Q12 54 9 48Q3 43 4 34Q0 25 5 18Z"/>
      <circle cx="30" cy="30" r="23" fill="#63172a" stroke="#aa4b45"/>
      <circle cx="30" cy="30" r="20.5" fill="#771f32" stroke="#d4a16a" stroke-width=".9"/>
      <path d="M7 19Q10 11 16 11M20 7Q32 1 44 8M4 26L5 22" stroke="#cf7661" stroke-linecap="round" fill="none"/>
      <path fill="currentColor" d="M38 24C37 15 20 13 20 30C20 43 32 44 39 36C36 45 16 46 16 30C16 17 28 13 36 18L38 16ZM24 41H27L35 20H36L44 41H47V42H36V41H40L38 35H31L29 41H32V42H24ZM31.5 33.5H37.5L34.5 25Z" fill-rule="evenodd"/>
    </svg>
    <svg class="ec-trace" viewBox="0 0 200 54" preserveAspectRatio="none" aria-hidden="true" focusable="false" fill="none" stroke="currentColor">
      <path d="M15 14Q24 1 45 1H169Q186 1 198 27Q186 53 169 53H45Q24 53 15 40"/>
      <path class="ec-bow" d="M160 6Q181 4 192 27Q181 50 160 48"/>
      <path d="M180 23L183 27L180 31L177 27Z" fill="currentColor" stroke="none"/>
    </svg>
    <svg class="ec-vine" viewBox="0 0 34 36" aria-hidden="true" focusable="false" fill="currentColor">
      <path fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" d="M3 33Q13 28 16 17T26 4M13 24Q14 14 7 12M16 17Q21 11 24 15Q29 21 31 15Q31 12 28 13Q27 14 28 15M17 16Q20 16 20 22"/>
      <path class="ec-leaf" d="M17 16Q17 8 14 6L19 7L19 2L23 4L33 1L30 9L32 11L24 11Q18 11 17 16ZM12 19Q8 19 5 16L1 11L4 10L1 5L9 8L11 6Q15 14 12 19Z"/>
      <path fill="none" stroke="currentColor" stroke-width="1.25" d="M18 26a2.4 2.4 0 1 0 0-4.8a2.4 2.4 0 1 0 0 4.8M23 26a2.4 2.4 0 1 0 0-4.8a2.4 2.4 0 1 0 0 4.8M20.5 30.5a2.4 2.4 0 1 0 0-4.8a2.4 2.4 0 1 0 0 4.8"/>
    </svg>`;function t(l=document){if(!document.documentElement.hasAttribute("data-edition"))return;const s=[...l.querySelectorAll(a)];l.matches?.(a)&&s.unshift(l);for(const e of s){if(!e.closest("[data-cta-style]")||e.querySelector(":scope > .ec-label"))continue;const o=document.createElement("span");o.className="ec-label";for(const n of[...e.childNodes])n.matches?.('[aria-hidden="true"]')||o.append(n);e.replaceChildren(o,r.content.cloneNode(!0)),e.classList.add("estate-control")}}window.EstateControls={mount:t},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>t(),{once:!0}):t()})();
