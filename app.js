(function(){
'use strict';
if(location.hash==='#shot')document.documentElement.classList.add('shot');
var D={
en:{nav_factory:'Factory',nav_center:'Center',nav_compare:'Compare',nav_about:'About',nav_contact:'Contact',
hero_eyebrow:'Samy System · Software studio',hero_h1a:'Systems built',hero_h1b:'for precision.',
hero_lead:'Two production systems, designed and programmed by Ahmed Samy: a garment factory ERP and an education center platform. Fast, bilingual, and made for daily use.',
hero_cta1:'See the work',hero_cta2:'Start a project',st1:'live systems',st2:'languages, RTL ready',st3:'platforms: web, Android, Windows',
f_h:'Manufacturing, under control.',f_p:'CMT Factory runs a cut-make-trim garment factory from the first roll of fabric to the final invoice. The fabric belongs to the customer, so the system tracks it that way.',
z_h:'Education. Organized.',z_p:'Zain Center manages students, groups, attendance, fees and exams in one connected place, with parent alerts over WhatsApp and a cinematic, animated interface.',
open_live:'Open live site',get_apps:'Android + Windows apps',
c_h:'Two products. One standard.',w_h:'All works',w_p:'Every project in the Samy System portfolio, kept up to date from the admin dashboard.',
a_h:'The mind behind the systems.',a_p:'Ahmed Samy designs and programs software that makes daily work easier. Every screen is built for the person who uses it for six hours a day, on a laptop or a phone, in Arabic or English.',
ct_h:'Have a system in mind?',ct_p:'Tell me what you need to run. Your message goes straight to Ahmed.',
f_name:'Name',f_contact:'Email or phone',f_msg:'What do you need?',f_send:'Send message',
foot:'Designed & programmed by Ahmed Samy',admin:'Admin',
sending:'Sending...',sent:'Sent. Ahmed will get back to you.',failed:'Could not send. Please try again in a moment.',invalid:'Please fill in every field.',offline:'The form is being set up. Please try again soon.',
visit:'Open',
featF:[['Fabric receipt','Customer rolls logged by length, weight and colour, never mixed with company stock.'],['Cutting orders','Plies, sizes and waste, with barcode and QR on the cutting sheet.'],['Production stages','Every stage accepts only what the previous one delivered.'],['Delivery and invoicing','Delivery notes, per-piece invoices, customer accounts and receipts.'],['Built to last','Daily close, inventory, payroll, backups, themes and Arabic / English.']],
flowF:[['Fabric receipt','Customer rolls'],['Cutting order','Plies and sizes'],['Production','Sew, press, finish'],['Delivery','Delivery note'],['Invoice','Per piece']],
featZ:[['Students and groups','Profiles, teachers, groups and a weekly schedule that avoids clashes.'],['Attendance and fees','One tap attendance, payments, arrears and expenses at a glance.'],['Exams and reports','Exam results, progress tracking and printable reports.'],['Alerts to parents','Late payments and low attendance, with a WhatsApp message ready to send.'],['Everywhere','Web, Android and Windows apps. Dark mode and 20 themes.']],
cmp:[['','CMT Factory','Zain Center'],['Built for','Garment factories (cut-make-trim)','Education centers and tutors'],['Core flow','Fabric > cut > produce > deliver > invoice','Enroll > schedule > attend > collect > report'],['Languages','Arabic and English','Arabic and English'],['Platforms','Web, Android, Windows','Web, Android, Windows'],['Data','Own secure server and database','Own secure cloud database'],['Cost to run','Free-tier infrastructure','Free-tier infrastructure']],
pillars:[['01','Fast','Plain code, no heavy frameworks. Pages open instantly, even on weak connections.'],['02','Bilingual','Real right-to-left layouts, not a flipped copy. Arabic and English everywhere.'],['03','Built for daily use','Designed with the people who use it: clear screens, safe defaults, nothing to relearn.']],
works:[['Live','CMT Factory ERP','Complete cut-make-trim factory system: fabric, cutting, production, delivery and invoicing.','https://cmt-factory.pages.dev/'],['Live','Zain Center','Education center management with attendance, fees, exams and parent alerts.','https://darsy-center.pages.dev/landing.html']],
marq:['CMT Factory','Zain Center','Fabric receipt','Cutting orders','Attendance','Fees','Production','Exams','Invoicing','WhatsApp alerts']},
ar:{nav_factory:'المصنع',nav_center:'السنتر',nav_compare:'مقارنة',nav_about:'عني',nav_contact:'تواصل',
hero_eyebrow:'سامي سيستم · استوديو برمجيات',hero_h1a:'أنظمة مبنية',hero_h1b:'بدقة عالية.',
hero_lead:'نظامان يعملان فعلاً، صممهما وبرمجهما أحمد سامي: نظام إدارة مصنع ملابس ومنصة لإدارة السناتر التعليمية. سريعان وبلغتين ومصنوعان للاستخدام اليومي.',
hero_cta1:'شاهد الأعمال',hero_cta2:'ابدأ مشروعك',st1:'نظام يعمل',st2:'لغتان مع دعم كامل لليمين لليسار',st3:'منصات: ويب وأندرويد وويندوز',
f_h:'التصنيع تحت السيطرة.',f_p:'سي إم تي فاكتوري يدير مصنع ملابس قص وتشغيل من أول توب قماش حتى الفاتورة. القماش ملك العميل، فالنظام يتعامل معه بهذه الطريقة.',
z_h:'التعليم. منظّم.',z_p:'سنتر زين يدير الطلاب والمجموعات والحضور والرسوم والامتحانات في مكان واحد، مع تنبيهات لأولياء الأمور عبر واتساب وواجهة متحركة بإحساس سينمائي.',
open_live:'افتح الموقع',get_apps:'تطبيقات أندرويد وويندوز',
c_h:'منتجان. مستوى واحد.',w_h:'كل الأعمال',w_p:'كل مشروع في معرض سامي سيستم، يتحدّث من لوحة التحكم.',
a_h:'العقل وراء الأنظمة.',a_p:'أحمد سامي يصمم ويبرمج برامج تسهّل شغل كل يوم. كل شاشة مبنية لمن يستخدمها ست ساعات يومياً، على لاب توب أو موبايل، بالعربي أو بالإنجليزي.',
ct_h:'عندك فكرة نظام؟',ct_p:'قولي إيه اللي محتاج تديره. رسالتك توصل لأحمد مباشرة.',
f_name:'الاسم',f_contact:'الإيميل أو رقم الموبايل',f_msg:'محتاج إيه؟',f_send:'أرسل الرسالة',
foot:'تصميم وبرمجة أحمد سامي',admin:'الإدارة',
sending:'جاري الإرسال...',sent:'تم الإرسال. أحمد هيرد عليك.',failed:'تعذر الإرسال. جرّب بعد لحظات.',invalid:'من فضلك املأ كل الحقول.',offline:'النموذج قيد التجهيز. جرّب قريباً.',
visit:'افتح',
featF:[['استلام القماش','أتواب العميل تتسجل بالطول والوزن واللون ولا تختلط بمخزون المصنع.'],['أوامر القص','طبقات ومقاسات وهدر، مع باركود وQR على ورقة القص.'],['مراحل الإنتاج','كل مرحلة لا تقبل إلا ما سلّمته المرحلة السابقة.'],['التسليم والفواتير','أذون تسليم وفواتير بالقطعة وحسابات العملاء والمقبوضات.'],['مبني ليستمر','إقفال يومي ومخزون ومرتبات ونسخ احتياطي وثيمات وعربي وإنجليزي.']],
flowF:[['استلام قماش','أتواب العميل'],['أمر قص','طبقات ومقاسات'],['الإنتاج','خياطة وكي وتشطيب'],['التسليم','إذن تسليم'],['الفاتورة','بالقطعة']],
featZ:[['الطلاب والمجموعات','ملفات الطلاب والمدرسين والمجموعات وجدول أسبوعي بلا تعارض.'],['الحضور والرسوم','حضور بضغطة واحدة، والمدفوعات والمتأخرات والمصروفات في نظرة.'],['الامتحانات والتقارير','نتائج الامتحانات ومتابعة التقدم وتقارير قابلة للطباعة.'],['تنبيهات لولي الأمر','تأخر السداد وضعف الحضور، مع رسالة واتساب جاهزة للإرسال.'],['في كل مكان','ويب وأندرويد وويندوز. وضع داكن و20 ثيم.']],
cmp:[['','سي إم تي فاكتوري','سنتر زين'],['مصمم لـ','مصانع الملابس (قص وتشغيل)','السناتر والمدرسين'],['الدورة','قماش > قص > إنتاج > تسليم > فاتورة','تسجيل > جدول > حضور > تحصيل > تقارير'],['اللغات','عربي وإنجليزي','عربي وإنجليزي'],['المنصات','ويب وأندرويد وويندوز','ويب وأندرويد وويندوز'],['البيانات','سيرفر وقاعدة بيانات خاصة وآمنة','قاعدة بيانات سحابية خاصة وآمنة'],['تكلفة التشغيل','بنية مجانية','بنية مجانية']],
pillars:[['01','سريع','كود بسيط بدون مكتبات ثقيلة. الصفحات تفتح فوراً حتى مع الإنترنت الضعيف.'],['02','ثنائي اللغة','تخطيط حقيقي من اليمين لليسار وليس نسخة مقلوبة. عربي وإنجليزي في كل حتة.'],['03','للاستخدام اليومي','مصمم مع من يستخدمه: شاشات واضحة وإعدادات آمنة ولا شيء يحتاج تعلّم من جديد.']],
works:[['يعمل','CMT Factory ERP','نظام مصنع قص وتشغيل متكامل: قماش وقص وإنتاج وتسليم وفواتير.','https://cmt-factory.pages.dev/'],['يعمل','سنتر زين','إدارة سنتر تعليمي بالحضور والرسوم والامتحانات وتنبيهات أولياء الأمور.','https://darsy-center.pages.dev/landing.html']],
marq:['سي إم تي فاكتوري','سنتر زين','استلام القماش','أوامر القص','الحضور','الرسوم','الإنتاج','الامتحانات','الفواتير','تنبيهات واتساب']}
};
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var lang=localStorage.getItem('samy_lang')||((navigator.language||'').indexOf('ar')===0?'ar':'en');
var remoteWorks=null;

function render(){
  var d=D[lang];
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(function(e){var k=e.getAttribute('data-i18n');if(d[k]!=null)e.textContent=d[k]});
  $('#langLabel').textContent=lang==='ar'?'EN':'عربي';
  document.title=lang==='ar'?'سامي سيستم | برمجيات للشغل الحقيقي':'Samy System | Software built for real work';
  var li=function(a){return '<li><i></i><div><b>'+a[0]+'</b><small>'+a[1]+'</small></div></li>'};
  $('#featF').innerHTML=d.featF.map(li).join('');$('#featZ').innerHTML=d.featZ.map(li).join('');
  $('#flowF').innerHTML=d.flowF.map(function(a){return '<div><b>'+a[0]+'</b><small>'+a[1]+'</small></div>'}).join('');
  $('#cmpTable').innerHTML=d.cmp.map(function(r,i){return '<div class="row'+(i?'':' h')+'">'+r.map(function(c){return '<div>'+c+'</div>'}).join('')+'</div>'}).join('');
  $('#pillars').innerHTML=d.pillars.map(function(p){return '<div><em>'+p[0]+'</em><b>'+p[1]+'</b><small>'+p[2]+'</small></div>'}).join('');
  var m=d.marq.concat(d.marq);$('#marquee').innerHTML=m.map(function(t){return '<span>'+t+'</span>'}).join('');
  renderWorks();
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function safeUrl(u){return /^https?:\/\//i.test(u||'')?u:'#'}
function renderWorks(){
  var d=D[lang],list;
  if(remoteWorks&&remoteWorks.length){list=remoteWorks.map(function(w){return lang==='ar'?[w.tag_ar||w.tag_en,w.title_ar||w.title_en,w.desc_ar||w.desc_en,w.url]:[w.tag_en,w.title_en,w.desc_en,w.url]})}else list=d.works;
  $('#worksGrid').innerHTML=list.map(function(w){return '<article class="card"><span class="tag">'+esc(w[0])+'</span><h3>'+esc(w[1])+'</h3><p>'+esc(w[2])+'</p><a href="'+esc(safeUrl(w[3]))+'" target="_blank" rel="noopener">'+d.visit+' &rarr;</a></article>'}).join('');
  bindCards();
}
function bindCards(){$$('.card').forEach(function(c){c.onmousemove=function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}})}
$('#langBtn').onclick=function(){lang=lang==='ar'?'en':'ar';localStorage.setItem('samy_lang',lang);render()};
render();

/* supabase (optional) */
var C=window.SAMY_CFG||{};
if(location.protocol.indexOf('http')===0){fetch('/api/works').then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.length){remoteWorks=j;renderWorks()}}).catch(function(){})}
$('#cform').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,d=D[lang],n=$('#fnote');
  var v={name:f.name.value.trim(),contact:f.contact.value.trim(),message:f.message.value.trim()};
  if(f.website.value)return;
  if(!v.name||!v.contact||!v.message){n.className='note err';n.textContent=d.invalid;return}
  n.className='note';n.textContent=d.sending;
  v.lang=lang;
  fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)}).then(function(r){
    if(r.ok){n.className='note ok';n.textContent=d.sent;f.reset()}else{n.className='note err';n.textContent=d.failed}
  }).catch(function(){n.className='note err';n.textContent=d.failed});
});

