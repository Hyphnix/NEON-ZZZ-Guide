import { useMemo, useState } from 'react';
import { Search, Zap, BookOpen, Gift, Swords, ChevronRight, Sparkles, Map, Radio, ArrowUpRight, CheckCircle2, Coins, CalendarDays, Shield, Target, Gauge, ClipboardList } from 'lucide-react';

const missions = [
 { title:'Go speak to Shifu', chapter:'Chapter 1 · The Hare and the Proxy', level:5, type:'Story objective', detail:'Return to the training area and speak with Shifu. If the marker is not visible, open the active commission or navigation screen and track the currently selected main commission.' },
 { title:'Meet Anby at the video store', chapter:'Prologue · Business x Strangeness x Justness', level:1, type:'Story objective', detail:'Return to Random Play and look for Anby. Check the map marker if the character is not immediately inside the shop.' },
 { title:'Investigate the abandoned metro', chapter:'Chapter 1 · Cat’s Lost & Found', level:8, type:'Hollow investigation', detail:'Track the active commission, enter the marked area and follow the on-screen objective prompts. Read any objective update before leaving the area.' },
 { title:'Talk to Wise at Random Play', chapter:'Prologue · The Hare and the Proxy', level:1, type:'Story objective', detail:'Return to Random Play and speak with Wise. If the interaction is unavailable, check the time-of-day prompt and current commission tracker.' },
 { title:'Complete the Combat Simulation tutorial', chapter:'Chapter 1 · Cat’s Lost & Found', level:5, type:'Combat tutorial', detail:'Visit the HIA Club and select the introductory Combat Simulation stage. Follow the tutorial prompts to learn the basic combat controls.' },
 { title:'Speak with Belle', chapter:'Chapter 1 Intermission', level:20, type:'Story objective', detail:'Find Belle at the location indicated by the active story marker. Track the main commission first if several errands are active.' },
 { title:'Visit the HIA Club', chapter:'Prologue · The Hare and the Proxy', level:5, type:'Unlock guide', detail:'Use the city navigation/map to travel to the HIA Club. Interact with the staff or terminal to access Combat Simulation when it is unlocked.' }
];

const nav = [['Overview',Radio],['Story & missions',BookOpen],['Polychromes',Gift],['Events & rewards',CalendarDays],['Agents & W-Engines',Zap],['Combat',Swords]];

