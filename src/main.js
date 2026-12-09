import './style.css';
import './concerns.css';
import { pricingPlans } from './content/pricing.js';
import { clientReviews } from './content/reviews.js';
import { faqItems } from './content/faq.js';
import { CONSULTATION_URL } from './config.js';

const icon=(name='check')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{check:'<path d="m5 12 4 4L19 6"/>',prev:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',bulb:'<path d="M9 18h6M10 22h4M8 14a6 6 0 1 1 8 0l-1 3H9l-1-3Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>'}[name]}</svg>`;
const logo='<img src="/assets/logo/lawmun-navy-transparent.png" alt="로문 특허법률사무소" width="2172" height="724">';
const cta=(label='무료 특허 상담',className='button primary')=>`<button type="button" class="${className}" data-consult>${label}</button>`;
const nav='<a href="#reviews">고객 경험</a><a href="#services">서비스 · 요금</a><a href="#strategy">특허 활용</a><a href="#process">진행 과정</a><a href="#faq">FAQ</a>';
const topics=['정부지원사업','사업 활용','사업 이해','서비스 선택','특허 포트폴리오','특허 설계','투자 · IR','의사결정','우선출원','정책자금 · 인증'];
const planCopy=[
 {name:'우선출원형',en:'LAWMUN DIRECT',price:'55',condition:'3건 이상 진행 시 기준',title:'먼저 출원하고,<br>사업에 바로 활용하세요.',description:'등록까지 결정하기 전, 지금 필요한 출원부터. 발명을 구체화하고 정규 특허출원을 진행합니다.',for:'지원사업 제출이나 제품 공개를 앞두고 출원 실적이 필요한 사업',tags:['발명 구체화','정규 특허출원','출원증 발급']},
 {name:'등록진행형',en:'FULL REGISTRATION',price:'115',condition:'변리사 수임료 기준',title:'출원부터 등록 대응까지,<br>한 번에 준비하세요.',description:'핵심기술의 보호가 필요하다면, 출원과 심사 대응을 함께 설계합니다. 등록까지의 변리사 진행비용이 포함됩니다.',for:'핵심기술 보호와 투자유치를 위해 등록까지 체계적으로 준비하는 사업',tags:['심사관리','중간사건 대응','등록절차 진행']},
 {name:'신속등록형',en:'PRIORITY FAST',price:'145',condition:'변리사 수임료 기준',title:'사업의 일정에 맞춰,<br>빠른 등록을 준비하세요.',description:'우선심사 가능 여부를 살펴보고, 필요한 절차와 대응을 집중 관리합니다. 심사·등록 일정은 사안에 따라 달라질 수 있습니다.',for:'투자·기술이전 등의 일정에 맞춰 등록특허 확보가 필요한 사업',tags:['우선심사 검토','신청 전략 수립','집중 심사관리']}
];
const goals=[
 {label:'정부지원사업 · 정책자금',tag:'BUSINESS SUPPORT',title:'사업계획 속 아이디어를,<br>특허라는 실적으로.',description:'지원사업의 목적과 제출 일정을 먼저 확인합니다. 아직 정리되지 않은 아이디어도 사업의 내용에서부터 함께 구체화합니다.',steps:['사업 목적에 맞는 발명 구체화','제출 일정에 맞춘 출원 계획','사업계획서 · IP 실적 활용 검토'],note:'준비하는 사업과 일정을 알려주세요.'},
 {label:'투자유치 · IR',tag:'INVESTMENT & IR',title:'기술의 차별점을,<br>기업의 가치로.',description:'투자자에게 설명하고 싶은 기술의 차별점을 정리합니다. 핵심기술과 주변기술을 나눠 사업에 맞는 특허 포트폴리오를 검토합니다.',steps:['비즈니스 모델 · 핵심기술 분석','핵심 · 주변기술 포트폴리오 검토','투자 일정에 맞춘 진행 방향'],note:'투자자에게 보여주고 싶은 기술을 들려주세요.'},
 {label:'제품 출시 · 마케팅',tag:'PRODUCT LAUNCH',title:'세상에 공개하기 전,<br>아이디어부터 준비하세요.',description:'제품 출시나 전시회를 앞두고 있다면, 공개 일정과 기술 내용을 먼저 살펴봅니다. 필요한 출원 범위와 진행 순서를 함께 정합니다.',steps:['제품 · 서비스의 기술적 특징 정리','출시 · 공개 일정에 맞춘 출원','출원 이후 사업 활용 검토'],note:'제품의 공개 일정부터 함께 살펴봅니다.'},
 {label:'기술 보호 · 등록',tag:'TECHNOLOGY PROTECTION',title:'지키고 싶은 기술을,<br>사업의 경쟁력으로.',description:'오래 지키고 싶은 기술과 경쟁사와의 차별점을 이해합니다. 기술의 특성과 활용 목적에 맞춰 출원부터 등록 대응까지 설계합니다.',steps:['핵심기술 · 보호 방향 분석','명세서 · 권리범위 설계','심사관리 · 중간사건 대응'],note:'보호하고 싶은 기술의 핵심을 알려주세요.'}
];

document.querySelector('#app').innerHTML=`
<a class="skip-link" href="#main-content">본문 바로가기</a>
<header class="site-header"><div class="nav-bar wrap"><a class="brand" href="#top" aria-label="로문 홈">${logo}</a><nav class="desktop-nav" aria-label="주 메뉴">${nav}</nav>${cta('1:1 특허 상담','button primary nav-cta')}<button type="button" class="menu-button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span></button></div><nav id="mobile-nav" class="mobile-nav" aria-label="모바일 메뉴" hidden>${nav}</nav></header>
<main id="main-content">
 <section class="hero" id="top" aria-labelledby="hero-title">
  <img class="hero-image" src="/assets/generated/industry-hero.png" alt="" width="1659" height="948" fetchpriority="high">
  <div class="hero-shade"></div><div class="hero-content wrap"><p class="hero-eyebrow">사업을 이해하는 특허 파트너, 로문</p><h1 id="hero-title">아이디어의 시작부터,<br><strong>사업에 쓰이는 특허까지.</strong></h1><p class="hero-description">대표님의 다음 사업에 필요한 특허.<br>설계부터 출원, 등록 대응까지 함께합니다.</p>${cta('내 사업에 맞는 특허 상담','button hero-button')}</div>
  <div class="hero-bottom wrap"><span>사업 목적 분석</span><span>특허 설계 · 출원</span><span>등록 대응 · 사업 활용</span></div>
 </section>
 <section class="business-concerns section" id="business-concerns" aria-labelledby="concerns-title"><div class="wrap concerns-wrap">
  <div class="concerns-heading"><p class="eyebrow">Patent for Your Business</p><h2 id="concerns-title">대표님, 혹시 이런 고민을<br>하고 계신가요?</h2></div>
  <ul class="concern-conversation" aria-label="사업을 준비하는 대표님의 네 가지 고민">
   <li class="bubble-step"><div class="business-bubble"><p class="bubble-topic">정부지원사업 · 정책자금</p><p>정부지원사업에 지원하려고 하는데,</p><strong>아이디어는 너무 좋지만 기술력을 증명할 무언가가 부족하신가요?</strong></div></li>
   <li class="bubble-step"><div class="business-bubble"><p class="bubble-topic">투자유치 · IR</p><p>투자자에게 보여줄</p><strong>우리만의 기술적 경쟁력이 부족하신가요?</strong></div></li>
   <li class="bubble-step"><div class="business-bubble"><p class="bubble-topic">제품 출시 · 마케팅</p><p>경쟁사는 특허 기술을 홍보하는데,</p><strong>아직 제품의 장점만 이야기하고 계신가요?</strong></div></li>
   <li class="bubble-step"><div class="business-bubble"><p class="bubble-topic">기술 보호 · 권리 확보</p><p>힘들게 개발한 우리만의 기술,</p><strong>누군가 따라 할까 공개조차 못 하고 계신가요?</strong></div></li>
  </ul>
  <div class="concerns-answer"><p>대표님의 사업 고민,</p><p><em>특허가 답이 될 수 있습니다.</em></p><span>사업을 이해하는 특허 파트너, 로문</span></div>
  <div class="concerns-invitation"><p class="eyebrow">Patent for Your Business</p><h3>특허가 필요한 이유는<br>사업마다 다르니까.</h3><p class="section-description">로문은 특허부터 이야기하지 않습니다.<br>대표님의 사업과 고민부터 이해합니다.</p>${cta('내 사업에 맞는 특허 상담','button dark-button')}</div>
 </div></section>
 <section class="reviews section" id="reviews" aria-labelledby="reviews-title"><div class="section-heading wrap"><div><p class="eyebrow">Lawmun Client Stories</p><h2 id="reviews-title">사업의 현장에서 만난 로문</h2><p class="section-description">대표님들이 직접 전하는 특허 경험.</p></div><div class="review-controls"><button class="review-autoplay" type="button" data-review-autoplay aria-label="후기 자동 넘김 일시정지">일시정지</button><button class="round-control" data-review-prev aria-label="이전 후기">${icon('prev')}</button><span class="review-count">01 / 10</span><button class="round-control" data-review-next aria-label="다음 후기">${icon('next')}</button></div></div>
 <div class="reviews-track" tabindex="0" role="region" aria-roledescription="캐러셀" aria-label="고객 후기 10개, 좌우 방향키로 이동">${clientReviews.map((r,i)=>`<figure class="review-card" role="group" aria-roledescription="슬라이드" aria-label="${i+1} / ${clientReviews.length}"><div class="review-card-main"><div class="review-card-title"><figcaption>${r.company}</figcaption><span class="quote-mark" aria-hidden="true">“</span></div><blockquote>${r.quote}</blockquote></div><div class="review-card-bottom"><span>${topics[i]}</span><small>로문 고객 후기</small></div></figure>`).join('')}</div></section>
 <section class="services section" id="services"><div class="wrap"><p class="eyebrow">Lawmun Patent Services</p><div class="section-heading"><div><h2>지금 사업에 필요한 만큼,<br class="mobile-only"> 선택하세요.</h2><p class="section-description">출원부터 등록까지. 목적과 일정에 맞춘 세 가지 서비스.</p></div></div><div class="service-tabs" role="tablist" aria-label="특허 서비스">${planCopy.map((p,i)=>`<button role="tab" id="plan-${i}" data-plan="${i}" aria-selected="${i===0}" aria-controls="plan-panel" tabindex="${i===0?0:-1}">${p.name}</button>`).join('')}</div><div class="service-panel" id="plan-panel" role="tabpanel" aria-labelledby="plan-0"></div><p class="pricing-note">특허청 관납료, 우선심사 신청료 등 실비는 별도입니다. 우선출원형의 등록 진행비용은 별도이며, 구체적인 진행 범위와 총비용은 상담 시 안내합니다.</p></div></section>
 <section class="strategy section" id="strategy"><div class="wrap"><div class="strategy-layout"><div class="strategy-intro"><p class="eyebrow">Patent for Your Business</p><h2>특허를 어디에<br>쓰실 건가요?</h2><p>그 질문에서<br>로문의 설계가 시작됩니다.</p><div class="goal-tabs" role="tablist" aria-label="특허 활용 목적" aria-orientation="vertical">${goals.map((g,i)=>`<button role="tab" id="goal-${i}" data-goal="${i}" aria-selected="${i===0}" aria-controls="goal-panel" tabindex="${i===0?0:-1}"><span>${g.label}</span>${icon()}</button>`).join('')}</div></div><div class="goal-panel" id="goal-panel" role="tabpanel" aria-labelledby="goal-0"></div></div></div></section>
 <section class="process section wrap" id="process"><p class="eyebrow">The Lawmun Way</p><div class="section-heading"><h2>복잡한 특허 절차는 로문에게.<br>대표님은 다음 사업에 집중하세요.</h2><p class="section-description">아이디어를 듣는 순간부터<br>사업에 활용하는 순간까지.</p></div><ol class="process-steps">${[['상담 · 분석','아이디어와 사업 목적을 바탕으로 특허의 방향을 제안합니다.'],['설계 · 출원','필요한 범위를 정하고 명세서 작성과 출원 절차를 진행합니다.'],['심사 · 등록 대응','선택한 서비스에 따라 심사와 중간사건에 대응합니다.'],['사업 활용 검토','지원사업 · 투자 · 마케팅에서의 활용 방향을 함께 검토합니다.']].map((s,i)=>`<li><span class="step-number">${String(i+1).padStart(2,'0')}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol><div class="process-note"><div>${icon('clock')}<strong>자료 확정 후, 일반적으로 <em>1–3일 내 출원 진행</em></strong></div><span>발명의 내용과 기술 난이도에 따라 달라질 수 있습니다.</span></div></section>
 <section class="faq section" id="faq"><div class="wrap faq-layout"><div><p class="eyebrow">Frequently Asked Questions</p><h2>시작하기 전,<br>궁금한 이야기.</h2><p class="section-description">처음이어도 괜찮습니다.<br>필요한 것부터 안내해 드립니다.</p></div><div class="faq-list">${faqItems.map((f)=>`<details><summary>${f.question}<span>${icon('plus')}</span></summary><div>${f.answer.split('\n').map(p=>`<p>${p}</p>`).join('')}</div></details>`).join('')}</div></div></section>
 <section class="final-cta section" id="consultation"><div class="wrap"><p class="eyebrow">Let's Build Your Next Step</p><h2>대표님의 아이디어,<br>이제 사업의 자산으로.</h2><p>구체적인 기술자료가 없어도 괜찮습니다.<br>지금 준비하는 사업 이야기부터 들려주세요.</p>${cta('내 사업에 맞는 무료 특허 상담','button white-button')}</div></section>
</main>
<footer class="footer wrap"><div class="footer-brand"><a class="brand" href="#top">${logo}</a><p>사업을 이해하는 특허 파트너</p></div><div class="footer-info"><p><strong>로문특허법률사무소</strong><span>대표 변리사 이원택 · 김성현</span></p><div class="offices"><details><summary>선릉사무소 정보 ${icon('plus')}</summary><p>사업자등록번호 797-43-01231<br>서울특별시 강남구 테헤란로 52길6, 1408호</p></details><details><summary>역삼사무소 정보 ${icon('plus')}</summary><p>사업자등록번호 788-63-00861<br>서울특별시 강남구 논현로 75길15, 501호</p></details></div><a href="mailto:marketing@lawmun.com">marketing@lawmun.com</a><p class="copyright">© 2026 Lawmun IP Law Firm. All rights reserved.</p></div></footer>
<div class="mobile-sticky">${cta('1:1 무료 특허 상담')}</div>
<dialog class="consult-dialog" aria-labelledby="dialog-title"><div class="dialog-head"><div><p>LAWMUN CONSULTATION</p><h2 id="dialog-title">무료 특허 상담</h2></div><button type="button" class="dialog-close" aria-label="상담 창 닫기">×</button></div><div class="dialog-body"><p>아이디어와 사업 계획을 들려주세요.</p><iframe title="로문 특허 상담 신청서" data-src="https://tally.so/embed/7Ryg2R?alignLeft=1&hideTitle=1"></iframe><p class="form-fallback">신청서가 보이지 않나요? <a href="${CONSULTATION_URL}" target="_blank" rel="noopener noreferrer">새 창에서 열기</a></p></div></dialog>`;

function setupTabs(selector,onChange,vertical=false){const tabs=[...document.querySelectorAll(selector)];function select(index,focus=false){tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});onChange(index);if(focus)tabs[index].focus();}tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight'||(vertical&&e.key==='ArrowDown'))next=(i+1)%tabs.length;if(e.key==='ArrowLeft'||(vertical&&e.key==='ArrowUp'))next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();select(next,true);}});});select(0);}
setupTabs('[data-plan]',index=>{const p=planCopy[index],features=pricingPlans[index].features,panel=document.querySelector('#plan-panel');panel.setAttribute('aria-labelledby',`plan-${index}`);panel.innerHTML=`<div class="service-price" data-plan-tone="${index}"><span class="service-en">${p.en}</span><div><p>${p.name}</p><div class="price"><strong>${p.price}</strong><span>만원부터</span></div><span class="price-condition">${p.condition}</span></div><div class="service-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div><div class="service-details"><h3>${p.title}</h3><p>${p.description}</p><ul class="service-features">${features.map(f=>`<li>${icon()}<span>${f}</span></li>`).join('')}</ul><div class="service-for"><strong>이런 사업에 추천합니다</strong><p>${p.for}</p></div>${cta('이 서비스 상담하기','button dark-button')}</div>`;});
setupTabs('[data-goal]',index=>{const g=goals[index],panel=document.querySelector('#goal-panel');panel.setAttribute('aria-labelledby',`goal-${index}`);panel.innerHTML=`<span class="goal-tag">${g.tag}</span><h3>${g.title}</h3><p class="goal-description">${g.description}</p><ul class="goal-steps">${g.steps.map(s=>`<li>${icon()}<span>${s}</span></li>`).join('')}</ul><div class="goal-note">${icon('bulb')}<span>${g.note}</span></div>`;},true);

const menuButton=document.querySelector('.menu-button'),mobileMenu=document.querySelector('#mobile-nav');
function closeMenu(){mobileMenu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','메뉴 열기');}
menuButton.addEventListener('click',()=>{const show=mobileMenu.hidden;mobileMenu.hidden=!show;menuButton.setAttribute('aria-expanded',String(show));menuButton.setAttribute('aria-label',show?'메뉴 닫기':'메뉴 열기');});
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const dialog=document.querySelector('.consult-dialog');let lastFocus;
document.addEventListener('click',e=>{const button=e.target.closest('[data-consult]');if(!button)return;lastFocus=button;const iframe=dialog.querySelector('iframe');if(!iframe.src)iframe.src=iframe.dataset.src;dialog.showModal();document.body.classList.add('modal-open');dialog.querySelector('.dialog-close').focus();});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus();});dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

