const $=q=>document.querySelector(q)
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const films=[
 {id:'egg',name:'鸡蛋犯的错',type:'AIGC',sub:'蔬菜短片',length:'01:21',hero:'lead',metric:'抖音播放 500万+',link:'https://v.douyin.com/HVqCjkJIlYI/',summary:'番茄和鸡蛋在案板上许下约定，辣椒却在这时出现。三角关系的结局，藏在一道家常菜里。',detail:'我先用 GPT Image 2.0 制作角色三视图、分镜和厨房场景，再用即梦 Seedance 2.0 生成动态镜头，最后用剪映完成节奏调整和剪辑。',role:'独立完成剧情构思、角色设计、画面生成与剪辑'},
 {id:'potato',name:'土豆能振作起来吗',type:'AIGC',sub:'蔬菜短片',length:'01:32',hero:'rain',metric:'抖音播放 100万+',link:'https://v.douyin.com/xEb1_e-iiKE/',summary:'霓虹雨夜，茄子和辣椒又见面了。镜头转向树后，土豆看到了这一切。',detail:'我用 GPT Image 2.0 设计角色与街景，用即梦 Seedance 2.0 生成对手戏，再用剪映串起两条视线。结尾留给土豆的表情特写。',role:'独立完成剧情构思、角色设计、画面生成与剪辑'},
 {id:'converse',name:'匡威演变史',type:'广告',sub:'商业宣传片',length:'00:35',hero:'shoe',metric:'抖音单日点赞 1000+',private:true,summary:'让不同年代的鞋款跑在同一条街上。后来的鞋款从后方追上、超越前款，把百年设计变化拍成一场接力。',detail:'片尾从城市街景切到鞋底分层展示，把鞋垫和鞋底拆开，让观众看见脚下的结构变化。',role:'独立完成创意构思、画面制作与剪辑'},
 {id:'milk',name:'娃哈哈 AD 钙奶',type:'广告',sub:'大广赛作品',length:'01:04',hero:'duo',summary:'草莓和水蜜桃坐到同一张桌前。两种水果、两个角色，最后落到两瓶不同口味的 AD 钙奶上。',detail:'用手绘头套区分角色，借两个人的表演引出产品。结尾用实物水果和瓶身颜色呼应开场。'},
 {id:'scan',name:'安检',type:'广告',sub:'公益广告',length:'01:09',hero:'gate',summary:'如果别人的评价都变成了贴在身上的纸条，一次安检会查出什么？',detail:'从校园里的一道安检门切到正面人物特写。纸条上的字、人物的动作与表情，共同呈现被贴上标签的压力。'},
 {id:'hedgehog',name:'刺猬',type:'微电影',sub:'校园剧情片',length:'05:06',hero:'walk',summary:'一名戴眼镜的女孩，穿过校园、走廊和夜色中的街道。镜头跟着她，停在那些想要靠近又退回去的瞬间。',detail:'白天的校园远景与夜晚的人物近景交替，让人物与周围环境的距离随情绪变化。'}
]
const modal=$('dialog'), screenBox=$('.screen'), grid=$('.grid')
let current=0
function showFilm(f){
 const info=$('article')
 info.innerHTML='<p class="type">'+f.type+' · '+f.sub+'　'+f.length+'</p><h2 id="workTitle">'+f.name+'</h2>'+
 (f.metric?'<strong>'+f.metric+'</strong>':'')+'<p>'+f.summary+'</p><h3>创作手记</h3><p>'+f.detail+'</p>'+
 (f.role?'<p class="role">'+f.role+'</p>':'')+
 (f.private?'<p class="note">商业项目，仅展示静帧。面试时可提供完整影片。</p>':'')+
 (f.link?'<a class="original" href="'+f.link+'" target="_blank" rel="noopener noreferrer">在抖音查看原作</a>':'')
 screenBox.innerHTML=f.private?'<img alt="匡威鞋底分层画面" src="shoe.webp"><img alt="街景中奔跑的鞋款" src="converse.webp">':'<video aria-label="'+f.name+'" controls playsinline preload="auto" poster="'+f.id+'.webp" src="'+f.id+'.mp4"></video>'
 modal.className=f.type==='AIGC'?'portrait':''
 modal.showModal()
 modal.scrollTop=0
 const v=screenBox.querySelector('video')
 if(v){
 v.onerror=()=>{let msg=document.createElement('p');msg.className='error';msg.textContent='视频暂时无法加载。';let link=document.createElement('a');link.href=f.id+'.mp4';link.textContent='打开视频文件';msg.append(link);screenBox.replaceChildren(msg)}
 v.play().catch(()=>{})
 }
}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{const v=screenBox.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}screenBox.replaceChildren()}
const track=$('#track')
films.forEach((f,i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label','预览'+f.name)
 b.title=f.name
 b.onclick=()=>feature(i)
 track.append(b)
})
function feature(i){
 current=(i+films.length)%films.length
 const f=films[current]
 $('#cover').src=f.hero+'.webp'
 $('#now').textContent=f.name
 $('#impact').innerHTML=f.metric?icon('chart')+f.metric:f.sub
 $('#feature time').textContent=f.length
 $('#feature .round').innerHTML=icon(f.private?'doc':'play')
 $('#feature').setAttribute('aria-label',(f.private?'查看项目':'播放')+f.name)
 $('#counter').innerHTML='<b>0'+(current+1)+'</b> / 06'
 Array.from(track.children).forEach((b,n)=>b.setAttribute('aria-pressed',n===current))
}
feature(0)
$('#feature').onclick=()=>showFilm(films[current])
$('#watch').onclick=()=>showFilm(films[0])
$('#prev').onclick=()=>feature(current-1)
$('#nextBtn').onclick=()=>feature(current+1)
let start
$('#feature').addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true})
$('#feature').addEventListener('touchend',e=>{let move=e.changedTouches[0].clientX-start;if(Math.abs(move)>52)feature(current+(move<0?1:-1))},{passive:true})
for(const f of films){
 let b=document.createElement('button')
 b.className='card'
 b.setAttribute('aria-label',(f.private?'查看项目':'播放')+f.name)
 b.innerHTML='<span class="still"><img alt="" loading="lazy" src="'+f.id+'.webp"><span class="duration">'+(f.private?'项目介绍':icon('play')+f.length)+'</span></span><span class="caption">'+f.name+'</span><span class="meta">'+f.sub+(f.metric?'<span>'+f.metric+'</span>':'')+'</span>'
 b.onclick=()=>showFilm(f)
 grid.append(b)
}
for(const name of ['全部','AIGC','广告','微电影']){
 let b=document.createElement('button')
 b.textContent=name
 b.setAttribute('aria-pressed',name==='全部')
 b.onclick=()=>{
 for(const item of $('#filter').children)item.setAttribute('aria-pressed',item===b)
 Array.from(grid.children).forEach((item,i)=>item.hidden=name!=='全部'&&name!==films[i].type)
 }
 $('#filter').append(b)
}
let timer
document.querySelectorAll('.contacts button').forEach(b=>b.onclick=async()=>{
 let value=b.previousElementSibling.textContent.replaceAll(' ','')
 try{await navigator.clipboard.writeText(value);$('#toast').textContent='已复制 '+value}
 catch{let r=document.createRange();r.selectNodeContents(b.previousElementSibling);let s=getSelection();s.removeAllRanges();s.addRange(r);$('#toast').textContent='已选中，请复制'}
 clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2000)
})
const navLinks=document.querySelectorAll('nav a')
function sync(){
 const active=$('#about').getBoundingClientRect().top<innerHeight*.48||innerHeight+scrollY>=document.documentElement.scrollHeight-3?2:$('#works').getBoundingClientRect().top<innerHeight*.4?1:0
 navLinks.forEach((a,n)=>a.classList.toggle('active',n===active))
}
window.addEventListener('scroll',sync,{passive:true});sync()
