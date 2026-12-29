'use strict';

const APPARATUS = ['Floor', 'Pommel Horse', 'Rings', 'Vault', 'Parallel Bars', 'High Bar'];
const FLOOR = {
  "I": [
    [
      0.1,
      [
        [
          1,
          "From handstand, lower to L-sit or straddled L-sit (2 s.)"
        ],
        [
          7,
          "From stand, Swiss press to handstand (2 s.)"
        ],
        [
          13,
          "Rock to handstand from prone position (2 s.)"
        ],
        [
          19,
          "Handstand (2 s.)"
        ],
        [
          25,
          "Planche, legs straddle (2 s.)"
        ],
        [
          31,
          "½ or 1/1 turn in handstand or to handstand"
        ],
        [
          37,
          "From L-sit, etc., turn over backward to stand"
        ],
        [
          49,
          "Forward walkover"
        ],
        [
          55,
          "Cross or side split (stop required)"
        ],
        [
          61,
          "Any standing scale (2 s.)"
        ],
        [
          67,
          "Jump backward to front support"
        ],
        [
          73,
          "Butterfly"
        ],
        [
          79,
          "1 circle or flair"
        ],
        [
          91,
          "Flair with ½ spindle"
        ],
        [
          103,
          "Russian wendeswing with 360° or 540°"
        ],
        [
          109,
          "Roll backward through handstand with ½ turn"
        ]
      ]
    ],
    [
      0.2,
      [
        [
          2,
          "V-sit (2 s.)"
        ],
        [
          8,
          "Piked body, straight arm, or straight body, bent arm press to handstand with legs together (2 s.)"
        ],
        [
          14,
          "Press from split, straddled L-sit or front support (2 s.)"
        ],
        [
          20,
          "Press, lower or swing to Japanese handstand (2 s.)"
        ],
        [
          32,
          "From straddled planche (2 s.), press to handstand (2 s.)"
        ],
        [
          44,
          "Endo roll to handstand (2 s.)"
        ],
        [
          62,
          "Any standing scale with 180° straddle, no hand hold (2 s.)"
        ],
        [
          68,
          "Jump backward with pike-stretch or 1/1 turn to front support"
        ],
        [
          74,
          "Butterfly with 1/1 twist forward or backward"
        ],
        [
          80,
          "Circles or flair to handstand"
        ],
        [
          86,
          "Lower from handstand to flair or circle"
        ],
        [
          92,
          "Flair with 1/1 spindle (in 2 circles)"
        ],
        [
          98,
          "Flair with ½ spindle to handstand"
        ],
        [
          104,
          "Russian wendeswing with 720° or 900°"
        ],
        [
          110,
          "Roll backward with hop and 1/1 turn through handstand"
        ]
      ]
    ],
    [
      0.3,
      [
        [
          3,
          "V-sit with legs horizontal (2 s.) — Manna"
        ],
        [
          9,
          "V-sit (2 s.) and press to handstand (2 s.); also final phase with straddle"
        ],
        [
          21,
          "From split press to Japanese handstand (2 s.)"
        ],
        [
          27,
          "Planche (2 s.) / Swallow (2 s.)"
        ],
        [
          45,
          "Endo roll piked to handstand, legs together (2 s.)"
        ],
        [
          75,
          "Butterfly with 2/1 twist"
        ],
        [
          81,
          "Flair or circle to handstand, continue to flair or circle"
        ],
        [
          93,
          "Flair with >270° spindle (in 2 circles) directly to handstand"
        ],
        [
          105,
          "Russian wendeswing with 1080° or more — Fedorchenko"
        ]
      ]
    ],
    [
      0.4,
      [
        [
          10,
          "Manna (2 s.) and press to handstand (2 s.); also final phase with straddle"
        ],
        [
          16,
          "From Manna (2 s.), turn over (dislocation) to handstand (2 s.)"
        ],
        [
          34,
          "From Planche (2 s.), press to handstand (2 s.); also from Swallow (2 s.), press to Japanese handstand (2 s.) — Alvariño"
        ],
        [
          82,
          "Flair hopping with 360° turn backward through handstand and back to flair (2 hops)"
        ],
        [
          100,
          "Flair with >270° spindle (in 2 circles) directly to handstand, then continue to circle or flair"
        ]
      ]
    ]
  ],
  "II": [
    [
      0.1,
      [
        [
          1,
          "Forward handspring or flyspring"
        ],
        [
          7,
          "Dive roll"
        ],
        [
          13,
          "Salto forward tucked or piked, also with ½ twist"
        ]
      ]
    ],
    [
      0.2,
      [
        [
          14,
          "Salto forward straight, also with ½ twist"
        ],
        [
          38,
          "Salto forward tucked or piked to front support"
        ]
      ]
    ],
    [
      0.3,
      []
    ],
    [
      0.4,
      [
        [
          4,
          "Handspring salto forward tucked (Morandi)"
        ],
        [
          16,
          "Double salto forward tucked, also with ½ twist"
        ],
        [
          46,
          "Jump forward with ½ twist to double salto backward tucked (Deferr)"
        ]
      ]
    ],
    [
      0.5,
      [
        [
          17,
          "Double salto forward piked, also with ½ twist"
        ]
      ]
    ],
    [
      0.6,
      [
        [
          36,
          "Double salto forward tucked with 1/1 turn"
        ],
        [
          42,
          "Double salto forward tucked with 3/2 turn (Zapata)"
        ]
      ]
    ],
    [
      0.7,
      [
        [
          48,
          "Double salto forward piked or straight with 3/2 turn (Zapata 2)"
        ]
      ]
    ],
    [
      0.8,
      []
    ],
    [
      0.9,
      []
    ],
    [
      1.0,
      []
    ]
  ],
  "III": [
    [
      0.1,
      [
        [
          1,
          "Salto backward tucked or piked"
        ],
        [
          7,
          "Salto backward tucked or piked with ½ twist, or Arabian tucked or piked"
        ],
        [
          13,
          "Back handspring"
        ],
        [
          31,
          "Jump backward with ½ twist to roll forward"
        ]
      ]
    ],
    [
      0.2,
      [
        [
          2,
          "Salto backward straight or Tempo salto backward"
        ],
        [
          8,
          "Salto backward straight with ½ twist"
        ]
      ]
    ],
    [
      0.3,
      [
        [
          3,
          "Double salto backward tucked"
        ]
      ]
    ],
    [
      0.4,
      [
        [
          4,
          "Salto backward with 1/1 twist and salto backward (Tsukahara); Arabian jump backward to double salto forward tucked, also with ½ twist"
        ],
        [
          16,
          "Double salto backward piked"
        ]
      ]
    ],
    [
      0.5,
      [
        [
          5,
          "Double salto backward tucked with 2/1 twist; double salto backward tucked with 3/2 twist; or salto backward straight with 3/2 twist to forward salto tucked (Korosteljev)"
        ],
        [
          11,
          "Arabian jump backward to double salto forward piked, also with ½ turn"
        ],
        [
          29,
          "Double salto backward straddled with 1/1 twist (Lou Yun)"
        ],
        [
          35,
          "Salto backward straight with 1/1 twist and salto backward piked"
        ],
        [
          41,
          "Double salto backward straight; double salto backward straight with ½ twist; or Arabian jump backward to double salto forward straight (Tamayo)"
        ]
      ]
    ],
    [
      0.6,
      [
        [
          12,
          "Double salto backward tucked with 5/2 twist"
        ],
        [
          36,
          "Salto backward straight with 2/1 twist and salto backward piked (Kolyvanov)"
        ],
        [
          48,
          "Double salto backward straight with 1/1 twist, or Arabian jump backward to double salto forward straight with ½ twist (Penev)"
        ]
      ]
    ],
    [
      0.7,
      [
        [
          6,
          "Double salto backward tucked with 3/1 twist (Ri Jong Song)"
        ],
        [
          42,
          "Double salto backward straight with 3/2 twist, or Arabian jump backward to double salto forward straight with 1/1 twist (Hypolito)"
        ],
        [
          54,
          "Double salto backward straight with 2/1 twist"
        ]
      ]
    ],
    [
      0.8,
      [
        [
          30,
          "Double salto backward straight with 5/2 twist"
        ],
        [
          60,
          "Double salto backward tucked with 7/2 twist (Minami)"
        ]
      ]
    ],
    [
      0.9,
      [
        [
          18,
          "Triple salto backward tucked (Liukin)"
        ],
        [
          66,
          "Double salto backward straight with 3/1 twist (Shirai 3)"
        ]
      ]
    ],
    [
      1.0,
      [
        [
          24,
          "Triple salto backward piked (Nagornyy)"
        ],
        [
          72,
          "Double salto backward straight with 7/2 twist (Jarman)"
        ]
      ]
    ]
  ],
  "IV": [
    [
      0.1,
      []
    ],
    [
      0.2,
      [
        [
          2,
          "Salto forward tucked with 1/1 turn, also with 3/2 turn"
        ],
        [
          8,
          "Salto backward straight with 1/1 turn"
        ],
        [
          14,
          "Salto backward tucked with 3/2 turn"
        ]
      ]
    ],
    [
      0.3,
      [
        [
          3,
          "Salto forward straight with 1/1 turn, also with 3/2 turn"
        ],
        [
          9,
          "Salto backward straight with 3/2 or 2/1 turn"
        ]
      ]
    ],
    [
      0.4,
      [
        [
          4,
          "Salto forward straight with 2/1 turn"
        ],
        [
          10,
          "Salto backward straight with 5/2 turn"
        ],
        [
          22,
          "Salto backward straight with 3/1 turn"
        ]
      ]
    ],
    [
      0.5,
      [
        [
          5,
          "Salto forward straight with 5/2 turn"
        ],
        [
          11,
          "Salto backward straight with 7/2 turn (González)"
        ]
      ]
    ],
    [
      0.6,
      [
        [
          6,
          "Salto forward straight with 3/1 turn (Shirai 2)"
        ],
        [
          24,
          "Salto backward straight with 4/1 turn (Shirai / Nguyen)"
        ]
      ]
    ],
    [
      0.7,
      [
        [
          12,
          "Salto forward straight with 7/2 turn (Goshima)"
        ]
      ]
    ],
    [
      0.8,
      []
    ],
    [
      0.9,
      []
    ],
    [
      1.0,
      []
    ]
  ]
};
const GROUPS = { I:'Non-acrobatic elements', II:'Acrobatic elements forward', III:'Acrobatic elements backward', IV:'Single salto forward and backward with 1 or more turns' };
let state={gymnasts:[],vaultSecondAllowed:false}, selectedId=null, currentFile='';
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function newId(){return crypto.randomUUID()}
function gymnast(){return state.gymnasts.find(g=>g.id===selectedId)}
function floorOptions(group){return FLOOR[group].flatMap(([value,items])=>items.map(([number,name])=>({group,number,name,value,letter:'ABCDEFGHIJ'[Math.round(value*10)-1]})))}
function normalizeGymnast(g, legacyCategory=''){
  const legacyFloor=Array.isArray(g.elements)?g.elements.map(x=>x?{group:x.group||x.eg,number:x.number??null}:null):null;
  const apparatus=Array.isArray(g.apparatus)?[...new Set(g.apparatus.filter(a=>APPARATUS.includes(a)))]:legacyFloor?['Floor']:[];
  const exercises=Object.fromEntries(APPARATUS.map(a=>{
    const saved=Array.isArray(g.exercises?.[a])?g.exercises[a]:a==='Floor'?legacyFloor:null;
    return [a,Array.from({length:a==='Vault'?2:8},(_,i)=>saved?.[i]||null)];
  }));
  return {id:g.id||newId(),name:g.name||'',gender:g.gender||'Male',birthDate:g.birthDate||'',category:g.category||legacyCategory,apparatus,exercises,vaultSettings:{secondAdded:!!g.vaultSettings?.secondAdded},activeApparatus:apparatus.includes(g.activeApparatus)?g.activeApparatus:apparatus[0]||null};
}
function vaultExercise(g){
  g.vaultSettings||={secondAdded:false};
  const allowed=!!state.vaultSecondAllowed, added=allowed&&g.vaultSettings.secondAdded;
  const cards=Array.from({length:added?2:1},(_,i)=>{
    const saved=g.exercises.Vault[i], group=saved?.group||'', current=VAULT_ROWS.find(o=>o.group===group&&o.number===saved?.number);
    return `<article class="floor-card"><div class="floor-card-head"><strong>Vault ${i+1}</strong><span>${current?`D ${current.value.toFixed(1)}`:'—'}</span></div><label class="element-label" for="vgroup${i}">Element Group</label><select id="vgroup${i}" data-vgroup="${i}"><option value="">Choose group</option>${Object.entries(VAULT_GROUPS).map(([key,title])=>`<option value="${key}" ${group===key?'selected':''}>${key} · ${title}</option>`).join('')}</select><label class="element-label" for="vault${i}">Vault</label><select id="vault${i}" data-vault="${i}" ${group?'':'disabled'}><option value="">Choose vault</option>${VAULT_ROWS.filter(o=>o.group===group).map(o=>`<option value="${o.number}" ${current?.number===o.number?'selected':''}>${o.number}. ${esc(o.name)} · ${o.value.toFixed(1)}</option>`).join('')}</select>${current?.sourceGroup==='V'?'<div class="status">Source table EG V · round off entry</div>':''}</article>`;
  }).join('');
  return `<section class="vault-settings"><h2>Vault</h2><label class="apparatus-option"><input id="secondAllowed" type="checkbox" ${allowed?'checked':''}> Allow two vaults in this competition</label>${allowed&&!added?'<button class="secondary" id="addSecondVault">+ Add second vault</button>':''}${added?'<button class="secondary" id="removeSecondVault">Remove second vault</button>':''}</section><div class="floor-grid">${cards}</div>`;
}
function renderAthletes(){ $('athleteCount').textContent=String(state.gymnasts.length).padStart(2,'0'); $('gymnastList').innerHTML=state.gymnasts.map(g=>`<div class="cardrow"><button class="cardpick ${g.id===selectedId?'active':''}" data-select="${esc(g.id)}" aria-current="${g.id===selectedId}">${esc(g.name||'Unnamed gymnast')}<small>${esc(g.category||'No category')} · ${g.apparatus.length} apparatus</small></button><button class="del-card" data-delete="${esc(g.id)}" title="Delete athlete" aria-label="Delete ${esc(g.name||'unnamed athlete')}">×</button></div>`).join('')||'<p class="empty">No athletes in this project.</p>';document.querySelectorAll('[data-select]').forEach(b=>b.onclick=()=>{selectedId=b.dataset.select;render()});document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{state.gymnasts=state.gymnasts.filter(g=>g.id!==b.dataset.delete);selectedId=state.gymnasts[0]?.id||null;changed();render()}) }
function floorExercise(g){
  const values=g.exercises.Floor||Array(8).fill(null);
  const selected=values.map(x=>x&&Number.isFinite(x.number)&&FLOOR[x.group]?floorOptions(x.group).find(o=>o.number===x.number):null);
  const difficulty=selected.reduce((sum,o)=>sum+(o?.value||0),0);
  const groupsUsed=new Set(selected.filter(Boolean).map(o=>o.group));
  let eg=0;
  for(const group of Object.keys(GROUPS)){
    const found=selected.filter(o=>o?.group===group);
    if(found.length)eg+=(group==='I'||found.some(o=>o.value>=0.4))?0.5:0.3;
  }
  const count=selected.filter(Boolean).length;
  const warnings=[];
  if(selected[7]?.group==='I')warnings.push('The final element cannot be from EG I.');
  if(!selected.some(o=>/double salto|triple salto/i.test(o?.name||'')))warnings.push('A multiple salto is required among the 8 elements. Seniors must use it as the dismount.');
  return `<div class="score-strip"><div class="score-box"><small>Element difficulty</small><strong>${difficulty.toFixed(1)}</strong></div><div class="score-box"><small>Element groups</small><strong>${groupsUsed.size}/4</strong></div><div class="score-box"><small>Base D score</small><strong>${(difficulty+eg).toFixed(1)}</strong></div><div class="score-box"><small>Selected</small><strong>${count}/8</strong></div></div>${groupsUsed.size<4?'<div class="group-error" role="alert">Missing some element groups</div>':''}<div class="notice">Base D includes element difficulty and group credit.</div>${warnings.length?`<div class="hybrid-alerts">${warnings.map(w=>`<div class="incomplete-tag">${esc(w)}</div>`).join('')}</div>`:''}<div class="floor-grid">${selected.map((current,i)=>{const saved=values[i],group=saved?.group||'';return `<article class="floor-card"><div class="floor-card-head"><strong>Element ${i+1}${i===7?' · Final element':''}</strong><span>${current?`${current.letter} · ${current.value.toFixed(1)}`:'—'}</span></div><label class="element-label" for="group${i}">Element Group</label><select data-group="${i}" id="group${i}"><option value="">Choose group</option>${Object.entries(GROUPS).map(([key,title])=>`<option value="${key}" ${group===key?'selected':''}>${key} · ${title}</option>`).join('')}</select><label class="element-label" for="element${i}">Element</label><select data-element="${i}" id="element${i}" ${group?'':'disabled'}><option value="">Choose element</option>${FLOOR[group]?floorOptions(group).map(o=>`<option value="${o.number}" ${current?.number===o.number?'selected':''}>${o.number}. ${esc(o.name)} · ${o.letter} (${o.value.toFixed(1)})</option>`).join(''):''}</select></article>`}).join('')}</div>`;
}
function pommelExercise(g){
  const values=g.exercises['Pommel Horse']||Array(8).fill(null);
  const selected=values.map(x=>x&&POMMEL_ROWS.find(o=>o.group===x.group&&o.number===x.number));
  const used=new Set(selected.filter(Boolean).map(o=>o.group));
  const difficulty=selected.reduce((sum,o)=>sum+(o?.value||0),0);
  let eg=0;for(const group of Object.keys(POMMEL_GROUPS)){const found=selected.filter(o=>o?.group===group);if(found.length)eg+=(group==='I'||found.some(o=>o.value>=0.4))?0.5:0.3}
  return `<div class="score-strip"><div class="score-box"><small>Element difficulty</small><strong>${difficulty.toFixed(1)}</strong></div><div class="score-box"><small>Element groups</small><strong>${used.size}/4</strong></div><div class="score-box"><small>Base D score</small><strong>${(difficulty+eg).toFixed(1)}</strong></div><div class="score-box"><small>Selected</small><strong>${selected.filter(Boolean).length}/8</strong></div></div>${used.size<4?'<div class="group-error" role="alert">Missing some element groups</div>':''}${selected[7]&&selected[7].group!=='IV'?'<div class="group-error">The final element must be a dismount (EG IV).</div>':''}<div class="floor-grid">${selected.map((current,i)=>{const group=values[i]?.group||'';return `<article class="floor-card"><div class="floor-card-head"><strong>Element ${i+1}${i===7?' · Dismount':''}</strong><span>${current?current.letter+' · '+current.value.toFixed(1):'—'}</span></div><label class="element-label" for="pgroup${i}">Element Group</label><select id="pgroup${i}" data-pgroup="${i}"><option value="">Choose group</option>${Object.entries(POMMEL_GROUPS).map(([key,title])=>`<option value="${key}" ${group===key?'selected':''}>${key} · ${title}</option>`).join('')}</select><label class="element-label" for="pelement${i}">Element</label><select id="pelement${i}" data-pelement="${i}" ${group?'':'disabled'}><option value="">Choose element</option>${POMMEL_ROWS.filter(o=>o.group===group).map(o=>`<option value="${o.number}" ${current?.number===o.number?'selected':''}>${o.number}. ${esc(o.name)} · ${o.letter} (${o.value.toFixed(1)})</option>`).join('')}</select></article>`}).join('')}</div>`;
}
const APPARATUS_CODES = ['FX', 'PH', 'SR', 'VT', 'PB', 'HB'];

