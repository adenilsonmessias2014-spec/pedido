/* ===== Edite aqui: número, Pix e cardápio (cardápio fica em dados.js) ===== */
const WA="5524992196009";
const PIX="24999569576";
const BAIRROS=[["Nova Primavera",0],["Parque do Contorno",0],["Caieiras",5],["Cailândia",5],["Brasilândia",5],["Santo Agostinho",6],["Volta Grande",6],["Volta Grande II",6],["Volta Grande III",6],["Volta Grande IV",6],["Ilha Parque",6],["Parque das Ilhas",6],["Dom Bosco",7,1],["São Luiz",7,1],["Três Poços",7,1],["Vila Americana",7,1],["Água Limpa",7,1],["Jardim Mariana",7,1]];
const TAXA_CARTAO=1;
const TAXA_SO_BEB=4,BAIRROS_SO_BEB=["Nova Primavera","Parque do Contorno"];
const TAXA_CARTAO_CIG=1;
const DIAS=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
const FOTOS={"Frango com quiabo":"frango-quiabo.jpg","Feijoada completa":"feijoada.jpg","Frango assado":"frango-assado.jpg","Costelinha de porco":"costelinha.jpg","Estrogonofe de frango":"estrogonofe.jpg","Bife acebolado":"bife-acebolado.jpg","Bife de pernil":"bife-pernil.jpg","Carne de boi cozida":"carne-cozida.jpg","Copa-Lombo assado":"lombo-assado.jpg","Filé de frango empanado":"file-empanado.jpg","Carré":"carre.jpg"};
const D=DATA.pratos;
const cmpN=(a,b)=>String(a[0]).localeCompare(String(b[0]),"pt",{sensitivity:"base"});
DATA.outros.sort(cmpN);
/* ============================================== */
const $=s=>document.querySelector(s);
const brl=n=>"R$ "+Number(n).toFixed(2).replace(".",",");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const p2=n=>String(n).padStart(2,"0");
const now=new Date(),day=now.getDay(),hojeISO=now.getFullYear()+"-"+p2(now.getMonth()+1)+"-"+p2(now.getDate());
const dishes=(DATA.hoje&&DATA.hoje.date===hojeISO&&DATA.hoje.pratos)?DATA.hoje.pratos:D[day];
const hhmm=()=>{const d=new Date();return p2(d.getHours())+":"+p2(d.getMinutes())};
const late=()=>hhmm()>="12:00";
const q=dishes.map(()=>({Mini:0,Normal:0}));
const val=n=>document.querySelector('input[name="'+n+'"]:checked').value;

$("#titulo").src="dia"+day+".jpg";$("#titulo").alt="Pratos do dia – "+DIAS[day];
$("#bairro").innerHTML=[...BAIRROS].sort((a,b)=>a[0].localeCompare(b[0],"pt")).map(b=>`<option value="${b[0]}">${b[0].toUpperCase()}</option>`).join("");$("#bairro").value="Nova Primavera";$("#bairro").addEventListener("change",()=>calc());
const setBanner=()=>{const b=$("#banner");b.innerHTML="Peça até as 12h e a <b>entrega é grátis</b> em NOVA PRIMAVERA, SANTO AGOSTINHO, CAIEIRAS, CAILÂNDIA, BRASILÂNDIA e PARQUE DO CONTORNO. Aproveite para economizar! 💰";b.classList.toggle("hide",late())};
setBanner();

