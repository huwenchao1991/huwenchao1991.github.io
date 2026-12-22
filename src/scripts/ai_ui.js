(() => {
  const theme = document.querySelector('.theme');
  const root = document.documentElement;
  const setLabel = () => theme.setAttribute('aria-label',root.dataset.scheme === 'dark' ? '切换浅色模式' : '切换深色模式');
  setLabel();
  theme.onclick = () => {
    root.dataset.scheme = root.dataset.scheme === 'dark' ? 'light' : 'dark';
    try{localStorage.setItem('wh-scheme',root.dataset.scheme)}catch{}
    setLabel();
    window.dispatchEvent(new Event('scheme'));
  };
  const header = document.querySelector('.top');
  const menu = header.querySelector('.menu');
  const toggle = open => {
    header.classList.toggle('opened',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? '收起导航' : '展开导航');
  };
  menu.onclick = () => toggle(!header.classList.contains('opened'));
  document.addEventListener('click', e => {
    if(!menu.contains(e.target)) toggle(false);
  });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && header.classList.contains('opened')) {toggle(false);menu.focus();}
  });
  if(document.querySelector('.hero')){
    const items = Array.from(header.querySelectorAll('nav a'));
    const sections = items.map(item=>document.getElementById(item.dataset.section));
    function showActive(){
      const pos = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3 ?
        items.length - 1 : sections.reduce((prev,el,index)=>el.getBoundingClientRect().top < 160 ? index:prev,0);
      items.forEach((item,i)=>i===pos?item.setAttribute('aria-current','location'):item.removeAttribute('aria-current'));
    }
    addEventListener('scroll',showActive,{passive:true});
    showActive();
  }
  const filters = [...document.querySelectorAll('[data-filter]')];
  filters.forEach(btn=>btn.onclick=()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    document.querySelectorAll('[data-type]').forEach(el=>el.hidden=btn.dataset.filter!=='all' && el.dataset.type!==btn.dataset.filter);
  });
  const search=document.querySelector('#search');
  if(search){
    const list=[...document.querySelectorAll('.note-row')];
    search.oninput=()=>{
      const query=search.value.trim().toLowerCase();
      list.forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(query));
      document.querySelector('.empty').hidden=list.some(el=>!el.hidden);
    };
  }
})();