/* reveal, progress, nav */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
$$('.reveal').forEach(function(e){if(location.hash==='#shot')e.classList.add('in');else io.observe(e)});
window.addEventListener('scroll',function(){
  var h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  $('#nav').classList.toggle('s',h.scrollTop>40);
},{passive:true});

/* counters */
$$('[data-count]').forEach(function(el){var t=+el.dataset.count,i=0;var s=setInterval(function(){i++;el.textContent=i;if(i>=t)clearInterval(s)},320)});

/* cursor */
var cu=$('#cursor'),cd=$('#cursorDot'),cx=0,cy=0,tx=0,ty=0;
window.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;cd.style.transform='translate('+tx+'px,'+ty+'px)'},{passive:true});
(function loop(){cx+=(tx-cx)*.16;cy+=(ty-cy)*.16;cu.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(loop)})();
document.addEventListener('mouseover',function(e){cu.classList.toggle('big',!!e.target.closest('a,button,.card,.device'))});

/* magnetic buttons */
$$('.magnetic').forEach(function(b){
  b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.28)+'px,'+((e.clientY-r.top-r.height/2)*.4)+'px)'});
  b.addEventListener('mouseleave',function(){b.style.transform=''});
});
/* 3D tilt */
$$('[data-tilt]').forEach(function(t){
  t.addEventListener('mousemove',function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(1100px) rotateY('+(x*7)+'deg) rotateX('+(-y*6)+'deg) translateZ(0)'});
  t.addEventListener('mouseleave',function(){t.style.transform=''});
});

/* screenshot slideshows */
function slides(id,dotsId){
  var box=$(id);if(!box)return;var im=$$('img',box),dots=$(dotsId),i=0,tm;
  dots.innerHTML=im.map(function(_,k){return '<b data-k="'+k+'"></b>'}).join('');
  function go(k){i=k;im.forEach(function(x,j){x.classList.toggle('on',j===k)});$$('b',dots).forEach(function(x,j){x.classList.toggle('on',j===k)})}
  function auto(){clearInterval(tm);tm=setInterval(function(){go((i+1)%im.length)},3800)}
  dots.onclick=function(e){var k=e.target.dataset.k;if(k!=null){go(+k);auto()}};
  go(0);auto();
}
slides('#swapF','#dotsF');slides('#swapZ','#dotsZ');

/* hero canvas: weaver and grid */
(function(){
  var cv=$('#weave'),g=cv.getContext('2d'),W,H,DPR=Math.min(devicePixelRatio||1,2),mx=-999,my=-999,cell=64,t=0;
  function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;g.setTransform(DPR,0,0,DPR,0,0)}
  size();window.addEventListener('resize',size);
  cv.parentNode.addEventListener('mousemove',function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  cv.parentNode.addEventListener('mouseleave',function(){mx=my=-999});
  function frame(){
    t+=.008;g.clearRect(0,0,W,H);
    var cols=Math.ceil(W/cell)+1,rows=Math.ceil(H/cell)+1;
    g.lineWidth=1;
    for(var r=0;r<rows;r++){
      g.beginPath();
      for(var c=0;c<=cols*2;c++){
        var x=c*cell/2,y=r*cell;
        var w=Math.sin(x*.012+t*2+r*.5)*10+Math.cos(t+r)*4;
        var dx=x-mx,dy=y-my,d=Math.sqrt(dx*dx+dy*dy),k=d<190?(1-d/190):0;
        var yy=y+w*(1-k)+(k?-dy*k*.25:0);
        if(c)g.lineTo(x,yy);else g.moveTo(x,yy);
      }
      g.strokeStyle='rgba(212,175,55,'+(.1+.06*Math.sin(t*2+r))+')';g.stroke();
    }
    for(var c2=0;c2<cols;c2++){
      g.beginPath();
      for(var s=0;s<=rows*2;s++){
        var y2=s*cell/2,x2=c2*cell;
        var w2=Math.cos(y2*.012+t*2+c2*.5)*10;
        var dx2=x2-mx,dy2=y2-my,d2=Math.sqrt(dx2*dx2+dy2*dy2),k2=d2<190?(1-d2/190):0;
        var xx=x2+w2*(1-k2)+(k2?-dx2*k2*.25:0);
        if(s)g.lineTo(xx,y2);else g.moveTo(xx,y2);
      }
      g.strokeStyle='rgba(255,255,255,'+(.035)+')';g.stroke();
    }
    if(mx>0){var gr=g.createRadialGradient(mx,my,0,mx,my,220);gr.addColorStop(0,'rgba(212,175,55,.16)');gr.addColorStop(1,'rgba(212,175,55,0)');g.fillStyle=gr;g.fillRect(mx-220,my-220,440,440)}
    requestAnimationFrame(frame);
  }
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)frame();
})();
})();