const guides = {
 'Polychromes': {
  kicker:'CURRENCY FIELD GUIDE', intro:'Polychromes are the premium currency used to obtain Signal Search pulls. Treat them as a limited resource: know where rewards come from, collect time-limited rewards before they expire, and decide which banner matters most to you.',
  sections:[
   {title:'Reliable ways to earn them',icon:Coins,items:[
    ['Daily Errands','Complete the daily activity requirements and claim the reward from the relevant menu. Make this a regular check-in.'],
    ['Events','Open the Events menu and review every event’s unlock conditions, end date and reward list. Some rewards require multiple days or stages.'],
    ['Main story and commissions','Progress through story chapters, agent stories and commissions. Check the first-clear and commission reward previews before starting.'],
    ['Exploration and achievements','Look for unclaimed exploration objectives, achievements, tutorials and one-time challenge rewards. These are easy to overlook.'],
    ['Shiyu Defense and other recurring modes','Check the current season, reset timer and score-based reward tiers. Only count rewards you can actually claim at your current progress.']
   ]},
   {title:'A simple weekly routine',icon:ClipboardList,items:[
    ['At login','Check Events, claim completed Daily Errands and review mail for unclaimed rewards.'],
    ['Before the weekly reset','Check weekly challenge modes and any remaining limited-time tasks.'],
    ['Before an event ends','Open its reward page and finish any milestones you still want. Do not assume opening an event automatically claims its rewards.']
   ]},
   {title:'Plan your pulls',icon:Target,items:[
    ['Choose a priority','Decide which limited Agent or W-Engine you want before spending. Avoid splitting a small savings pool across several banners.'],
    ['Check the banner details','Read the in-game banner rules, featured items, guarantee rules and remaining time. Rules can differ between banner types.'],
    ['Keep a reserve','If you are saving for a future release, set aside your Polychromes and avoid impulse pulls.'],
    ['Use the right currency','Check whether a banner uses encrypted or original Master Tapes before converting or spending anything.']
   ]}
  ],
  note:'Reward amounts and availability change by version and event. The in-game reward preview and official version notices are the source of truth; this guide intentionally does not promise fixed totals.'
 },
 'Agents & W-Engines': {
  kicker:'BUILD WORKSHOP', intro:'A useful build starts with the Agent’s role and kit. Build around what their abilities reward, then improve the most important stats instead of chasing a single universal setup.',
  sections:[
   {title:'Build an Agent in this order',icon:Zap,items:[
    ['Understand the role','Identify whether the Agent is an Attack, Stun, Anomaly, Support, Defense or other specialty. Check their abilities and recommended team function.'],
    ['Level and promotion','Raise the Agent to a level that fits your current content, then promote when the required materials and level cap allow it.'],
    ['Upgrade key skills','Prioritize the abilities that contribute most to the Agent’s job. Damage dealers often value their main damage sources; Stun and Support Agents value the skills that enable the team.'],
    ['Equip Drive Discs','Use set effects that support the Agent’s role. Then look at main stats and substats; a good set with useful stats is better than forcing a set bonus that does not help.'],
    ['Tune the W-Engine','Choose an Engine whose effect and stats benefit the Agent. A matching specialty can help activate its effect, but compare the actual effect text before investing.']
   ]},
   {title:'Team-building checklist',icon:Shield,items:[
    ['Give each slot a job','Build a team with a clear damage plan: a main damage source, an enabler such as Stun or Support, and a teammate who complements the strategy.'],
    ['Read ability synergies','Look for faction, attribute, role and ability interactions. Use the Agent’s Core Skill and additional ability descriptions to confirm conditions.'],
    ['Avoid three competing carries','A team usually works better when one Agent is the main on-field damage focus and the others help create openings or improve damage.'],
    ['Test before spending','Try the team in a low-pressure stage. Check energy, rotations, survivability and whether the intended buffs actually activate.']
   ]},
   {title:'Upgrade materials without waste',icon:ClipboardList,items:[
    ['Set a short roster goal','Pick one team to improve first instead of spreading materials across every Agent.'],
    ['Check the material preview','Use the Agent and W-Engine upgrade screens to see exact requirements and where each material is obtained.'],
    ['Compare before dismantling','Review Drive Disc stats and set effects before using a disc as upgrade material. Lock pieces you may want to keep.']
   ]}
  ],
  note:'There is no single best build for every account. Agent kits, balance updates and available roster change recommendations; always read the current in-game ability and equipment descriptions.'
 },
 'Combat': {
  kicker:'FIELD MANUAL', intro:'Zenless Zone Zero combat rewards awareness and timing. Learn enemy tells, switch deliberately, and use each Agent’s specialty to create safe openings for your damage dealer.',
  sections:[
   {title:'Core combat fundamentals',icon:Target,items:[
    ['Watch enemy animations','Learn the difference between an approaching attack and a recovery window. Move or dodge based on the tell, not only on the enemy’s position.'],
    ['Use Perfect Dodges','Time a dodge as an attack is about to connect to trigger the appropriate dodge response. Follow the prompt and use the opening to reposition or counter.'],
    ['Build Daze and trigger Stuns','Stun-focused attacks help fill an enemy’s Daze gauge. When the enemy is Stunned, use the opening to deal damage and execute your team’s planned sequence.'],
    ['Use Chain Attacks','When the game offers a Chain Attack prompt, choose the teammate whose entry best supports your planned damage sequence.'],
    ['Manage energy and EX Special Attacks','Watch the energy gauge and use EX Special Attacks when they meaningfully contribute to damage, Daze or team setup.']
   ]},
   {title:'A simple team rotation',icon:Gauge,items:[
    ['Start with your enabler','Use a Stun or Support Agent to build Daze, apply a useful effect or create the conditions your main damage dealer needs.'],
    ['Create the opening','Respond to enemy attacks, build Daze and trigger the Stun/Chain Attack sequence when available.'],
    ['Bring in your damage dealer','Use the strongest available window for the Agent who benefits most from the opening.'],
    ['Reset and repeat','Return to your enabler when the opening ends. Avoid leaving your main damage dealer on field when another Agent can set up a better opportunity.']
   ]},
   {title:'When a fight feels difficult',icon:Shield,items:[
    ['Check the recommended level','A large level gap can make a stage harder. Improve your main team before repeatedly retrying.'],
    ['Read the enemy details','Check attribute weaknesses, resistances and stage conditions. Adjust your team to the encounter rather than using one lineup everywhere.'],
    ['Improve survivability','Learn attack patterns, dodge more consistently and consider a defensive or supportive teammate if you are being interrupted.'],
    ['Review the objective','Some stages reward a specific mechanic or completion condition. Read the stage rules before changing your build.']
   ]}
  ],
  note:'Controls and prompts can vary by platform and encounter. Follow the on-screen tutorial prompts for your current device.'
 }
};