function emptyWorkspace() {
  const catalogs = {
    Floor: Object.keys(GROUPS).reduce((count, group) => count + floorOptions(group).length, 0),
    'Pommel Horse': POMMEL_ROWS.length,
    Vault: VAULT_ROWS.length
  };
  const rows = APPARATUS.map((name, index) => `<tr>
    <td><span class="apparatus-code">${APPARATUS_CODES[index]}</span>${name}</td>
    <td>${name === 'Vault' ? '1–2' : '8'}</td>
    <td>${catalogs[name] ?? 'Pending'}</td>
  </tr>`).join('');
  return `<section class="empty-start">
    <div><h2>Create your first athlete</h2><p>Add a profile to select apparatus and build an exercise.</p></div>
    <button class="primary" id="startAthlete">Add athlete</button>
  </section>
  <section aria-labelledby="referenceHeading"><h2 id="referenceHeading">Apparatus reference</h2>
    <table class="reference-table" aria-labelledby="referenceHeading"><thead><tr>
      <th scope="col">Apparatus</th><th scope="col">Positions</th><th scope="col">Catalog entries</th>
    </tr></thead><tbody>${rows}</tbody></table>
  </section>`;
}

function renderEditor() {
  const focused = document.activeElement;
  const control = focused?.id || '';
  const key = focused instanceof HTMLElement && Object.keys(focused.dataset)[0];
  const value = key && focused.dataset[key];
  const restoreFocus = $('editor').contains(focused);
  paintEditor();
  if (restoreFocus) {
    const next = control ? $(control) : Array.from($('editor').querySelectorAll('button, input, select'))
      .find(element => key && element.dataset[key] === value);
    next?.focus({preventScroll:true});
  }
}

