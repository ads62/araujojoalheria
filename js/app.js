(function(){
var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var NUM="5551986527770",R=matchMedia("(prefers-reduced-motion:reduce)").matches;
function wa(t){return"https://wa.me/"+NUM+"?text="+encodeURIComponent(t)}
$$("[data-w]").forEach(function(a){a.href=wa(a.dataset.w);a.target="_blank";a.rel="noopener"});
function go(){d.documentElement.classList.add("ready")}addEventListener("load",function(){setTimeout(go,100)});setTimeout(go,1500);
var nv=$("#nv"),mb=$("#mb");mb.onclick=function(){mb.setAttribute("aria-expanded",nv.classList.toggle("on"))};nv.onclick=function(){nv.classList.remove("on")};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);if(e.target.style.transitionDelay){var t=e.target;setTimeout(function(){t.style.transitionDelay=""},1600)}}})},{threshold:.12});$$(".rv").forEach(function(x){io.observe(x)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);if(R)return;var t=+e.target.dataset.c,dc=t%1?1:0,t0=performance.now();(function f(n){var p=Math.min((n-t0)/1400,1);e.target.textContent=(t*(1-Math.pow(1-p,3))).toFixed(dc).replace(".",",");if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});$$("[data-c]").forEach(function(x){co.observe(x)});
// filtros
$$(".fl2 button").forEach(function(b){b.onclick=function(){$$(".fl2 button").forEach(function(x){x.classList.toggle("on",x===b)});$$(".pc").forEach(function(p,i){p.hidden=!(b.dataset.f==="all"||p.dataset.cat===b.dataset.f);if(!p.hidden){p.classList.add("in");pop(p,i)}})}});
// fotos: miniaturas + lightbox
var lb=$("#lb"),li=$("img",lb),LS=[],ci=0,lastF;
function show(i){ci=(i+LS.length)%LS.length;li.src=LS[ci]}function closeL(){lb.hidden=true;lastF&&lastF.focus()}
$$(".pc[data-imgs]").forEach(function(p){var im=p.dataset.imgs.split("|"),main=$(".pi img",p),idx=0;
 $$(".th button",p).forEach(function(b,i){b.onclick=function(){idx=i;main.src=im[i];main.alt=p.dataset.name+", vista "+(i+1);$$(".th button",p).forEach(function(x){x.classList.toggle("on",x===b)})}});
 $(".pi",p).onclick=function(){lastF=this;LS=im;show(idx);lb.hidden=false;$("#lx").focus()}});
$("#lx").onclick=closeL;$("#lp").onclick=function(e){e.stopPropagation();show(ci-1)};$("#ln").onclick=function(e){e.stopPropagation();show(ci+1)};lb.onclick=function(e){if(e.target===lb)closeL()};
// carrinho (sem preços): {id:{n,code,img,q}}
var cart={},cartEl=$("#cart"),ov=$("#ov"),ul=$("#ci"),cn=$("#cn"),co2=$("#co"),tm;
try{cart=JSON.parse(localStorage.getItem("araujo-cart")||"{}")}catch(e){cart={}}
function save(){try{localStorage.setItem("araujo-cart",JSON.stringify(cart))}catch(e){}}
function toast(t){var s=$("#ts");s.textContent=t;s.classList.add("on");clearTimeout(tm);tm=setTimeout(function(){s.classList.remove("on")},1800)}
function render(){var ids=Object.keys(cart),tot=0;ul.innerHTML="";
 ids.forEach(function(id){var it=cart[id];tot+=it.q;var li=d.createElement("li");
  li.innerHTML='<img src="'+it.img+'" alt=""><div><small>'+it.code+'</small><h3>'+it.n+'</h3></div><div class="q"><button aria-label="Diminuir" data-a="-">−</button><span>'+it.q+'</span><button aria-label="Aumentar" data-a="+">+</button></div><button class="tl rm" data-a="x">Remover</button>';
  li.onclick=function(e){var a=e.target.dataset&&e.target.dataset.a;if(!a)return;if(a==="+")it.q++;else if(a==="-")it.q--;else it.q=0;if(it.q<=0)delete cart[id];save();render()};ul.appendChild(li)});
 cn.textContent=tot;co2.setAttribute("aria-disabled",tot?"false":"true");
 var msg="Olá! Escolhi estas peças no site da Araujo Joias:\n"+ids.map(function(id){return"- "+cart[id].q+"x "+cart[id].n+" ("+cart[id].code+")"}).join("\n")+"\n\nPoderia me passar os valores e a disponibilidade?";
 co2.href=tot?wa(msg):"#"}
function open(){cartEl.classList.add("open");cartEl.setAttribute("aria-hidden","false");ov.hidden=false;$("#cx").focus()}
function close(){cartEl.classList.remove("open");cartEl.setAttribute("aria-hidden","true");ov.hidden=true;$("#ck").focus()}
$("#ck").onclick=open;$("#cx").onclick=close;ov.onclick=close;$("#cc").onclick=function(){cart={};save();render()};
$$(".add").forEach(function(b){b.onclick=function(){var p=b.closest(".pc"),id=p.dataset.id;if(!cart[id])cart[id]={n:p.dataset.name,code:p.dataset.code,img:p.dataset.imgs.split("|")[0],q:0};cart[id].q++;save();render();toast(p.dataset.name+" no carrinho");fly(p);var c=$("#ck");c.classList.remove("bump");void c.offsetWidth;c.classList.add("bump")}});
d.addEventListener("keydown",function(e){if(e.key==="Escape"){if(!lb.hidden)closeL();else if(cartEl.classList.contains("open"))close()}if(!lb.hidden){if(e.key==="ArrowLeft")show(ci-1);if(e.key==="ArrowRight")show(ci+1)}});
function pop(p,i){if(R)return;p.style.setProperty("--i",i);p.classList.remove("pop");void p.offsetWidth;p.classList.add("pop")}
function fly(p){if(R)return;var im=$(".pi img",p),c=$("#ck");if(!im||!c)return;var a=im.getBoundingClientRect(),b=c.getBoundingClientRect(),f=im.cloneNode();
 f.style.cssText="position:fixed;z-index:90;left:"+a.left+"px;top:"+a.top+"px;width:"+a.width+"px;height:"+a.height+"px;object-fit:cover;pointer-events:none";d.body.appendChild(f);
 var dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 f.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate("+dx+"px,"+dy+"px) scale(.08)",opacity:.3}],{duration:750,easing:"cubic-bezier(.5,0,.8,.4)"}).onfinish=function(){f.remove()}}
$$(".grid .pc").forEach(function(p,i){p.style.transitionDelay=(i%3)*.12+"s"});
var pb=$("#pbar"),hdr=$("#hd"),hi=$(".h1i img"),hj=$(".h2i img"),tk=0;
function onS(){tk=0;var y=scrollY,h=d.documentElement.scrollHeight-innerHeight;pb.style.transform="scaleX("+(h>0?y/h:0)+")";hdr.classList.toggle("sm",y>30);if(!R&&y<innerHeight*1.2){hi.style.translate="0 "+Math.min(y*.07,34)+"px";hj.style.translate="0 "+(-Math.min(y*.1,18))+"px"}}
addEventListener("scroll",function(){if(!tk)tk=requestAnimationFrame(onS)},{passive:true});onS();
var lk=$$("#nv a"),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)lk.forEach(function(a){a.classList.toggle("act",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});$$("main section[id]").forEach(function(s){so.observe(s)});
var mp=$("#map");mp.addEventListener("load",function(){mp.classList.add("ld")});
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!R)$$(".hl .btn,.vl .btn,.ctf .btn,.cs .btn,.igg .btn").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+(e.clientX-r.left-r.width/2)*.18+"px,"+(e.clientY-r.top-r.height/2)*.3+"px)"});b.addEventListener("mouseleave",function(){b.style.transform=""})});
render();
})();