const parts=x=>x[1].split(/,\s*|\s+e\s+/).map(s=>s.trim()).filter(Boolean).filter(p=>!((x[5]||[]).includes(p.toLowerCase())));
const descTxt=x=>{if(!(x[5]&&x[5].length))return x[1];const a=parts(x);return a.length>1?a.slice(0,-1).join(", ")+" e "+a[a.length-1]:a.join("")};
const choices=x=>parts(x).filter(p=>/\sou\s/i.test(p));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ru=dishes.map(()=>({Mini:[],Normal:[]}));
const unitRm=(i,s,u)=>{const r=ru[i][s][u]||{c:[],o:""};const a=[...r.c];if(r.o.trim())a.push(r.o.trim());return a.join(", ")};
const unitCh=(i,s,u)=>{const r=ru[i][s][u]||{e:{}};return choices(dishes[i]).map((_,k)=>(r.e&&r.e[k])||"").filter(Boolean).join(", ")};
const chFalta=()=>{for(let i=0;i<dishes.length;i++)for(const s of["Mini","Normal"])for(let u=0;u<q[i][s];u++){const r=ru[i][s][u]||{e:{}};if(choices(dishes[i]).some((_,k)=>!(r.e&&r.e[k])))return true}return false};
const rmInfo=(d,s)=>{let h="";for(let u=0;u<q[d][s];u++){const c=unitCh(d,s,u),k=unitRm(d,s,u),z=[c,k?"sem "+k:""].filter(Boolean).join("; ");if(z)h+=`<br><small class="mut">Marmitex ${u+1}: ${esc(z)}</small>`}return h};
function renderUnits(i,s){
  const n=q[i][s],x=dishes[i],ch=choices(x);ru[i][s].length=n;
  for(let u=0;u<n;u++)if(!ru[i][s][u])ru[i][s][u]={c:[],o:"",e:{}};
  $("#u"+i+s).innerHTML=Array.from({length:n},(_,u)=>{const r=ru[i][s][u];
    const sel=ch.map((p,k)=>{const op=p.split(/\s+ou\s+/i).map(cap);return `<label>${esc(cap(p))}?</label><div class="opt" role="radiogroup" aria-label="${esc(cap(p))}">${[...op,"Sem "+op.map(o=>o.toLowerCase()).join(" nem ")].map((o,z)=>`<label style="min-width:46%"><input type="radio" name="e${i}${s}${u}${k}" value="${esc(o)}" data-ui="${i}" data-us="${s}" data-uu="${u}" data-ek="${k}"${r.e[k]===o?" checked":""}> ${z===op.length?"Nenhum dos dois":esc(o)}</label>`).join("")}</div>`}).join("");
    const det=`<details class="rm"><summary>${ch.length?"Retirar algum item?":"Marmitex "+(u+1)+" ("+s+"): retirar algum item?"}</summary><div class="rmi">`+parts(x).filter(p=>!/\sou\s/i.test(p)).map(p=>{const v=p.toLowerCase();return `<label class="ck"><input type="checkbox" data-ui="${i}" data-us="${s}" data-uu="${u}" value="${esc(v)}"${r.c.includes(v)?" checked":""}> Sem ${esc(v)}</label>`}).join("")+`<input type="text" data-ui="${i}" data-us="${s}" data-uu="${u}" data-o="1" value="${esc(r.o)}" placeholder="Outro item a retirar (opcional)" aria-label="Outro item a retirar do marmitex ${u+1}"></div></details>`;
    return ch.length?`<div class="gh"><strong>Marmitex ${u+1} (${s})</strong></div>${sel}${det}`:det}).join("")}
$("#pratos").addEventListener("input",e=>{const t=e.target;if(t.dataset.ui===undefined)return;
  const r=ru[+t.dataset.ui][t.dataset.us][+t.dataset.uu];if(!r)return;
  if(t.dataset.ek!==undefined){r.e=r.e||{};r.e[t.dataset.ek]=t.value}
  else if(t.dataset.o)r.o=t.value;else r.c=t.checked?[...r.c,t.value]:r.c.filter(v=>v!==t.value)});
