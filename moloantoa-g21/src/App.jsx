import { useState, useEffect, useCallback, useRef } from "react";

const MEMBERS_ORDERED = [
  "Puleng Siwela","Vela Moloantoa","Tebogo Moloantoa","Daluxolo Moloantoa",
  "Molefi Moloantoa","Neo Moleko-Sephai","Thapelo Moloantoa","Punkie Ndebele",
  "Vicky Mohohlo","Milli Mojono","Madedo Mohohlo","Molefi Moloantoa (Chana)",
  "Moipone Moloantoa","Granny Helen Setsiba","Thapelo Setsiba","Shela Setsiba",
  "Meja Setsiba","Molefi Moloantoa","Velezizweni Moloantoa",
  "Mzwakhe Zwane","Ntombi Bame"
];
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
const MEMBERS=shuffle(MEMBERS_ORDERED);
const MEMBERS_FAMILY_PAGE=shuffle(MEMBERS_ORDERED);
const TOTAL=MEMBERS.length;
const DATES=[
  {key:"A",label:"Sat 9 May",full:"Saturday, 9 May 2026"},
  {key:"B",label:"Sat 16 May",full:"Saturday, 16 May 2026"},
  {key:"C",label:"Sat 23 May",full:"Saturday, 23 May 2026"},
];
const LION_IMG="data:image/jpeg;base64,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";