const eventGuide = [
 ['Check the event unlock requirement','Open the event page and read the Inter-Knot level, story chapter and prerequisite commission requirements.'],
 ['Check the event schedule','Note the start and end time shown in-game. Some events have separate stages or reward-claim deadlines.'],
 ['Prioritize limited rewards','Complete the activities that award the event-exclusive items and premium currency before spending time on repeatable tasks.'],
 ['Claim each reward','Return to the event page after completing milestones and manually claim rewards where required.'],
 ['Review permanent content','Some event content may remain available in a permanent or rerun format, while its limited rewards may not. Check the event notice.']
];

function GuidePage({page}) {
 const data=guides[page];
 if(!data) return <section className="page-content"><div className="eyebrow">NEON DATABASE</div><h1>{page}</h1><p className="page-lead">Choose a guide from the directory.</p></section>;
 return <section className="page-content"><div className="eyebrow">NEON DATABASE / {data.kicker}</div><h1>{page}</h1><p className="page-lead guide-intro">{data.intro}</p><div className="guide-sections">{data.sections.map((s,i)=><article className="guide-panel glass" key={s.title}><div className="guide-panel-head"><span className="topic-icon"><s.icon size={19}/></span><div><div className="eyebrow">FIELD NOTES 0{i+1}</div><h2>{s.title}</h2></div></div><div className="guide-steps">{s.items.map(([title,body],j)=><div className="guide-step" key={title}><span className="step-number">{String(j+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></article>)}</div><p className="guide-note"><Sparkles size={15}/>{data.note}</p></section>;
}

export default function App(){
 const [level,setLevel]=useState('20'); const [story,setStory]=useState('Chapter 1 Intermission'); const [query,setQuery]=useState(''); const [active,setActive]=useState('Overview'); const [chosen,setChosen]=useState(null);
 const suggestions=useMemo(()=>query.trim()?missions.filter(m=>(m.title+' '+m.chapter+' '+m.type).toLowerCase().includes(query.toLowerCase())).slice(0,6):[],[query]);
 const selectMission=m=>{setQuery(m.title);setChosen(m);setActive('Story & missions');};
 const changePage=n=>{setActive(n);setChosen(null);};
 return <div className="shell"><aside className="sidebar"><a className="brand" href="#" onClick={e=>{e.preventDefault();changePage('Overview')}}><span className="brand-mark">N</span><span>NEON<small>PROXY NETWORK</small></span></a><div className="side-label">YOUR SPACE</div>{nav.map(([n,I])=><button key={n} className={'nav-item '+(active===n?'selected':'')} onClick={()=>changePage(n)}><I size={17}/>{n}{active===n&&<span className="nav-dot"/>}</button>)}<div className="side-bottom"><div className="signal"><span className="pulse"/>SYSTEM ONLINE</div><p>Unofficial fan-made guide<br/>Not affiliated with HoYoverse.</p></div></aside>
 <main className="main"><header className="topbar"><div className="crumb">NEW ERIDU <ChevronRight size={13}/> PROXY DATABASE</div><div className="top-right"><span className="version">ZZZ COMPANION</span><span className="avatar">P</span></div></header>
 {active==='Overview'?<><section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> YOUR NEW ERIDU FIELD GUIDE</div><h1>Make every move<br/> <em>count, Proxy.</em></h1><p>Your missions, builds and rewards — one signal away.</p><div className="hero-search"><Search size={19}/><input value={query} onChange={e=>{setQuery(e.target.value);setChosen(null)}} onKeyDown={e=>e.key==='Enter'&&suggestions[0]&&selectMission(suggestions[0])} placeholder="Search an exact objective, e.g. Go speak to Shifu…"/>{query&&<button onClick={()=>setQuery('')}>CLEAR</button>}{suggestions.length>0&&<div className="suggestions">{suggestions.map(m=><button key={m.title} onClick={()=>selectMission(m)}><span className="suggest-icon"><Map size={16}/></span><span><b>{m.title}</b><small>{m.chapter} · {m.type}</small></span><ChevronRight size={16}/></button>)}</div>}</div><div className="search-hint">TRY: “Talk to Belle” · “HIA Club” · “abandoned metro”</div></div><div className="hero-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="core"><span>NEON</span><b>Proxy<br/>signal</b><small>CONNECTED</small></div><div className="float-tag tag-one">01 / EXPLORE</div><div className="float-tag tag-two">NEW ERIDU · 24/7</div></div></section>
 <section className="profile glass"><div><div className="eyebrow">PERSONALIZE YOUR INTEL</div><h2>Your Proxy profile</h2><p>Set your progress to see relevant unlocks and event requirements.</p></div><div className="profile-fields"><label>INTER-KNOT LEVEL<select value={level} onChange={e=>setLevel(e.target.value)}>{[5,10,15,20,25,30,35,40,45,50,55,60].map(n=><option key={n} value={n}>Level {n}</option>)}</select></label><label>STORY PROGRESS<select value={story} onChange={e=>setStory(e.target.value)}>{['Prologue','Chapter 1','Chapter 1 Intermission','Chapter 2','Chapter 3','Chapter 4','Caught in a Strange Alley'].map(n=><option key={n}>{n}</option>)}</select></label></div></section>
 <section className="section"><div className="section-head"><div><div className="eyebrow">INTEL DIRECTORY</div><h2>What are we looking for?</h2></div><span className="muted">05 CATEGORIES</span></div><div className="topic-grid">{[['Story & missions','Exact objectives, routes and unlock requirements',BookOpen,'GUIDES'],['Polychromes','Ways to earn pulls and plan ahead',Gift,'REWARDS'],['Agents & W-Engines','Build advice, teams and upgrade priorities',Zap,'LOADOUTS'],['Combat','Dodges, Daze, Stuns and team rotations',Swords,'COMBAT'],['Events & rewards','Event checklists and limited-time rewards',CalendarDays,'EVENTS']].map(([name,desc,I,tag])=><button className="topic glass" key={name} onClick={()=>changePage(name)}><div className="topic-top"><span className="topic-icon"><I size={20}/></span><span className="topic-tag">{tag}</span></div><h3>{name}</h3><p>{desc}</p><span className="topic-arrow"><ArrowUpRight size={17}/></span></button>)}</div></section>
 <section className="section"><div className="section-head"><div><div className="eyebrow">QUICK START</div><h2>Make progress count</h2></div></div><div className="quick-grid"><div className="quick-card glass"><CheckCircle2/><b>Claim your routine rewards</b><p>Check Daily Errands, mail and weekly activities.</p></div><div className="quick-card glass"><CalendarDays/><b>Review event deadlines</b><p>Finish limited milestones and claim rewards before they expire.</p></div><div className="quick-card glass"><Target/><b>Focus one team</b><p>Build one dependable squad before spreading upgrade materials.</p></div></div></section></>:active==='Story & missions'?<section className="page-content"><div className="eyebrow">NEON DATABASE / MISSION TRACKER</div><h1>Story & missions</h1><p className="page-lead">Search by the exact task on your screen. These are starter examples; the in-game commission tracker is authoritative.</p><div className="hero-search page-search"><Search size={18}/><input value={query} onChange={e=>{setQuery(e.target.value);setChosen(null)}} placeholder="Type an objective, character or location…"/>{query&&<button onClick={()=>{setQuery('');setChosen(null)}}>CLEAR</button>}{suggestions.length>0&&<div className="suggestions">{suggestions.map(m=><button key={m.title} onClick={()=>selectMission(m)}><span><b>{m.title}</b><small>{m.chapter}</small></span><ChevronRight size={16}/></button>)}</div>}</div>{chosen?<div className="detail-card glass"><div className="eyebrow">MISSION TARGET · {chosen.type.toUpperCase()}</div><h2>{chosen.title}</h2><p>{chosen.chapter}</p><div className="detail-step"><b>What to do</b><p>{chosen.detail}</p></div><span className="muted">Suggested unlock level: IK {chosen.level}+ · check the in-game tracker for current requirements.</span></div>:<div className="mission-list">{missions.filter(m=>!query||suggestions.includes(m)).map(m=><button key={m.title} className="mission-row glass" onClick={()=>selectMission(m)}><span><b>{m.title}</b><small>{m.chapter}</small></span><span className="muted">IK {m.level}+ <ChevronRight size={15}/></span></button>)}</div>}</section>:active==='Events & rewards'?<section className="page-content"><div className="eyebrow">NEON DATABASE / EVENT CHECKLIST</div><h1>Events & rewards</h1><p className="page-lead">A practical way to avoid missing limited rewards. NEON does not invent a live event calendar: dates and eligibility are shown in your in-game Events menu.</p><div className="detail-card glass event-callout"><CalendarDays/><h2>Before you start an event</h2><p>Check the event page for its opening date, deadline, Inter-Knot requirement, story prerequisite and reward-claim rules.</p></div><div className="guide-panel glass"><div className="guide-steps">{eventGuide.map(([title,body],i)=><div className="guide-step" key={title}><span className="step-number">{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></div><p className="guide-note"><Sparkles size={15}/>Event requirements, rewards and schedules can change each version and may differ by server. Confirm them in-game.</p></section>:<GuidePage page={active}/>}
 <footer><span>NEON <i>×</i> NEW ERIDU PROXY NETWORK</span><span>FAN-MADE · VERIFY DETAILS IN-GAME</span></footer></main></div>
}