const OUTROS=DATA.outros;
const BEB=[...DATA.beb,...OUTROS.map(o=>[o[0],o[1],1])];
const qb=BEB.map(()=>0);
const bebs=()=>BEB.map((b,i)=>({n:b[0],p:b[1],q:qb[i]})).filter(b=>b.q>0);
const row=(i,t,sub,p)=>`<div class="sz${sub?" sb":""}"><span>${esc(t)}${p?`<br><span class="mut">${brl(p)}</span>`:""}</span><span class="st"><button type="button" data-b="${i}" data-d="-1" aria-label="Diminuir ${esc(BEB[i][0])}">−</button><span id="b${i}">${qb[i]}</span><button type="button" class="plus" data-b="${i}" data-d="1" aria-label="Aumentar ${esc(BEB[i][0])}">+</button></span></div>`;
const norm=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
function renderOutros(){
  const sel=[],res=[],t=norm($("#busca").value.trim()).split(/\s+/).filter(Boolean);
  BEB.forEach((b,i)=>{if(!b[2])return;if(qb[i]>0)sel.push(i);else if(t.length&&t.every(w=>norm(b[0]).includes(w)))res.push(i)});
  $("#outrosSel").innerHTML=sel.length?`<div class="gh"><strong>Itens escolhidos</strong></div>`+sel.map(i=>row(i,BEB[i][0],0,BEB[i][1])).join(""):"";
  $("#outrosRes").innerHTML=t.length?(res.length?`<div class="gh mut">${res.length>8?"Mostrando 8 de "+res.length+". Digite mais para filtrar.":res.length+" encontrado"+(res.length>1?"s":"")}</div>`+res.slice(0,8).map(i=>row(i,BEB[i][0],0,BEB[i][1])).join(""):`<div class="mut" style="margin-top:8px">Nenhum outro item com esse nome.</div>`):""}
function renderBeb(){
  let h="",g="";
  BEB.forEach((b,i)=>{const [a,f]=b[0].split(" – ");
    if(b[2])return;
    if(f){if(a!==g){h+=`<div class="gh"><strong>${esc(a)}</strong> <span class="mut">${brl(b[1])} cada</span></div>`;g=a}h+=row(i,f,1,0)}
    else{g="";h+=row(i,a,0,b[1])}});
  $("#bebidas").innerHTML=h;$("#outrosBox").classList.toggle("hide",!OUTROS.length);renderOutros()}
function renderDishes(){
  $("#pratos").innerHTML=dishes.map((x,i)=>`<div class="dish"><div style="display:flex;gap:10px;align-items:flex-start"><div style="flex:1;min-width:0"><strong>${esc(x[0])}</strong><div class="d">${esc(descTxt(x))}</div></div>${FOTOS[x[0]]?`<img src="${FOTOS[x[0]]}" alt="${esc(x[0])}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;flex:none">`:""}</div>`+(x[4]?`<div class="mut" style="margin:4px 0"><b>Esgotado hoje</b></div>`:["Mini","Normal"].map((s,k)=>`<div class="sz"><span>${s} · ${brl(x[2+k])}</span><span class="st">
    <button type="button" data-i="${i}" data-s="${s}" data-d="-1" aria-label="Diminuir ${s} de ${esc(x[0])}">−</button>
    <span id="q${i}${s}">${q[i][s]}</span>
    <button type="button" class="plus" data-i="${i}" data-s="${s}" data-d="1" aria-label="Aumentar ${s} de ${esc(x[0])}">+</button></span></div>`).join("")+["Mini","Normal"].map(s=>`<div id="u${i}${s}"></div>`).join(""))+`</div>`).join("")}
function items(){
  const L=[];dishes.forEach((x,i)=>["Mini","Normal"].forEach((s,k)=>{if(q[i][s])L.push({n:x[0],d:i,s,q:q[i][s],p:x[2+k]})}));return L}