function paintEditor(){const g=gymnast();
  $('contextLabel').textContent = g ? 'Athlete profile' : 'Men’s artistic gymnastics';
  $('workspaceTitle').textContent = g ? g.name || 'Unnamed gymnast' : 'Athlete workspace';
  if(!g){$('editor').innerHTML=emptyWorkspace();$('startAthlete').onclick=addGymnast;return}
g.apparatus||=[];g.exercises||={};$('editor').innerHTML=`<div class="profile-grid"><div class="field"><label for="athleteName">Gymnast</label><input id="athleteName" value="${esc(g.name)}" placeholder="Full name"></div><div class="field"><label for="gender">Gender</label><select id="gender"><option ${g.gender==='Male'?'selected':''}>Male</option><option ${g.gender==='Female'?'selected':''}>Female</option><option ${g.gender==='Other'?'selected':''}>Other</option></select></div><div class="field"><label for="birthDate">Date of birth</label><input id="birthDate" type="date" value="${esc(g.birthDate)}"></div><div class="field"><label for="category">Category</label><input id="category" value="${esc(g.category)}" placeholder="Competition category"></div></div><section class="apparatus-picker"><h2>Assigned apparatus</h2><div class="apparatus-options">${APPARATUS.map(a=>`<label class="apparatus-option"><input type="checkbox" data-apparatus="${a}" ${g.apparatus.includes(a)?'checked':''}>${a}</label>`).join('')}</div></section><div class="exercise-heading"><h2>Exercise</h2><div class="apparatus-tabs" role="group" aria-label="Exercise apparatus">${g.apparatus.map(a=>`<button class="${a===g.activeApparatus?'primary':'secondary'}" data-tab="${a}" aria-pressed="${a===g.activeApparatus}">${a}</button>`).join('')||'<span class="status">Select one or more apparatus to add exercises.</span>'}</div></div><div id="exercisePanel"></div>`;
  const saveField=(id,key)=>$(id).onchange=e=>{g[key]=e.target.value;if(key==='name')$('workspaceTitle').textContent=g.name||'Unnamed gymnast';changed();renderAthletes()};saveField('athleteName','name');saveField('gender','gender');saveField('birthDate','birthDate');saveField('category','category');
  document.querySelectorAll('[data-apparatus]').forEach(box=>box.onchange=()=>{const a=box.dataset.apparatus;if(box.checked){if(!g.apparatus.includes(a))g.apparatus.push(a);g.exercises[a]||=Array(a==='Vault'?2:8).fill(null);g.activeApparatus=a}else{g.apparatus=g.apparatus.filter(x=>x!==a);if(g.activeApparatus===a)g.activeApparatus=g.apparatus[0]||null}changed();renderEditor();renderAthletes()});
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{g.activeApparatus=b.dataset.tab;renderEditor()});const active=g.activeApparatus&&g.apparatus.includes(g.activeApparatus)?g.activeApparatus:g.apparatus[0];g.activeApparatus=active;if(!active)return;
  if(active==='Vault'){
    const panel=$('exercisePanel'); panel.innerHTML=vaultExercise(g);
    $('secondAllowed').onchange=e=>{state.vaultSecondAllowed=e.target.checked;changed();renderEditor()};
    if($('addSecondVault'))$('addSecondVault').onclick=()=>{g.vaultSettings.secondAdded=true;changed();renderEditor()};
    if($('removeSecondVault'))$('removeSecondVault').onclick=()=>{g.vaultSettings.secondAdded=false;changed();renderEditor()};
    panel.querySelectorAll('[data-vgroup]').forEach(el=>el.onchange=()=>{g.exercises.Vault[Number(el.dataset.vgroup)]=el.value?{group:el.value,number:null}:null;changed();renderEditor()});
    panel.querySelectorAll('[data-vault]').forEach(el=>el.onchange=()=>{const i=Number(el.dataset.vault),group=g.exercises.Vault[i]?.group;g.exercises.Vault[i]={group,number:el.value?Number(el.value):null};changed();renderEditor()});
    return;
  }
  if(active==='Pommel Horse'){
    const panel=$('exercisePanel');panel.innerHTML=pommelExercise(g);
    const values=g.exercises[active];const used=new Set(values.filter(x=>x&&POMMEL_ROWS.some(o=>o.group===x.group&&o.number===x.number)).map(x=>x.group));
    panel.classList.toggle('missing-groups',used.size<4);
    panel.querySelectorAll('[data-pgroup]').forEach(el=>el.onchange=()=>{values[Number(el.dataset.pgroup)]=el.value?{group:el.value,number:null}:null;changed();renderEditor()});
    panel.querySelectorAll('[data-pelement]').forEach(el=>el.onchange=()=>{const i=Number(el.dataset.pelement);values[i]=el.value?{group:values[i].group,number:Number(el.value)}:{group:values[i].group,number:null};changed();renderEditor()});
    return;
  }
  $('exercisePanel').innerHTML=active==='Floor'?floorExercise(g):`<div class="notice"><strong>${active} · 8 elements</strong><br>The element catalog is pending.</div><div class="floor-grid">${Array.from({length:8},(_,i)=>`<article class="floor-card"><div class="floor-card-head"><strong>Element ${i+1}</strong><span>Database pending</span></div><select disabled aria-label="${esc(active)} element ${i+1}"><option>Waiting for ${esc(active)} database</option></select></article>`).join('')}</div>`;
  const panel=$('exercisePanel');
  const completeGroups=active==='Floor'?new Set(g.exercises.Floor.filter(x=>x&&Number.isFinite(x.number)&&FLOOR[x.group]&&floorOptions(x.group).some(o=>o.number===x.number)).map(x=>x.group)).size:0;
  panel.classList.toggle('missing-groups',completeGroups<(active==='Floor'?4:5));
  if(active!=='Floor')panel.insertAdjacentHTML('afterbegin','<div class="score-box"><small>Element groups</small><strong>0/5</strong></div><div class="group-error" role="alert">Missing some element groups</div>');
  if(active==='Floor'){document.querySelectorAll('[data-group]').forEach(el=>el.onchange=()=>{const i=Number(el.dataset.group);g.exercises.Floor[i]=el.value?{group:el.value,number:null}:null;changed();renderEditor()});document.querySelectorAll('[data-element]').forEach(el=>el.onchange=()=>{const i=Number(el.dataset.element),group=g.exercises.Floor[i]?.group;g.exercises.Floor[i]=el.value?floorOptions(group).find(o=>o.number===Number(el.value)):g.exercises.Floor[i];changed();renderEditor()})}
}
function render(){renderAthletes();renderEditor();$('projectStatus').textContent=currentFile?currentFile.split(/[\\/]/).pop():'Unsaved local project'}
function changed(){if(window.projectFiles)window.projectFiles.markDirty();else localStorage.setItem('gymnastics-project',JSON.stringify(state))}
function acceptProject(project){state={gymnasts:(project.data.gymnasts||[]).map(g=>normalizeGymnast(g,project.data.category||'')),vaultSecondAllowed:!!project.data.vaultSecondAllowed};selectedId=state.gymnasts.some(g=>g.id===project.data.selectedId)?project.data.selectedId:state.gymnasts[0]?.id||null;currentFile=project.filePath;render()}
function browserOpen(){return new Promise((resolve,reject)=>{const input=document.createElement('input');input.type='file';input.accept='.gymproj,.json';input.onchange=async()=>{try{const file=input.files[0];if(!file)return resolve(null);const raw=JSON.parse(await file.text());const data=raw.format==='artistic-gymnastics-project'?raw.data:raw;if(!Array.isArray(data?.gymnasts))throw new Error('Invalid gymnastics project.');resolve({filePath:file.name,data})}catch(error){reject(error)}};input.oncancel=()=>resolve(null);input.click()})}
function browserSave(data){const name=(currentFile.split(/[\\/]/).pop()||'Gymnastics Project.gymproj').replace(/\.gymproj$/i,'')+'.gymproj';const blob=new Blob([JSON.stringify({format:'artistic-gymnastics-project',version:1,savedAt:new Date().toISOString(),data},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return {filePath:name}}
async function fileAction(action){try{if(action==='open'){const p=window.projectFiles?await window.projectFiles.open():await browserOpen();if(p)acceptProject(p)}if(action==='save'||action==='save-as'){const data={gymnasts:state.gymnasts,selectedId,vaultSecondAllowed:state.vaultSecondAllowed};const p=window.projectFiles?(action==='save'?await window.projectFiles.save(data):await window.projectFiles.saveAs(data)):browserSave(data);if(p)currentFile=p.filePath;render()}}catch(error){alert(error.message)}}
function addGymnast(){const g=normalizeGymnast({id:newId(),gender:'Male',apparatus:[],exercises:{}});state.gymnasts.push(g);selectedId=g.id;changed();render();$('athleteName')?.focus()}
$('addGymnast').onclick=addGymnast;$('openProject').onclick=()=>fileAction('open');$('saveProject').onclick=()=>fileAction('save');$('saveAs').onclick=()=>fileAction('save-as');if(!window.projectFiles){try{const saved=JSON.parse(localStorage.getItem('gymnastics-project')||'null');if(saved?.gymnasts)state={gymnasts:saved.gymnasts.map(g=>normalizeGymnast(g,saved.category||'')),vaultSecondAllowed:!!saved.vaultSecondAllowed};selectedId=state.gymnasts[0]?.id||null}catch{}}window.projectFiles?.onMenuAction(fileAction);render();