const reviews=document.querySelector('.reviews'),track=reviews.querySelector('.reviews-track'),prev=reviews.querySelector('[data-review-prev]'),next=reviews.querySelector('[data-review-next]'),autoplay=reviews.querySelector('[data-review-autoplay]'),counter=reviews.querySelector('.review-count');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const cardStep=()=>track.querySelector('.review-card').getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap);
let timer=null,reviewVisible=false,hovered=false,focused=false,drag=null,userPaused=reducedMotion.matches;
const motion=()=>reducedMotion.matches?'instant':'smooth';
function updateReviews(){const max=track.scrollWidth-track.clientWidth;prev.disabled=track.scrollLeft<5;next.disabled=track.scrollLeft>=max-5;const index=Math.min(clientReviews.length-1,Math.round(track.scrollLeft/cardStep()));counter.textContent=String(index+1).padStart(2,'0')+' / '+clientReviews.length;}
function queueAutoplay(){clearTimeout(timer);counter.setAttribute('aria-live',userPaused||focused?'polite':'off');if(userPaused||hovered||focused||drag||!reviewVisible||document.hidden)return;timer=setTimeout(()=>{const end=track.scrollWidth-track.clientWidth;if(track.scrollLeft>=end-5)track.scrollTo({left:0,behavior:'instant'});else track.scrollBy({left:cardStep(),behavior:motion()});queueAutoplay();},4000);}
function updateAutoplayButton(){autoplay.textContent=userPaused?'자동 재생':'일시정지';autoplay.setAttribute('aria-label',userPaused?'후기 자동 넘김 시작':'후기 자동 넘김 일시정지');queueAutoplay();}
function moveReviews(direction){track.scrollBy({left:direction*cardStep(),behavior:motion()});queueAutoplay();}
prev.addEventListener('click',()=>moveReviews(-1));next.addEventListener('click',()=>moveReviews(1));autoplay.addEventListener('click',()=>{userPaused=!userPaused;updateAutoplayButton();});
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();moveReviews(e.key==='ArrowRight'?1:-1);}if(e.key==='Home'||e.key==='End'){e.preventDefault();track.scrollTo({left:e.key==='Home'?0:track.scrollWidth,behavior:motion()});queueAutoplay();}});
track.addEventListener('scroll',updateReviews,{passive:true});window.addEventListener('resize',updateReviews);reviews.addEventListener('mouseenter',()=>{hovered=true;queueAutoplay();});reviews.addEventListener('mouseleave',()=>{hovered=false;queueAutoplay();});reviews.addEventListener('focusin',e=>{focused=e.target!==autoplay;queueAutoplay();});reviews.addEventListener('focusout',e=>{focused=reviews.contains(e.relatedTarget)&&e.relatedTarget!==autoplay;queueAutoplay();});document.addEventListener('visibilitychange',queueAutoplay);reducedMotion.addEventListener('change',()=>{userPaused=reducedMotion.matches;updateAutoplayButton();});
new IntersectionObserver(entries=>{reviewVisible=entries[0].isIntersecting;queueAutoplay();},{threshold:.15}).observe(track);
track.addEventListener('pointerdown',e=>{clearTimeout(timer);if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,left:track.scrollLeft};track.setPointerCapture(e.pointerId);track.classList.add('dragging');});track.addEventListener('pointermove',e=>{if(drag)track.scrollLeft=drag.left-(e.clientX-drag.x);});function endDrag(){drag=null;track.classList.remove('dragging');queueAutoplay();}track.addEventListener('pointerup',endDrag);track.addEventListener('pointercancel',endDrag);track.addEventListener('lostpointercapture',endDrag);updateReviews();updateAutoplayButton();