const sub=()=>items().reduce((a,i)=>a+i.p*i.q,0)+bebs().reduce((a,b)=>a+b.p*b.q,0);
const soBeb=()=>!items().length&&bebs().length>0;
const okSB=()=>BAIRROS_SO_BEB.includes($("#bairro").value);
const entFee=()=>{if(val("tipo")!=="entrega")return 0;if(soBeb())return TAXA_SO_BEB;const b=BAIRROS.find(x=>x[0]===$("#bairro").value);return b&&(late()||b[2])?b[1]:0};
const cardFee=()=>val("pay").startsWith("Cartão")?TAXA_CARTAO:0;
const isCig=n=>{const u=String(n).toUpperCase();return /^CIGARRO/.test(u)&&!/VAREJO/.test(u)};
const cigQtd=()=>bebs().filter(b=>isCig(b.n)).reduce((a,b)=>a+b.q,0);
const cigFee=()=>val("pay").startsWith("Cartão")?cigQtd()*TAXA_CARTAO_CIG:0;
const total=()=>sub()+entFee()+cardFee()+cigFee();
function calc(){
  setBanner();
  const L=items(),ent=val("tipo")==="entrega";
  $("#boxEnt").classList.toggle("hide",!ent);
  $("#boxPix").classList.toggle("hide",val("pay")!=="Pix");
  $("#boxTroco").classList.toggle("hide",val("pay")!=="Dinheiro");
  $("#boxCartao").classList.toggle("hide",!val("pay").startsWith("Cartão"));
  $("#resumo").innerHTML=(L.length||bebs().length)?L.map(i=>`<div class="line"><span>${i.q}x ${esc(i.n)} (${i.s})${rmInfo(i.d,i.s)}</span><span>${brl(i.p*i.q)}</span></div>`).join("")+bebs().map(b=>`<div class="line"><span>${b.q}x ${esc(b.n)}</span><span>${brl(b.p*b.q)}</span></div>`).join(""):"Nenhum item escolhido ainda.";
  $("#total").textContent=brl(total());pixUpd();
  const ef=entFee(),cf=cardFee(),bn=esc($("#bairro").value.toUpperCase()),pg=parseFloat($("#troco").value)||0;
  let n=ent&&soBeb()?(okSB()?`Taxa de entrega (só bebidas e outros itens): ${brl(ef)}`:`Só entregamos bebidas e outros itens em Nova Primavera e Parque do Contorno. Para ${bn}, inclua um marmitex ou escolha Retirar aqui.`):ent?(ef?`Taxa de entrega (${bn}): ${brl(ef)}`:(late()?`Sem taxa de entrega em ${bn}.`:"Entrega grátis (pedido até as 12h).")):"Retirada no local, sem taxa.";
  if(cf)n+=`<br>Acréscimo do cartão: ${brl(cf)}`;
  if(cigFee())n+=`<br>Acréscimo do cartão nos cigarros (${cigQtd()} x ${brl(TAXA_CARTAO_CIG)}): ${brl(cigFee())}`;
  $("#entNote").innerHTML=n;
  const bo=BAIRROS.find(x=>x[0]===$("#bairro").value),aw=ef&&late()&&!(bo&&bo[2])&&!soBeb(),ag=ent&&!soBeb()&&!late()&&bo&&bo[1]>0&&!bo[2];
  const av=$("#avisoTaxa");av.classList.toggle("hide",!(aw||ag));
  av.innerHTML=aw?`<b>O seu pedido tem taxa de ${brl(ef)}</b>, pois está sendo feito após 12hs.<br>Nos próximos pedidos, se fizer até 12hs a entrega é grátis! Aproveite para economizar! 💰`:ag?`<b>Entrega grátis!</b> Seu pedido foi feito até as 12hs.<br>Nos próximos pedidos, continue pedindo até as 12hs para a entrega ser grátis! Aproveite para economizar! 💰`:"";
  $("#trocoInfo").textContent=val("pay")==="Dinheiro"&&pg?(pg>=total()?`Troco: ${brl(pg-total())}`:`O valor informado é menor que o total (${brl(total())}).`):""}