/* ── API helpers ── */
async function apiGet(endpoint){
  try{const r=await fetch(`/api/${endpoint}`);if(!r.ok)return {};return await r.json();}catch(e){return {};}
}
async function apiPost(endpoint,body){
  try{const r=await fetch(`/api/${endpoint}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});return r.ok;}catch(e){return false;}
}

/* ── Confetti ── */
const Confetti=()=>{
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current;if(!c)return;const ctx=c.getContext("2d");
    c.width=c.parentElement.offsetWidth;c.height=c.parentElement.offsetHeight;
    const cols=["#0d3b66","#1a6b3c","#2a9d8f","#ffd166","#ef476f","#fff"];
    const p=Array.from({length:120},()=>({x:Math.random()*c.width,y:Math.random()*c.height-c.height,w:Math.random()*10+5,h:Math.random()*6+3,color:cols[Math.floor(Math.random()*cols.length)],vy:Math.random()*3+2,vx:Math.random()*2-1,rot:Math.random()*360,vr:Math.random()*8-4}));
    let f;const draw=()=>{ctx.clearRect(0,0,c.width,c.height);p.forEach(i=>{i.y+=i.vy;i.x+=i.vx;i.rot+=i.vr;ctx.save();ctx.translate(i.x,i.y);ctx.rotate(i.rot*Math.PI/180);ctx.fillStyle=i.color;ctx.fillRect(-i.w/2,-i.h/2,i.w,i.h);ctx.restore();if(i.y>c.height+20){i.y=-20;i.x=Math.random()*c.width;}});f=requestAnimationFrame(draw);};
    draw();return()=>cancelAnimationFrame(f);
  },[]);
  return <canvas ref={ref} style={{position:"absolute",top:0,left:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:10}}/>;
};

/* ── Lion Logo ── */
const LionLogo=({size=100,animate})=>(
  <div style={{width:size,height:size,borderRadius:"50%",overflow:"hidden",border:"4px solid transparent",backgroundImage:"linear-gradient(#fff,#fff),linear-gradient(135deg,#0d3b66,#2a9d8f,#1a6b3c)",backgroundOrigin:"border-box",backgroundClip:"padding-box,border-box",boxShadow:"0 4px 24px rgba(13,59,102,0.3)",flexShrink:0,animation:animate?"lionPop 0.8s cubic-bezier(0.34,1.56,0.64,1) both":"none"}}>
    <img src={LION_IMG} alt="Moloantoa Lion" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
  </div>
);

/* ── Header ── */
const Header=({compact,animate})=>(
  <div style={{textAlign:"center",marginBottom:compact?10:6}}>
    <div style={{display:"flex",justifyContent:"center",marginBottom:compact?2:4}}>
      <LionLogo size={compact?64:120} animate={animate}/>
    </div>
    <h1 style={{fontFamily:"'Outfit','DM Sans',sans-serif",fontSize:compact?24:32,fontWeight:800,background:"linear-gradient(135deg,#0d3b66,#1a6b3c)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",textAlign:"center",margin:"0 0 2px",letterSpacing:"-0.5px",animation:animate?"fadeSlide 0.6s 0.3s both":"none"}}>Moloantoa G21</h1>
    {!compact&&<h2 style={{fontSize:14,fontWeight:600,color:"#5a8a8a",textAlign:"center",margin:"0 0 14px",letterSpacing:"2.5px",textTransform:"uppercase",animation:animate?"fadeSlide 0.6s 0.5s both":"none"}}>Family Meeting Vote</h2>}
  </div>
);

/* ── Nav Bar ── */
const NAV=[
  {id:"landing",label:"Home",icon:a=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a?"#0d3b66":"#8aaa9e"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><polyline points="9 21 9 14 15 14 15 21"/></svg>},
  {id:"vote",label:"Vote",icon:a=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a?"#0d3b66":"#8aaa9e"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>},
  {id:"results",label:"Results",icon:a=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a?"#0d3b66":"#8aaa9e"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></svg>},
  {id:"members",label:"Family",icon:a=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a?"#0d3b66":"#8aaa9e"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>},
];
const NavBar=({screen,setScreen})=>(
  <div style={{position:"sticky",bottom:0,zIndex:100,background:"rgba(255,255,255,.96)",borderTop:"1px solid #d5e5e0",paddingBottom:"env(safe-area-inset-bottom,0px)",boxShadow:"0 -2px 16px rgba(0,0,0,.06)",marginTop:16,borderRadius:"0 0 22px 22px",marginLeft:-20,marginRight:-20,marginBottom:-26,width:"calc(100% + 40px)"}}>
    <div style={{display:"flex",justifyContent:"space-around",alignItems:"center",maxWidth:460,margin:"0 auto",padding:"8px 0 6px"}}>
      {NAV.map(item=>{const active=screen===item.id||(item.id==="vote"&&screen==="contact");return(
        <button key={item.id} onClick={()=>setScreen(item.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,background:"none",border:"none",cursor:"pointer",padding:"6px 12px",minWidth:56,minHeight:48,WebkitTapHighlightColor:"transparent"}}>
          {item.icon(active)}
          <span style={{fontSize:12,fontWeight:active?700:500,letterSpacing:"0.3px",color:active?"#0d3b66":"#8aaa9e",fontFamily:"'DM Sans',sans-serif"}}>{item.label}</span>
          {active&&<div style={{width:20,height:3,borderRadius:2,background:"linear-gradient(90deg,#0d3b66,#1a6b3c)",marginTop:1}}/>}
        </button>
      );})}
    </div>
  </div>
);

/* ══════════════════════════════
   MAIN APP
   ══════════════════════════════ */
export default function App(){
  const[votes,setVotes]=useState({});
  const[contacts,setContacts]=useState({});
  const[name,setName]=useState("");
  const[selected,setSelected]=useState("");
  const[screen,setScreen]=useState("landing");
  const[loading,setLoading]=useState(true);
  const[confirming,setConfirming]=useState(false);
  const[showConfetti,setShowConfetti]=useState(false);
  const[email,setEmail]=useState("");
  const[phone,setPhone]=useState("");
  const[contactSaved,setContactSaved]=useState(false);
  const[savingContact,setSavingContact]=useState(false);

  const loadData=useCallback(async()=>{
    const v=await apiGet("votes");setVotes(v||{});
    const c=await apiGet("contacts");setContacts(c||{});
    setLoading(false);
  },[]);

  useEffect(()=>{loadData();const i=setInterval(loadData,4000);return()=>clearInterval(i);},[loadData]);

  const saveVote=async(voterName,dateKey)=>{
    if(votes[voterName])return false;
    const ok=await apiPost("votes",{name:voterName,date_key:dateKey});
    if(ok){setVotes(prev=>({...prev,[voterName]:dateKey}));return true;}
    return false;
  };

  const saveContact=async()=>{
    if(!email&&!phone)return;
    setSavingContact(true);
    const ok=await apiPost("contacts",{name,email:email.trim(),phone:phone.trim()});
    if(ok){setContacts(prev=>({...prev,[name]:{email:email.trim(),phone:phone.trim()}}));setContactSaved(true);setTimeout(()=>setScreen("results"),1500);}
    setSavingContact(false);
  };

  const tally={A:0,B:0,C:0};
  Object.values(votes).forEach(v=>{if(tally[v]!==undefined)tally[v]++;});
  const totalVoted=Object.keys(votes).length;
  const remaining=TOTAL-totalVoted;
  const voted=shuffle(Object.keys(votes));
  const notVoted=shuffle(MEMBERS.filter(n=>!votes[n]));
  const alreadyVoted=name&&votes[name];
  const maxVotes=Math.max(tally.A,tally.B,tally.C);
  const leaders=DATES.filter(d=>tally[d.key]===maxVotes&&maxVotes>0);
  const canOvertake=k=>tally[k]+remaining>maxVotes;
  const allDone=totalVoted===TOTAL;
  const singleLeader=leaders.length===1;
  const leaderUncatchable=singleLeader&&DATES.filter(d=>d.key!==leaders[0].key).every(d=>!canOvertake(d.key));
  const winner=(allDone&&singleLeader)||leaderUncatchable?leaders[0]:null;

  const handleConfirm=async()=>{
    if(!name||!selected||confirming)return;
    setConfirming(true);
    const ok=await saveVote(name,selected);
    setConfirming(false);
    if(ok){setShowConfetti(true);setTimeout(()=>{setShowConfetti(false);setScreen("contact");},3000);}
  };

  const ctaBlock=(
    <div style={S.cta}><p style={S.ctaTxt}>🦁 <strong>Every single one of us matters.</strong> This meeting only works if all {TOTAL} grandchildren are in the room. No proxies, no excuses — we need <em>your</em> voice and <em>your</em> presence.</p></div>
  );

  if(loading)return(
    <div style={S.page}><div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",paddingTop:"35vh"}}>
      <div style={{width:40,height:40,borderRadius:"50%",border:"4px solid rgba(255,255,255,0.2)",borderTopColor:"#fff",animation:"spin .8s linear infinite",marginBottom:16}}/>
      <p style={{color:"rgba(255,255,255,.7)",fontSize:17}}>Loading…</p>
    </div></div>
  );

  /* ═══ LANDING ═══ */
  if(screen==="landing")return(
    <div style={S.page}><div style={S.card}>
      <Header animate/>
      <div style={S.divider}/>
      <p style={S.intro}><strong>Bataung!</strong> Please select the date that works best for you. The majority date will be the confirmed meeting date, <em>binding for all</em>.</p>
      {ctaBlock}
      <p style={S.highlight}>{totalVoted} of {TOTAL} have voted so far</p>
      <button style={S.btn} onClick={()=>setScreen("vote")}>Cast My Vote</button>
      <button style={S.ghost} onClick={()=>setScreen("results")}>View Results</button>
    <NavBar screen={screen} setScreen={setScreen}/></div></div>
  );

  /* ═══ VOTE ═══ */
  if(screen==="vote")return(
    <div style={S.page}><div style={{...S.card,position:"relative",overflow:"hidden"}}>
      {showConfetti&&<Confetti/>}
      <button style={S.back} onClick={()=>setScreen("landing")}>← Back</button>
      <h2 style={S.h2}>Who are you?</h2>
      <select style={S.sel} value={name} onChange={e=>{setName(e.target.value);setSelected("");}}>
        <option value="">— Select your name —</option>
        {MEMBERS.map(n=><option key={n} value={n} disabled={!!votes[n]}>{n}{votes[n]?" ✓ voted":""}</option>)}
      </select>
      {alreadyVoted&&(<div style={S.info}><p style={S.infoTxt}>✅ <strong>{name}</strong>, you already voted for <strong>{DATES.find(d=>d.key===votes[name])?.label}</strong>.</p><button style={S.ghost} onClick={()=>setScreen("results")}>View Results →</button></div>)}
      {name&&!alreadyVoted&&<>
        <h2 style={{...S.h2,marginTop:24}}>Pick your date</h2>
        {DATES.map(d=>(<button key={d.key} style={{...S.dateBtn,...(selected===d.key?S.dateSel:{})}} onClick={()=>setSelected(d.key)}><span style={S.dateTag}>Option {d.key}</span><span style={S.dateFull}>{d.full}</span>{selected===d.key&&<span style={S.chk}>✓</span>}</button>))}
        {selected&&!showConfetti&&(<button style={{...S.btn,marginTop:18,opacity:confirming?.55:1}} onClick={handleConfirm} disabled={confirming}>{confirming?"Submitting…":`Confirm: ${DATES.find(d=>d.key===selected)?.label}`}</button>)}
        {showConfetti&&(<div style={{...S.okBanner,position:"relative",zIndex:20}}><p style={{fontSize:36,margin:0}}>🎉</p><p style={S.okTitle}>Vote recorded! Thank you, {name}.</p><p style={S.okSub}>Redirecting to update your contact details…</p></div>)}
        <p style={S.warning}>⚠️ <strong>Your vote is final and cannot be changed.</strong></p>
      </>}
      {ctaBlock}
    <NavBar screen={screen} setScreen={setScreen}/></div></div>
  );

  /* ═══ CONTACT ═══ */
  if(screen==="contact")return(
    <div style={S.page}><div style={S.card}>
      <Header compact animate/>
      <div style={S.divider}/>
      <h2 style={{...S.h2,textAlign:"center",marginBottom:6}}>Update your details</h2>
      <p style={{fontSize:16,color:"#5a8a8a",textAlign:"center",margin:"0 0 20px",lineHeight:1.5}}><strong>{name}</strong>, please share your latest email and phone number so the family can stay connected.</p>
      {!contactSaved?<>
        <label style={S.label}>Email address</label>
        <input type="email" style={S.input} placeholder="e.g. puleng@gmail.com" value={email} onChange={e=>setEmail(e.target.value)}/>
        <label style={{...S.label,marginTop:14}}>Phone number</label>
        <input type="tel" style={S.input} placeholder="e.g. 072 123 4567" value={phone} onChange={e=>setPhone(e.target.value)}/>
        <button style={{...S.btn,marginTop:22,opacity:(!email&&!phone)||savingContact?.5:1}} onClick={saveContact} disabled={(!email&&!phone)||savingContact}>{savingContact?"Saving…":"Save my details"}</button>
        <button style={{...S.ghost,marginTop:8}} onClick={()=>setScreen("results")}>Skip for now →</button>
      </>:(<div style={S.okBanner}><p style={{fontSize:32,margin:0}}>✅</p><p style={S.okTitle}>Details saved! Thank you.</p></div>)}
    <NavBar screen={screen} setScreen={setScreen}/></div></div>
  );

  /* ═══ FAMILY ═══ */
  if(screen==="members"){const ml=MEMBERS_FAMILY_PAGE;return(
    <div style={S.page}><div style={S.card}>
      <button style={S.back} onClick={()=>setScreen("landing")}>← Back</button>
      <Header compact animate/>
      <div style={S.divider}/>
      <h2 style={{...S.h2,textAlign:"center",marginBottom:4}}>Our Family</h2>
      <p style={{fontSize:16,color:"#5a8a8a",textAlign:"center",margin:"0 0 20px",lineHeight:1.5}}>All <strong>{TOTAL}</strong> members of the Moloantoa G21</p>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {ml.map((n,i)=>{const ini=n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();const hv=!!votes[n];const ct=contacts[n];const hues=["#0d3b66","#1a6b3c","#14506b","#2a9d8f","#5a3d8a","#8a3d5a","#3d6b8a","#6b3d1a","#1a5276"];return(
          <div key={n+i} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:"#fff",border:"1.5px solid #e0ece8",borderRadius:14}}>
            <div style={{width:48,height:48,borderRadius:"50%",flexShrink:0,background:hues[i%hues.length],display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:17,fontWeight:700,fontFamily:"'DM Sans',sans-serif"}}>{ini}</div>
            <div style={{flex:1,minWidth:0}}>
              <p style={{fontSize:17,fontWeight:600,color:"#0d3b66",margin:"0 0 2px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{n}</p>
              {ct&&(ct.email||ct.phone)&&<p style={{fontSize:13,color:"#5a8a8a",margin:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ct.email}{ct.email&&ct.phone&&" · "}{ct.phone}</p>}
            </div>
            {hv&&<span style={{fontSize:13,fontWeight:600,color:"#1a6b3c",background:"#d6f5e8",padding:"4px 10px",borderRadius:20,flexShrink:0}}>Voted</span>}
          </div>
        );})}
      </div>
      <div style={{marginTop:20,padding:"14px 16px",background:"linear-gradient(135deg,#e8f4f0,#e0eef8)",borderRadius:12,textAlign:"center"}}><p style={{fontSize:15,color:"#1a3a4a",margin:0}}><strong>{totalVoted}</strong> of <strong>{TOTAL}</strong> have voted · <strong>{Object.keys(contacts).length}</strong> contacts updated</p></div>
    <NavBar screen={screen} setScreen={setScreen}/></div></div>
  );}

  /* ═══ RESULTS ═══ */
  if(screen==="results")return(
    <div style={S.page}><div style={S.card}>
      <button style={S.back} onClick={()=>setScreen("landing")}>← Back</button>
      <Header compact/>
      <div style={S.divider}/>
      <p style={S.meta}><strong>{totalVoted}</strong> of <strong>{TOTAL}</strong> votes cast</p>
      <div style={S.progTrack}><div style={{...S.progFill,width:`${(totalVoted/TOTAL)*100}%`}}/></div>
      {winner&&(<div style={S.win}><div style={{fontSize:42,marginBottom:4}}>🏆</div><h3 style={S.winDate}>{winner.full}</h3><p style={S.winBody}>This is our confirmed meeting date.<br/><strong>All are committed.</strong></p><div style={S.winCta}><p style={S.winCtaTxt}>🦁 All {TOTAL} family members are expected to attend — no exceptions. Our strength is in our unity.</p></div></div>)}
      <div style={{marginBottom:20}}>
        {DATES.map(d=>{const c=tally[d.key],pct=(c/TOTAL)*100,isW=winner&&winner.key===d.key;return(
          <div key={d.key} style={{marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={S.barLbl}>{d.label}</span><span style={S.barCnt}>{c} vote{c!==1?"s":""}</span></div>
            <div style={S.barTrack}><div style={{height:"100%",borderRadius:8,transition:"width .6s ease",width:`${pct}%`,background:isW?"linear-gradient(90deg,#0d3b66,#1a6b3c)":"linear-gradient(90deg,#1a5276,#2a9d8f)"}}/></div>
          </div>
        );})}
      </div>
      {notVoted.length>0&&<div style={{marginBottom:14}}><h4 style={S.chipH}>Still waiting ({notVoted.length})</h4><div style={S.chipW}>{notVoted.map((n,i)=><span key={n+i} style={S.chipP}>{n}</span>)}</div></div>}
      {voted.length>0&&<div style={{marginBottom:14}}><h4 style={{...S.chipH,color:"#1a6b3c"}}>Voted ({voted.length})</h4><div style={S.chipW}>{voted.map((n,i)=><span key={n+i} style={S.chipD}>{n}</span>)}</div></div>}
      {!alreadyVoted&&<button style={{...S.btn,marginTop:14}} onClick={()=>setScreen("vote")}>Cast My Vote</button>}
      <p style={S.note}>Results update in real time.</p>
    <NavBar screen={screen} setScreen={setScreen}/></div></div>
  );

  return null;
}

const S={
  page:{minHeight:"100dvh",background:"linear-gradient(160deg,#0d3b66 0%,#115a48 50%,#1a6b3c 100%)",display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"env(safe-area-inset-top,12px) 10px calc(env(safe-area-inset-bottom,12px) + 20px)",fontFamily:"'DM Sans','Helvetica Neue',Helvetica,Arial,sans-serif",boxSizing:"border-box",WebkitTextSizeAdjust:"100%"},
  card:{width:"100%",maxWidth:460,background:"rgba(255,255,255,.97)",borderRadius:22,padding:"30px 20px 26px",boxShadow:"0 8px 48px rgba(0,0,0,.22),0 1px 4px rgba(0,0,0,.08)",overflowWrap:"break-word",wordBreak:"break-word"},
  divider:{width:50,height:3,background:"linear-gradient(90deg,#0d3b66,#2a9d8f,#1a6b3c)",borderRadius:2,margin:"0 auto 16px"},
  intro:{fontSize:18,lineHeight:1.65,color:"#253d4e",textAlign:"center",margin:"0 0 14px"},
  highlight:{fontSize:17,fontWeight:700,color:"#0d3b66",textAlign:"center",margin:"0 0 20px",background:"linear-gradient(135deg,#e8f4f0,#e0eef8)",padding:"10px 14px",borderRadius:10},
  meta:{fontSize:17,color:"#3a6070",margin:"0 0 8px"},
  cta:{background:"linear-gradient(135deg,#e8f4f0,#e0eef8)",border:"1.5px solid #c4ddd8",borderRadius:14,padding:"14px 16px",textAlign:"center",marginTop:16,marginBottom:6},
  ctaTxt:{fontSize:15,lineHeight:1.6,color:"#1a3a4a",margin:0},
  btn:{display:"block",width:"100%",padding:"18px 20px",minHeight:56,fontSize:19,fontWeight:700,fontFamily:"'DM Sans',sans-serif",color:"#fff",background:"linear-gradient(135deg,#0d3b66,#1a6b3c)",border:"none",borderRadius:14,cursor:"pointer",boxShadow:"0 4px 16px rgba(13,59,102,.28)",WebkitTapHighlightColor:"transparent"},
  ghost:{display:"block",width:"100%",padding:"16px 20px",minHeight:52,fontSize:17,fontWeight:600,fontFamily:"'DM Sans',sans-serif",color:"#1a5276",background:"transparent",border:"2px solid #c4ddd8",borderRadius:14,cursor:"pointer",marginTop:10,WebkitTapHighlightColor:"transparent"},
  back:{background:"none",border:"none",color:"#2a9d8f",fontSize:17,fontWeight:600,cursor:"pointer",padding:"0 0 14px",fontFamily:"'DM Sans',sans-serif",minHeight:48,display:"flex",alignItems:"center",WebkitTapHighlightColor:"transparent"},
  h2:{fontSize:21,fontWeight:700,color:"#0d3b66",margin:"0 0 12px"},
  sel:{display:"block",width:"100%",padding:"16px",minHeight:56,fontSize:18,fontFamily:"'DM Sans',sans-serif",border:"2px solid #c4ddd8",borderRadius:12,background:"#fff",color:"#1a3a4a",appearance:"auto",cursor:"pointer",boxSizing:"border-box"},
  info:{marginTop:18,padding:"18px",background:"linear-gradient(135deg,#d6f5e8,#dceef8)",borderRadius:14,textAlign:"center"},
  infoTxt:{fontSize:17,color:"#14506b",margin:"0 0 12px"},
  dateBtn:{display:"flex",flexDirection:"column",alignItems:"flex-start",width:"100%",padding:"18px 20px",marginBottom:10,minHeight:68,fontFamily:"'DM Sans',sans-serif",color:"#1a3a4a",background:"#fff",border:"2px solid #d5e5e0",borderRadius:14,cursor:"pointer",position:"relative",textAlign:"left",transition:"border-color .15s,background .15s,box-shadow .15s",boxSizing:"border-box",WebkitTapHighlightColor:"transparent"},
  dateSel:{borderColor:"#1a6b3c",background:"linear-gradient(135deg,#edf8f3,#e8f0fa)",boxShadow:"0 0 0 3px rgba(26,107,60,.12)"},
  dateTag:{fontSize:13,fontWeight:700,textTransform:"uppercase",letterSpacing:"2px",color:"#2a9d8f",marginBottom:3},
  dateFull:{fontSize:19,fontWeight:600,color:"#0d3b66"},
  chk:{position:"absolute",right:18,top:"50%",transform:"translateY(-50%)",fontSize:24,color:"#1a6b3c",fontWeight:800},
  warning:{fontSize:16,color:"#b85a30",textAlign:"center",marginTop:16,lineHeight:1.5,fontWeight:600,background:"#fff8f0",padding:"10px 14px",borderRadius:10,border:"1.5px solid #f0d4b8"},
  okBanner:{marginTop:18,padding:"22px",background:"linear-gradient(135deg,#d6f5e8,#dceef8)",borderRadius:14,textAlign:"center"},
  okTitle:{fontSize:19,fontWeight:700,color:"#0d3b66",margin:"8px 0 0"},
  okSub:{fontSize:15,color:"#1a5276",margin:"8px 0 0",lineHeight:1.55},
  progTrack:{width:"100%",height:8,background:"#e0ece8",borderRadius:4,overflow:"hidden",marginBottom:20},
  progFill:{height:"100%",background:"linear-gradient(90deg,#0d3b66,#2a9d8f,#1a6b3c)",borderRadius:4,transition:"width .5s ease"},
  win:{padding:"26px 18px 20px",background:"linear-gradient(135deg,#0d3b66,#14506b,#1a6b3c)",borderRadius:18,textAlign:"center",marginBottom:22,boxShadow:"0 4px 24px rgba(13,59,102,.25)"},
  winDate:{fontFamily:"'Outfit','DM Sans',sans-serif",fontSize:23,fontWeight:800,color:"#fff",margin:"0 0 6px"},
  winBody:{fontSize:17,color:"#c8e6dc",margin:0,lineHeight:1.6},
  winCta:{marginTop:12,padding:"14px",background:"rgba(255,255,255,.1)",borderRadius:12,borderTop:"1px solid rgba(255,255,255,.12)"},
  winCtaTxt:{fontSize:15,color:"#d6f5e8",margin:0,lineHeight:1.6},
  barLbl:{fontSize:17,fontWeight:600,color:"#0d3b66"},
  barCnt:{fontSize:15,fontWeight:500,color:"#7a9a9a"},
  barTrack:{width:"100%",height:30,background:"#e8f0ee",borderRadius:8,overflow:"hidden"},
  chipH:{fontSize:14,fontWeight:700,color:"#608a8a",margin:"0 0 8px",textTransform:"uppercase",letterSpacing:"1px"},
  chipW:{display:"flex",flexWrap:"wrap",gap:8},
  chipP:{display:"inline-block",padding:"8px 14px",fontSize:14,fontWeight:600,background:"#eaf1f5",color:"#1a5276",borderRadius:20},
  chipD:{display:"inline-block",padding:"8px 14px",fontSize:14,fontWeight:600,background:"#d6f5e8",color:"#145a3a",borderRadius:20},
  note:{fontSize:14,color:"#a0b8b8",textAlign:"center",marginTop:14},
  label:{display:"block",fontSize:15,fontWeight:600,color:"#0d3b66",margin:"0 0 6px"},
  input:{display:"block",width:"100%",padding:"16px",fontSize:18,fontFamily:"'DM Sans',sans-serif",border:"2px solid #c4ddd8",borderRadius:12,background:"#fff",color:"#1a3a4a",boxSizing:"border-box",outline:"none"},
};