const header=document.querySelector('.site-header');const updateHeader=()=>header.classList.toggle('scrolled',scrollY>40);window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
const revealItems=[...document.querySelectorAll('.section-heading,.service-tabs,.service-panel,.strategy-layout,.process-steps li,.process-note,.faq-list details,.final-cta .wrap,.concerns-heading,.concerns-answer,.concerns-invitation')];let revealObserver;
function configureReveals(){revealObserver?.disconnect();revealItems.forEach(el=>{el.classList.add('reveal');el.style.removeProperty('--reveal-delay');el.classList.toggle('visible',reducedMotion.matches||el.getBoundingClientRect().bottom<=0||el.contains(document.activeElement));});if(reducedMotion.matches)return;revealObserver=new IntersectionObserver(entries=>{let entering=0;entries.forEach(entry=>{if(entry.isIntersecting){entry.target.style.setProperty('--reveal-delay',Math.min(entering++,2)*65+'ms');entry.target.classList.add('visible');}else if(entry.boundingClientRect.top>=(entry.rootBounds?.bottom??innerHeight)-1&&!entry.target.contains(document.activeElement)){entry.target.style.removeProperty('--reveal-delay');entry.target.classList.remove('visible');}});},{threshold:0,rootMargin:'0px 0px -36px 0px'});revealItems.forEach(el=>revealObserver.observe(el));}
document.addEventListener('focusin',e=>{const panel=e.target.closest('.reveal');if(panel){panel.style.removeProperty('--reveal-delay');panel.classList.add('visible');}});reducedMotion.addEventListener('change',configureReveals);configureReveals();