function msg(){
  const ent=val("tipo")==="entrega",pay=val("pay"),L=items();
  let t="🍽️ *Novo pedido – Bar e Restaurante do Padeiro*\n";
  t+="Cliente: "+$("#nome").value.trim().toUpperCase()+"\n\n";
  t+=dishes.map((x,i)=>["Mini","Normal"].map(s=>{const g={};for(let u=0;u<q[i][s];u++){const k=unitCh(i,s,u)+"\u0001"+unitRm(i,s,u);g[k]=(g[k]||0)+1}
    return Object.entries(g).map(([k,c])=>{const[ch,rm]=k.split("\u0001");return `${c}x ${x[0]} (${s}) – ${brl(c*(s==="Mini"?x[2]:x[3]))}`+(ch?`\n   ↳ ${ch}`:"")+(rm?`\n   ↳ Sem: ${rm}`:"")}).join("\n")}).filter(Boolean).join("\n")).filter(Boolean).join("\n");
  if(bebs().length)t+="\n\n*Bebidas e outros itens*\n"+bebs().map(b=>`${b.q}x ${b.n} – ${brl(b.p*b.q)}`).join("\n");
  t+=ent?`\n\nEntrega: ${$("#end").value.trim().toUpperCase()} – ${$("#bairro").value.toUpperCase()}\n`+(entFee()?"Taxa de entrega: "+brl(entFee())+((late()&&!soBeb()&&!(BAIRROS.find(x=>x[0]===$("#bairro").value)||[])[2])?" (pedido após as 12h)":""):(late()?"Sem taxa de entrega":"Entrega grátis ✅ (pedido às "+hhmm()+")")):"\n\nRetirada no local";
  t+="\n*Pagamento: "+pay+"*";
  if(pay==="Dinheiro"&&$("#troco").value){const pg=parseFloat($("#troco").value)||0;t+=` – paga com ${brl(pg)}, troco de ${brl(Math.max(0,pg-total()))}`}
  if(cardFee())t+=` (acréscimo do cartão: ${brl(cardFee())})`;
  if(cigFee())t+=`\n   Acréscimo do cartão nos cigarros (${cigQtd()}x): ${brl(cigFee())}`;
  if($("#obs").value.trim())t+="\nObs.: "+$("#obs").value.trim();
  t+=`\n\nSubtotal dos itens: ${brl(sub())}\n*Total: ${brl(total())}*`;
  return t}

function send(){
  const err=$("#err");err.textContent="";
  if(!items().length&&!bebs().length){err.textContent="Escolha pelo menos um prato ou bebida.";return}
  if(chFalta()){err.textContent="Escolha as opções de cada marmitex (por exemplo, tutu ou feijão).";return}
  if(!$("#nome").value.trim()){err.textContent="Informe seu nome.";$("#nome").focus();return}
  if(val("tipo")==="entrega"&&!$("#end").value.trim()){err.textContent="Informe o endereço para a entrega.";$("#end").focus();return}
  if(val("tipo")==="entrega"&&soBeb()&&!okSB()){err.textContent="Só entregamos bebidas e outros itens em Nova Primavera e Parque do Contorno. Inclua um marmitex ou escolha Retirar aqui.";return}
  if(val("pay")==="Dinheiro"&&$("#troco").value&&parseFloat($("#troco").value)<total()){err.textContent="O valor para o troco é menor que o total do pedido.";$("#troco").focus();return}
  try{const r0=rua0($("#end").value);if(val("tipo")==="entrega"&&r0.length>=4&&![...DATA.ruas.map(r=>r[0]),...ruasL].some(r=>norm(r)===norm(r0))){ruasL.push(r0);localStorage.setItem("padeiro_ruas",JSON.stringify(ruasL.slice(-200)))}}catch(e){}
  try{localStorage.setItem("padeiro_cliente",JSON.stringify({nome:$("#nome").value.trim(),end:$("#end").value.trim(),bairro:$("#bairro").value,tipo:val("tipo")}))}catch(e){}
  const url="https://wa.me/"+WA+"?text="+encodeURIComponent(msg());
  $("#fbLink").href=url;$("#fallback").classList.remove("hide");
  location.href=url}

async function copyPix(){
  const b=$("#copyPix");
  try{await navigator.clipboard.writeText(PIX);b.textContent="Chave copiada ✓"}
  catch(e){const a=document.createElement("textarea");a.value=PIX;document.body.appendChild(a);a.select();try{document.execCommand("copy");b.textContent="Chave copiada ✓"}catch(x){b.textContent="Chave: "+PIX}a.remove()}
  setTimeout(()=>{b.textContent="Copiar chave Pix"},2500)}

document.addEventListener("click",e=>{
  const b=e.target.closest("button[data-i]");if(!b)return;
  const i=+b.dataset.i,s=b.dataset.s;
  q[i][s]=Math.max(0,Math.min(30,q[i][s]+(+b.dataset.d)));
  $("#q"+i+s).textContent=q[i][s];renderUnits(i,s);calc()});
