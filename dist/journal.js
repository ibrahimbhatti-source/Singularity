const main = document.querySelector('main');
const query = new URLSearchParams(location.search);
const page = query.get('page') || (location.pathname.endsWith('about.html') ? 'about' : 'home');
const key = name => 'singularity.v1.'+name;
function read(name, fallback) {try{return JSON.parse(localStorage.getItem(key(name))) ?? fallback}catch{return fallback}}
function save(name,value){try{localStorage.setItem(key(name),JSON.stringify(value));return true}catch{notify('Storage is full or unavailable. Your changes are still on screen.');return false}}
function esc(value=''){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
function url(page,params={}){if(page==='about')return 'about.html';return 'index.html?'+new URLSearchParams({page,...params})}
const icons={search:'<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',pen:'<path d="m4 16 12-12 4 4L8 20l-5 1zM13 7l4 4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'};
function icon(id,filled=false){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>'}
let timer;
function notify(msg){const el=document.querySelector('#notice');el.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',3500)}
const all = [...read('published',[]),...stories];
const portraits=['historian','scientist','poet','professor'];
function authorInfo(a){return writers[a.author]||[a.by||'Local writer','This browser','An independent contributor to Singularity.','Independent writing']}
function avatar(i,large=false){return portraits[i]?'<img class="avatar '+(large?'accountphoto':'')+'" alt="" src="images/'+portraits[i]+'.webp">':'<span class="avatar '+(large?'accountphoto':'')+'">'+esc((writers[i]?.[0]||'Writer').split(' ').map(x=>x[0]).join(''))+'</span>'}
function authorLink(a){return '<a href="'+url('writer',{id:a.author})+'">'+esc(authorInfo(a)[0])+'</a>'}
function meta(a){return '<div class="meta">'+authorLink(a)+' <span>·</span> '+esc(a.date)+' <span>·</span> '+a.minutes+' min read</div>'}
function photo(a,priority=false){return '<a class="photo" tabindex="-1" aria-hidden="true" href="'+url('article',{id:a.id})+'"><img '+(priority?'fetchpriority="high"':'loading="lazy"')+' alt="" src="'+esc(a.image)+'"></a>'}
function titleLink(a){return '<a href="'+url('article',{id:a.id})+'">'+esc(a.title)+'</a>'}
function topic(a){return '<a class="kicker" href="'+url('explore',{topic:a.topic})+'">'+esc(a.topic)+'</a>'}
function mark(a){const on=read('saved',[]).includes(a.id);return '<button class="mini" data-toggle="saved" data-id="'+esc(a.id)+'" aria-label="Bookmark '+esc(a.title)+'" aria-pressed="'+on+'">'+icon('bookmark',on)+'</button>'}
function row(a,featured=false){return '<article class="'+(featured?'':'row')+'"><div>'+topic(a)+'<h3>'+titleLink(a)+'</h3><p class="deck">'+esc(a.subtitle)+'</p>'+meta(a)+(featured?'':mark(a))+'</div>'+photo(a)+'</article>'}
function tags(){return '<div class="tags">'+topics.map(t=>'<a class="tag" href="'+url('explore',{topic:t})+'">'+esc(t)+'</a>').join('')+'</div>'}
function head(s){return '<div class="sectionhead"><h2>'+s+'</h2></div>'}
function person(i){return '<a class="person" href="'+url('writer',{id:i})+'">'+avatar(i)+'<span><strong>'+writers[i][0]+'</strong><small>'+writers[i][3]+'</small></span></a>'}
function side(){return '<aside class="side"><h3>Editor’s picks</h3>'+[1,3].map(i=>'<div class="listlink">'+titleLink(stories[i])+'</div>').join('')+'<h3>Recommended writers</h3>'+[0,1,2].map(person).join('')+'<h3>Popular topics</h3><div class="tags">'+topics.slice(0,4).map(t=>'<a class="tag" href="'+url('explore',{topic:t})+'">'+t+'</a>').join('')+'</div><div class="invite"><h3>Support the journal</h3><p>Help independent writers make time for their next essay.</p><a class="textlink" href="'+url('membership')+'">Explore membership</a></div></aside>'}
function home() {
  document.documentElement.classList.add('landing');
  document.title = 'Singularity — Human thoughts, human words.';
  document.querySelector('meta[name="theme-color"]').content = '#ffffff';
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'landing.css';
  document.head.append(stylesheet);

  document.querySelector('header').innerHTML = `
    <div class="landing-bar">
      <a class="brand" href="index.html" aria-label="Singularity home">Singularity<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="about.html">About</a>
        <a href="${url('editor')}">Write</a>
        <a class="landing-signin" href="${url('signin')}">Sign in</a>
      </nav>
    </div>`;

  main.innerHTML = `
    <div class="landing-composition">
      <div class="landing-copy">
        <h1>Human thoughts,<br><em>human words.</em></h1>
        <p>Read and share ideas &amp; stories written by humans, not AI.</p>
        <a class="landing-start" href="${url('explore')}">Start reading</a>
      </div>
      <img class="landing-illustration" src="images/human-imprint.webp" alt="Royal blue illustration of a hand writing with a fountain pen." fetchpriority="high">
    </div>`;

  document.querySelector('footer').innerHTML = `
    <div class="landing-foot">
      <small>© ${new Date().getFullYear()} Singularity</small>
      <nav aria-label="Publication information">
        <a href="${url('membership')}">Membership</a>
        <a href="${url('help')}">Help</a>
        <a href="${url('privacy')}">Privacy</a>
        <a href="${url('terms')}">Terms</a>
      </nav>
    </div>`;
}
function layout(title,html,narrow=false){document.title=title+' — Singularity';main.innerHTML='<div class="wrap page '+(narrow?'narrow':'')+'">'+html+'</div>'}
function explore(){
 const selected=query.get('topic')||'';
 layout('Explore','<div class="pageintro"><div class="label">Discovery</div><h1>Explore the journal</h1></div><div class="searchline"><input type="search" id="search" aria-label="Search articles and writers" placeholder="Search articles and writers"><select id="access" aria-label="Reading access"><option>All access</option><option>Free</option><option>Premium</option><option>Bookmarked</option></select></div><div class="tags" id="filters">'+['All topics',...topics].map(t=>'<button class="tag" aria-pressed="false">'+esc(t)+'</button>').join('')+'</div><section class="section columns"><div><div id="featured"></div>'+head('Latest articles')+'<div id="results"></div></div>'+side()+'</section>');
 let filter=selected||'All topics';const search=document.querySelector('#search'),access=document.querySelector('#access');
 function update(){const hits=all.filter(a=>(filter==='All topics'||a.topic===filter)&&[a.title,a.subtitle,a.topic,authorInfo(a)[0]].join(' ').toLowerCase().includes(search.value.trim().toLowerCase())&&(access.value==='All access'||(access.value==='Premium'?a.premium:access.value==='Bookmarked'?read('saved',[]).includes(a.id):!a.premium)));
 document.querySelector('#results').innerHTML=hits.map(a=>row(a)).join('')||'<p>No articles match these filters.</p>';document.querySelector('#featured').innerHTML=filter==='All topics'&&!search.value&&access.value==='All access'?head('Featured essay')+'<div class="listlink">'+titleLink(stories[0])+'</div><br>':'';document.querySelectorAll('#filters button').forEach(b=>{b.classList.toggle('active',b.textContent===filter);b.setAttribute('aria-pressed',b.textContent===filter)})}
 document.querySelector('#filters').onclick=e=>{if(e.target.matches('button')){filter=e.target.textContent;update()}};search.oninput=access.onchange=update;update();if(query.has('search'))search.focus();
}
function follow(i){const on=read('following',[]).includes(String(i));return '<button class="btn outline" data-toggle="following" data-id="'+esc(i)+'" aria-pressed="'+on+'">'+(on?'Following':'Follow')+'</button>'}
function writer(){const id=Number(query.get('id')), a=all.find(a=>a.author===id);if(!a)return missing();const [name,place,bio,interests]=authorInfo(a);layout(name,'<div class="pageintro">'+avatar(id,true)+'<h1>'+esc(name)+'</h1><span class="sub">'+esc(place)+'</span><p>'+esc(bio)+'</p><div class="byline">'+follow(id)+'<span class="sub"><span id="count">'+(read('following',[]).includes(String(id))?1:0)+'</span> local followers · 0 following</span></div></div>'+head('Published articles')+all.filter(a=>a.author===id).map(a=>row(a)).join('')+'<section class="section">'+head('About')+'<p>'+esc(name)+' writes on '+esc(interests.toLowerCase().replace(' · ',' and '))+'.</p></section>',true)}
function article(a,preview=false){
 if(!a)return missing();
 if(!preview && a.author===-1){const views=read('views',{});views[a.id]=(views[a.id]||0)+1;save('views',views)}
 const writer=authorInfo(a);const comments=()=>read('comments.'+a.id,[]).map(c=>'<p><strong>Local reader</strong><br>'+esc(c)+'</p>').join('');
 layout(a.title,'<div class="progress"></div><article><div class="articlehead">'+topic(a)+'<h1>'+esc(a.title)+'</h1><p class="subtitle">'+esc(a.subtitle)+'</p><div class="byline">'+avatar(a.author)+meta(a)+follow(a.author)+'</div><div class="tools">'+mark(a)+'<button class="mini" data-theme aria-label="Switch reading theme">'+icon('sun')+'</button><button class="tool" id="share">Share</button>'+(a.premium?'<span class="label">Premium · sample access</span>':'')+'</div></div><img class="cover" src="'+esc(a.image)+'" alt="'+esc(a.title+' cover photograph')+'"><div class="reading"><div class="prose">'+(a.body?cleanBody(a.body):'<h2>'+esc(a.heading)+'</h2><p>'+esc(a.first)+'</p><blockquote>'+esc(a.quote)+'</blockquote><h2>'+esc(a.subheading)+'</h2><p>'+esc(a.second)+'<sup><a href="#note">1</a></sup></p><figure><img loading="lazy" src="images/'+(a.id==='reading-slowly'?'library':'literature')+'.webp" alt="A detail from the editorial reading desk"><figcaption>From the journal’s visual notebook.</figcaption></figure><p id="note" class="footnote">1. This fictional essay illustrates the publication’s reading experience.</p>')+'</div>'+(preview?'<button class="btn" id="backedit">Return to draft</button>':'<div class="tools"><button class="tool" data-toggle="likes" data-id="'+esc(a.id)+'">'+(read('likes',[]).includes(a.id)?'Appreciated':'Appreciate')+'</button></div><div class="invite"><h3>'+authorLink(a)+'</h3><p>'+esc(writer[2])+'</p></div><section class="section">'+head('Comments')+'<div id="comments">'+comments()+'</div><form id="comment"><label for="reply">Add a local comment</label><br><textarea id="reply" required maxlength="2000" rows="3"></textarea><br><button class="btn">Post comment</button></form></section>'+head('Related articles')+all.filter(x=>x.id!==a.id).slice(0,2).map(x=>row(x)).join(''))+'</div></article>');
 const progress=()=>{const bar=document.querySelector('.progress');if(bar)bar.style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'};window.onscroll=progress;progress();
 document.querySelector('#share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);notify('Article link copied')}catch{prompt('Copy article link',location.href)}};
 const form=document.querySelector('#comment');if(form)form.onsubmit=e=>{e.preventDefault();const v=form.querySelector('textarea').value.trim();if(v&&save('comments.'+a.id,[...read('comments.'+a.id,[]),v])){form.reset();document.querySelector('#comments').innerHTML=comments()}};
}
function missing(){layout('Page unavailable','<h1>Page unavailable</h1><a class="textlink" href="'+url('explore')+'">Browse the journal</a>')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-toggle]');if(b){const {toggle,id}=b.dataset, list=read(toggle,[]),on=!list.includes(id);if(!save(toggle,on?[...list,id]:list.filter(x=>x!==id)))return;b.setAttribute('aria-pressed',on);if(toggle==='saved')b.innerHTML=icon('bookmark',on);else if(toggle==='following'){b.textContent=on?'Following':'Follow';const n=document.querySelector('#count');if(n)n.textContent=on?1:0}else b.textContent=on?'Appreciated':'Appreciate';notify(toggle==='saved'?(on?'Bookmarked':'Bookmark removed'):b.textContent)}
 if(e.target.closest('[data-theme]')){const on=document.documentElement.classList.toggle('dark');save('dark',on)}});
document.documentElement.classList.toggle('dark',read('dark',false));
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
document.querySelector('.menu').onclick=e=>{const nav=document.querySelector('.mobile');nav.hidden=!nav.hidden;e.currentTarget.setAttribute('aria-expanded',!nav.hidden)};
document.querySelector('#footnav').innerHTML=['About','Membership','Writing Guidelines','Help','Privacy','Terms','Contact','Dashboard'].map(t=>'<a href="'+url(t.toLowerCase().replace(' ','-'))+'">'+t+'</a>').join('');
document.querySelectorAll('header a[href^="?"]').forEach(a=>a.setAttribute('href','index.html'+a.getAttribute('href')));