// Observe stationary rows so each bubble follows its own scroll position.
const bubbleSteps=[...document.querySelectorAll('.bubble-step')];
let bubbleObserver;
function configureBubbles(){
  bubbleObserver?.disconnect();
  const animate=!reducedMotion.matches&&'IntersectionObserver' in window;
  bubbleSteps.forEach(step=>{
    step.classList.toggle('bubble-motion',animate);
    step.classList.toggle('is-visible',!animate||step.getBoundingClientRect().bottom<=0);
    step.style.removeProperty('--bubble-delay');
  });
  if(!animate)return;
  bubbleObserver=new IntersectionObserver(entries=>{
    let entering=0;
    entries.sort((a,b)=>bubbleSteps.indexOf(a.target)-bubbleSteps.indexOf(b.target)).forEach(entry=>{
      if(entry.isIntersecting&&entry.intersectionRatio>=.35){
        entry.target.style.setProperty('--bubble-delay',Math.min(entering++,2)*100+'ms');
        entry.target.classList.add('is-visible');
      }else if(entry.boundingClientRect.top>=(entry.rootBounds?.bottom??innerHeight)-1){
        entry.target.classList.remove('is-visible');
        entry.target.style.removeProperty('--bubble-delay');
      }
    });
  },{threshold:[0,.35],rootMargin:'0px 0px -120px 0px'});
  bubbleSteps.forEach(step=>bubbleObserver.observe(step));
}
reducedMotion.addEventListener('change',configureBubbles);
configureBubbles();
