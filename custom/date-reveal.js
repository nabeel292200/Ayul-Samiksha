({headlineText:head="We're Getting Married!",headlineId,dateLabel="__DATE__",dateId,timeLabel="",timeId,footerText,footerId})=>{
  // "Save the date" calendar: the month fills in, a heart travels over the dates and settles on the wedding day.
  // (t = react/jsx-runtime, r = react, et = in-view hook: all in scope in the page chunk)
  const view=et(.45),heart=(0,r.useRef)(null),[done,setDone]=(0,r.useState)(!1);
  const d=new Date(dateLabel),y=d.getFullYear(),m=d.getMonth(),day=d.getDate();
  const lead=new Date(y,m,1).getDay(),total=new Date(y,m+1,0).getDate(),rows=Math.ceil((lead+total)/7);
  const at=n=>({left:((lead+n-1)%7+.5)/7*100+"%",top:(Math.floor((lead+n-1)/7)+.5)/rows*100+"%"});
  (0,r.useEffect)(()=>{
    if(!view.isInView)return;
    const el=heart.current;
    if(!el||!el.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){setDone(!0);return}
    const stops=[1,2,9,8,7,14,15,16,23,22,21,28,27,26,19,day].filter((n,i,a)=>n<=total&&(n!==day||i===a.length-1));
    const frames=stops.map(n=>({...at(n),easing:"ease-in-out"}));
    const a=el.animate(frames,{duration:4600,delay:1700,fill:"backwards"});
    a.onfinish=()=>setDone(!0);
    return()=>{a.onfinish=null;a.cancel()};
  },[view.isInView]);
  const cells=[];
  for(let n=1;n<=total;n++)cells.push((0,t.jsx)("span",{className:"dr-day"+(n===day?" dr-the-day":""),style:{gridColumnStart:n===1?lead+1:void 0,transitionDelay:500+n*35+"ms"},children:n},n));
  const petals=Array.from({length:26},(_,i)=>{const a=i/26*Math.PI*2,q=70+i*37%80;return(0,t.jsx)("i",{style:{"--x":Math.cos(a)*q+"px","--y":Math.sin(a)*q+"px","--r":i*67+"deg","--c":["#9e141e","#dea645","#e0527a","#f5b82e"][i%4],animationDelay:i%5*30+"ms"}},i)});
  return(0,t.jsxs)("section",{ref:view.ref,className:"dr px-4 text-center"+(view.isInView?" dr-in":"")+(done?" dr-done":""),children:[
    (0,t.jsx)("h2",{className:"dr-title font-cinzel-decorative text-2xl font-bold sm:text-3xl",children:"Save the Date"}),
    (0,t.jsxs)("div",{className:"dr-card",children:[
      (0,t.jsx)("div",{className:"dr-medal","aria-hidden":"true",children:(0,t.jsx)("div",{className:"dr-coin font-great-vibes",children:"__INITIALS__"})}),
      (0,t.jsxs)("p",{className:"dr-month",children:[(0,t.jsx)("span",{className:"font-great-vibes",children:d.toLocaleString("en-GB",{month:"long"})})," ",(0,t.jsx)("span",{className:"font-cormorant dr-year",children:y})]}),
      (0,t.jsxs)("div",{className:"font-cormorant","aria-hidden":"true",children:[
        (0,t.jsx)("div",{className:"dr-week",children:["Su","Mo","Tu","We","Th","Fr","Sa"].map(w=>(0,t.jsx)("span",{children:w},w))}),
        (0,t.jsxs)("div",{className:"dr-grid",children:[
          (0,t.jsxs)("div",{ref:heart,className:"dr-heart",style:at(day),children:[
            (0,t.jsx)("svg",{viewBox:"0 0 24 24",children:(0,t.jsx)("path",{d:"M12 21.2C5.4 16 2 12.700 2 8.600 2 5.500 4.400 3.200 7.300 3.200c1.900 0 3.600 1 4.700 2.600 1.100-1.600 2.800-2.600 4.700-2.600C19.600 3.200 22 5.500 22 8.600c0 4.100-3.400 7.400-10 12.600z"})}),
            (0,t.jsx)("div",{className:"dr-petals",children:petals})]}),
          cells]})]}),
      (0,t.jsxs)("div",{className:"dr-result",children:[
        (0,t.jsx)("p",{id:headlineId,className:"font-great-vibes dr-head",children:head}),
        (0,t.jsx)("p",{id:dateId,className:"font-cormorant dr-date",children:d.toLocaleString("en-GB",{weekday:"long"})+", "+dateLabel}),
        (0,t.jsx)("p",{id:timeId,className:"font-cormorant dr-time",children:timeLabel})]})]}),
    (0,t.jsx)("p",{id:footerId,className:"dr-foot font-cormorant",children:footerText}),
    (0,t.jsx)("a",{className:"dr-add font-cormorant",href:"/assets/wedding.ics",children:"Add to calendar"})]})}
