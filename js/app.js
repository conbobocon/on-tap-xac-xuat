'use strict';
const D = window.LECTURES || [];
const leg=s=>s&&s.length?'<details open><summary>Chú thích ký hiệu</summary><ul>'+s.map(x=>'<li><b>'+x[0]+'</b>: '+x[1]+'</li>').join('')+'</ul></details>':'';
const $=s=>document.querySelector(s),v=$('#v');
const load=(k)=>{try{return JSON.parse(localStorage.getItem('mat1052-'+k))||{}}catch(e){return{}}},save=(k,o)=>{try{localStorage.setItem('mat1052-'+k,JSON.stringify(o))}catch(e){}};
let done=load('done'),mem=load('mem'),mode='doc',i=0,flip=0,ans={},review=0;
$('#sel').innerHTML='<option value="0">Tất cả tuần</option>'+D.map(d=>`<option value="${d.week}">Tuần ${d.week}</option>`).join('');
const list=()=>{const q=$('#q').value.toLowerCase().trim(),s=+$('#sel').value;return D.filter(d=>(!s||d.week==s)&&(!q||[...d.title,d.tldr,d.concepts.map(c=>c.term+' '+c.def),d.formulas,d.trap,d.example,d.sections.map(s=>[s.title,...s.items])].flat(3).join(' ').toLowerCase().includes(q)))};
function side(){$('aside').innerHTML=`<b>Đã ôn ${Object.values(done).filter(Boolean).length}/${D.length}</b><progress max="${D.length}" value="${Object.values(done).filter(Boolean).length}" style="width:100%"></progress>`+D.map(d=>`<a href="#w${d.week}" data-w="${d.week}">${done[d.week]?'✅':'⬜'} ${d.week}. ${d.title}</a>`).join('')}
function render(){side();document.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m==mode));const L=list();
if(!L.length){v.textContent='Không có kết quả. Thử từ khóa khác hoặc chọn “Tất cả tuần”.';return}
if(mode=='doc')v.innerHTML=L.map(d=>`<section id="w${d.week}"><h2>Tuần ${d.week}. ${d.title}</h2><button data-done="${d.week}">${done[d.week]?'✅ Đã ôn':'Đánh dấu đã ôn'}</button><p>${d.status}</p><h3>Tóm tắt nhanh</h3><ul>${d.tldr.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Khái niệm</h3><div class="g">${d.concepts.map(c=>`<div class="c"><b>${c.term}</b><br>${c.def}</div>`).join('')}</div>${d.formulas.length?'<h3>Công thức</h3>'+d.formulas.map(x=>`<div class="c f"><span>${x}</span><button data-copy="${x}">Chép</button></div>`).join(''):''}${leg(d.symbols)}<div class="w"><b>Bẫy thi:</b> ${d.trap}</div><details><summary>Xem ví dụ</summary><p>${d.example}</p></details>${d.sections.map(s=>`<details><summary>${s.title}</summary><ul>${s.items.map(y=>`<li>${y}</li>`).join('')}</ul></details>`).join('')}</section>`).join('');
else if(mode=='ct')v.innerHTML=L.map(d=>`<section><h2>Tuần ${d.week}. ${d.title}</h2>${d.formulas.length?d.formulas.map(x=>`<div class="c f"><span>${x}</span><button data-copy="${x}">Chép</button></div>`).join(''):'<p>Tuần này không có công thức, chỉ có khái niệm.</p>'}${leg(d.symbols)}</section>`).join('');
else if(mode=='card'){let C=L.flatMap(d=>[...d.concepts.map(c=>[d.week,c.term,c.def]),...d.quiz.slice(0,1).map(q=>[d.week,q.q,q.answer+'. '+q.explain])]);if(review)C=C.filter(c=>mem[c[0]+c[1]]===0);
const tools=`<div class="row"><button data-rv>${review?'Học tất cả thẻ':'Chỉ thẻ cần ôn lại'}</button></div>`;if(!C.length){v.innerHTML=tools+'Chưa có thẻ nào cần ôn lại.';return}
i=(i+C.length)%C.length;const c=C[i],k=c[0]+c[1];v.innerHTML=tools+`<p>Thẻ ${i+1}/${C.length} · Tuần ${c[0]} ${mem[k]===1?'· đã nhớ':mem[k]===0?'· cần ôn':''}</p><button class="c big" data-flip>${flip?c[2]:c[1]}</button><div class="row"><button data-nav="-1">Thẻ trước</button><button data-nav="1">Thẻ sau</button><button data-mem="1" data-k="${k}">Đã nhớ</button><button data-mem="0" data-k="${k}">Cần ôn lại</button></div>`}
else{const Q=L.flatMap(d=>d.quiz.map((q,j)=>[j?d.week+'-'+(j-1):''+d.week,d.week,q.q,[q.answer,...q.wrong],q.explain]));
const n=Q.filter(q=>q[0] in ans),ok=n.filter(q=>ans[q[0]]==q[3][0]).length;v.innerHTML=`<h2>Điểm: ${ok}/${n.length} câu đã làm (tổng ${Q.length})</h2><button data-reset>Làm lại</button>`+Q.map((q,k)=>{const a=ans[q[0]],o=[0,1,2].map(j=>q[3][(j+k)%3]);return`<section><p><b>Tuần ${q[1]}.</b> ${q[2]}</p>${o.map(x=>`<button class="opt ${a&&x==q[3][0]?'ok':a==x?'no':''}" data-q="${q[0]}" data-a="${x}" ${a?'disabled':''}>${x}</button>`).join('')}${a?`<p>${a==q[3][0]?'Đúng.':'Chưa đúng. Đáp án: '+q[3][0]+'.'} ${q[4]}</p>`:''}</section>`}).join('')}}
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const s=t.dataset;
if(t.id=='menu'){document.body.classList.toggle('hide');return}
if(t.id=='th'){const r=document.documentElement,dk=r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dk?'light':'dark';return}
if(t.id=='pr'){mode='doc';render();document.querySelectorAll('details').forEach(d=>d.open=true);window.print();return}
if(s.w){mode='doc';$('#q').value='';$('#sel').value=0;render();$('#w'+s.w).scrollIntoView();e.preventDefault();return}
if(s.copy){navigator.clipboard.writeText(s.copy).then(()=>t.textContent='Đã chép',()=>t.textContent='Hãy bôi đen để chép');return}
if(s.m){mode=s.m;i=flip=0}else if(s.done){done[s.done]=!done[s.done];save('done',done);t.textContent=done[s.done]?'✅ Đã ôn':'Đánh dấu đã ôn';side();return}
else if('flip'in s)flip^=1;else if(s.nav){i+=+s.nav;flip=0}else if(s.mem){mem[s.k]=+s.mem;save('mem',mem);if(!review||s.mem=='0')i++;flip=0}
else if('rv'in s){review^=1;i=flip=0}else if(s.q)ans[s.q]=s.a;else if('reset'in s)ans={};else return;render()});
$('#q').oninput=$('#sel').onchange=()=>{i=flip=0;render()};render();
