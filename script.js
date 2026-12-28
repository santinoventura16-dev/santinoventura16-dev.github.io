
const articles = [
  {
    category:"Geopolítica",
    date:"PUBLICADO · 6 MIN",
    title:"La geografía del poder: por qué el territorio sigue importando",
    desc:"Una aproximación a la relación entre espacio, recursos, fronteras y capacidad de influencia en el sistema internacional.",
    symbol:"⌖",
    label:"TERRITORIO / PODER",
    url:"articulos/primer-articulo.html"
  },
  {category:"Economía",date:"PROXIMAMENTE · 5 MIN",title:"Recursos estratégicos y desarrollo: una agenda para el siglo XXI",desc:"Energía, minerales críticos e infraestructura: los recursos naturales como factores de competencia y oportunidad.",symbol:"▥",label:"RECURSOS / DESARROLLO"},
  {category:"Geografía",date:"PROXIMAMENTE · 7 MIN",title:"Pensar en escalas: de lo local a lo global",desc:"Cómo se conectan los procesos territoriales y por qué cambiar la escala de análisis transforma las preguntas.",symbol:"◎",label:"ESCALAS / ESPACIO"},
  {category:"Política",date:"PROXIMAMENTE · 4 MIN",title:"Instituciones, ideas y decisiones públicas",desc:"Una invitación a observar cómo las reglas, los actores y las ideas intervienen en la construcción de políticas.",symbol:"⌘",label:"ESTADO / SOCIEDAD"},
  {category:"Ambiente y recursos",date:"PROXIMAMENTE · 6 MIN",title:"Ambiente y producción: tensiones de un territorio en disputa",desc:"Una mirada sobre los desafíos de compatibilizar actividad económica, planificación y sostenibilidad ambiental.",symbol:"♧",label:"AMBIENTE / PRODUCCIÓN"},
  {category:"Tecnología",date:"PROXIMAMENTE · 5 MIN",title:"Datos, tecnología y las nuevas geografías del poder",desc:"La infraestructura digital, los datos y las plataformas también organizan territorios y relaciones de dependencia.",symbol:"⌬",label:"DATOS / TECNOLOGÍA"}
];

const grid=document.getElementById('articleGrid');
const empty=document.getElementById('emptyState');
const search=document.getElementById('searchInput');
let active='Todos';

function render(){
 const q=search.value.toLocaleLowerCase('es');
 const shown=articles.filter(a=>(active==='Todos'||a.category===active)&&`${a.title} ${a.desc} ${a.category}`.toLocaleLowerCase('es').includes(q));

 grid.innerHTML=shown.map(a=>`
 <article class="article-card">
   <div class="card-art">
     <span class="art-label">${a.label}</span>
     <span class="art-symbol">${a.symbol}</span>
   </div>
   <div class="card-body">
     <div class="card-meta">
       <span>${a.category.toUpperCase()}</span>
       <span>${a.date}</span>
     </div>
     <h3>${a.title}</h3>
     <p>${a.desc}</p>
     ${a.url
       ? `<a class="read-more" href="${a.url}">LEER ARTÍCULO <span>↗</span></a>`
       : `<span class="read-more">ARTÍCULO DE EJEMPLO <span>↗</span></span>`
     }
   </div>
 </article>`).join('');

 empty.hidden=shown.length>0;
}

document.getElementById('filters').addEventListener('click',e=>{
 const b=e.target.closest('button[data-filter]');
 if(!b)return;
 active=b.dataset.filter;
 document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));
 render();
});

search.addEventListener('input',render);

document.getElementById('today').textContent=new Intl.DateTimeFormat('es-AR',{day:'2-digit',month:'long',year:'numeric'}).format(new Date()).toUpperCase();
document.getElementById('year').textContent=new Date().getFullYear();

const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');

toggle.addEventListener('click',()=>{
 const open=nav.classList.toggle('open');
 toggle.setAttribute('aria-expanded',open?'true':'false');
});

nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

render();