document.querySelectorAll('input[name="tipo"],input[name="pay"]').forEach(r=>r.addEventListener("change",calc));
document.addEventListener("click",e=>{const b=e.target.closest("button[data-b]");if(!b)return;const i=+b.dataset.b;qb[i]=Math.max(0,Math.min(30,qb[i]+(+b.dataset.d)));$("#b"+i).textContent=qb[i];if(BEB[i][2])renderOutros();calc()});
$("#send").onclick=send;$("#copyPix").onclick=copyPix;
function crc16(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,"0")}
const tl=(id,v)=>id+String(v.length).padStart(2,"0")+v;
function pixCode(v){const k="+55"+PIX;const p=tl("00","01")+tl("01","11")+tl("26",tl("00","br.gov.bcb.pix")+tl("01",k))+tl("52","0000")+tl("53","986")+(v>0?tl("54",v.toFixed(2)):"")+tl("58","BR")+tl("59","BAR REST DO PADEIRO")+tl("60","VOLTA REDONDA")+tl("62",tl("05","***"))+"6304";return p+crc16(p)}
function pixUpd(){const t=total();$("#pixV").textContent=t>0?"Valor do Pix: "+brl(t)+". No app do banco, escolha Pix > Pix Copia e Cola e cole: o valor já vem preenchido.":"Escolha os pratos para gerar o Pix com o valor do pedido."}
async function copyPixV(){const b=$("#copyPixV"),t=total();if(!(t>0)){pixUpd();return}const c=pixCode(t);
  try{await navigator.clipboard.writeText(c)}catch(e){const a=document.createElement("textarea");a.value=c;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(x){}a.remove()}
  b.textContent="Copiado ✓ Cole no app do banco";setTimeout(()=>{b.textContent="Copiar Pix com o valor do pedido"},3000)}
$("#copyPixV").onclick=copyPixV;

try{const c=JSON.parse(localStorage.getItem("padeiro_cliente")||"null");if(c){$("#nome").value=c.nome||"";$("#end").value=c.end||"";if(c.bairro)$("#bairro").value=c.bairro;if(c.tipo){const r=document.querySelector('input[name="tipo"][value="'+c.tipo+'"]');if(r)r.checked=true}}}catch(e){}
$("#nome").addEventListener("input",e=>{const t=e.target,a=t.selectionStart,b=t.selectionEnd,u=t.value.toUpperCase();if(u!==t.value){t.value=u;try{t.setSelectionRange(a,b)}catch(x){}}});$("#nome").value=$("#nome").value.toUpperCase();
DATA.ruas=DATA.ruas||[];DATA.ruas.sort(cmpN);
let ruasL=[];try{ruasL=JSON.parse(localStorage.getItem("padeiro_ruas")||"[]")}catch(e){}
const rua0=v=>v.split(/[,0-9]/)[0].trim();
let sugL=[];
function sugRua(){const box=$("#sugRua"),raw=$("#end").value,v=rua0(raw);sugL=[];
  if(raw.search(/[,0-9]/)>=0||norm(v).length<2){box.innerHTML="";return}
  const t=norm(v).replace(/^(rua|r\.?|av\.?|avenida|travessa|tv\.?|estrada|praca)\s+/,"").split(/\s+/).filter(Boolean);
  const seen=new Set();[...DATA.ruas.map(r=>r[0]),...ruasL].forEach(r=>{const k=norm(r);if(!seen.has(k)){seen.add(k);if(k!==norm(v)&&t.every(w=>k.includes(w)))sugL.push(r)}});
  sugL=sugL.slice(0,6);
  box.innerHTML=sugL.map((r,i)=>`<button type="button" class="btn alt" data-rua="${i}" style="margin:4px 0;text-align:left">${esc(r.toUpperCase())}</button>`).join("")}
$("#end").addEventListener("input",e=>{const t=e.target,a=t.selectionStart,b=t.selectionEnd,u=t.value.toUpperCase();if(u!==t.value){t.value=u;try{t.setSelectionRange(a,b)}catch(x){}}sugRua()});$("#end").value=$("#end").value.toUpperCase();
$("#sugRua").addEventListener("click",e=>{const b=e.target.closest("button[data-rua]");if(!b)return;$("#end").value=sugL[+b.dataset.rua].toUpperCase()+", ";$("#sugRua").innerHTML="";$("#end").focus()});
renderDishes();renderBeb();$("#busca").addEventListener("input",renderOutros);$("#pratos").addEventListener("input",calc);$("#troco").addEventListener("input",calc);calc();
