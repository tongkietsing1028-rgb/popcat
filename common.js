const MEMBERS=[
 ['gabriel','Gabriel Sim Wei Hern','CEO','Gabriel Sim Wei Hern'],
 ['tong','Tong Kiet Sing','Operation Director'],
 ['kasi','Kasivisvanathan A/L Avichi Anand Manickam','Secretary','Kasivisvanathan'],
 ['ayu','Ayu Nur Hidayah Binti Musa','Treasurer'],
 ['syuhadah','Nurul Syuhadah Binti Kalla','Marketing & Social Media Director'],
 ['nordiana','Nordiana Binti Shamrie','Vice Marketing & Social Media Director']
];
const page=location.pathname.split('/').pop()||'index.html';
const link=(h,t)=>`<a href="${h}" class="${h===page?'on':''}">${t}</a>`;
document.querySelector('header').innerHTML=`<div class="wrap"><a class="brand" href="index.html"><img src="img/icon.png" alt="">pop<span>cat</span></a><nav aria-label="Main">
${link('index.html','Home')}
<span class="drop"><button>About us ▾</button><div>${link('products.html','Our products')}${link('team.html','Our team')}${link('marketing.html','Marketing channels')}${link('achievements.html','Achievements')}${link('future.html','Future plan')}${link('financial.html','Financial statement')}${link('problem.html','Problem solving')}${link('reflection.html','Reflection')}</div></span>
<span class="drop"><button>Personal achievements ▾</button><div>${MEMBERS.map(m=>`<a href="member.html?m=${m[0]}">${m[3]||m[1].split(' ').slice(0,3).join(' ')}</a>`).join('')}</div></span>
${link('appendix.html','Appendix')}<a href="#contact">Contact</a></nav></div>`;
document.querySelector('footer').id='contact';
document.querySelector('footer').innerHTML=`<div class="wrap split"><div><h2>Get in touch</h2>
<p>Order on WhatsApp: <a href="https://wa.me/601137212124">011-37212124</a></p>
<p>Universiti Malaysia Sabah, Kota Kinabalu, Sabah</p></div>
<div class="right"><h2>Our social media</h2>
<p>Instagram: <a href="https://www.instagram.com/popcat.apk">@popcat.apk</a></p>
<p>TikTok: <a href="https://www.tiktok.com/@popcat.apk">@popcat.apk</a></p></div></div>`;
const drops=[...document.querySelectorAll('.drop')];
drops.forEach(d=>d.querySelector('button').addEventListener('click',e=>{e.stopPropagation();drops.forEach(o=>o!==d&&o.classList.remove('open'));d.classList.toggle('open')}));
document.addEventListener('click',()=>drops.forEach(o=>o.classList.remove('open')));
