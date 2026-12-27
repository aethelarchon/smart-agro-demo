"use client";
import {useState} from "react";
const P=[
[1,"ফলনরাজ - ব্রি হাইব্রিড ধান ৮","Falonraj BRRI Hybrid Dhan 8","চিকন ও উচ্চফলনশীল, ASE Technology","1 kg",450,"rice","🌾"],
[2,"স্মার্ট হাইব্রিড টমেটো বীজ","F1 Hybrid Tomato Seed","অধিক ফলনশীল ও ভাইরাস সহনশীল","10 gm",280,"veg","🍅"],
[3,"স্মার্ট হাইব্রিড মরিচ বীজ","Super Hot Hybrid Chili","বারোমাসি ও ঝাল","10 gm",240,"veg","🌶️"],
[4,"করলা ও শসা বীজ কম্বো","Bitter Gourd & Cucumber","হাইব্রিড কম্বো প্যাক","20 gm",320,"veg","🥒"],
[5,"স্মার্ট হাইব্রিড ভুট্টা বীজ","High-Yield Hybrid Maize","উচ্চ ফলনশীল","1 kg",520,"maize","🌽"],
[6,"স্মার্ট ভার্মি কম্পোস্ট সার","100% Pure Vermicompost","মাটির স্বাস্থ্যের জন্য জৈব সার","5 kg",180,"care","🪱"],
[7,"স্মার্ট নিম অয়েল বালাইনাশক","Organic Neem Bio-Pesticide","জৈব বালাই দমন","250 ml",220,"care","🌿"],
[8,"মাইক্রোনিউট্রিয়েন্ট ও চিলেটেড জিঙ্ক","Crop Micronutrient & Zinc","ফসলের অনুপুষ্টি","500 gm",260,"care","🧪"]
].map(([id,bn,en,note,size,price,cat,icon])=>({id,bn,en,note,size,price,cat,icon}));
const TABS=[["all","সব পণ্য"],["rice","হাইব্রিড ধান বীজ"],["veg","সবজি বীজ"],["care","জৈব সার ও বালাইনাশক"]];
const Q=[
["ফলনরাজ ব্রি হাইব্রিড ধান ৮-এর বৈশিষ্ট্য কী?","ফলনরাজ চিকন দানার উচ্চফলনশীল হাইব্রিড ধান, ASE Technology সমৃদ্ধ। বপনের সময় ও পরিচর্যা জানতে আমাদের ফোন করুন: 01715-967598।",[1]],
["ধানের পাতা লাল বা মাজরা পোকা হলে কী করব?","পাতা লাল হওয়ার কারণ রোগ, পোকা বা পুষ্টির অভাব হতে পারে, তাই আগে শনাক্ত করা জরুরি। মাজরা পোকার জন্য ডিমের গাদা তুলে নষ্ট করুন, ক্ষেতে ডাল পুঁতে পাখি বসার ব্যবস্থা করুন। আক্রমণ বেশি হলে শুধু নিম অয়েল যথেষ্ট নাও হতে পারে; উপজেলা কৃষি অফিস বা কৃষি কল সেন্টার 16123-এ পরামর্শ নিন।",[7,8]],
["সবজি ও ছাদবাগানের জন্য কোন বীজ ও সার ভালো?","ছাদবাগানে টমেটো, মরিচ, করলা ও শসা ভালো হয়। টবে ভালো নিষ্কাশন রাখুন এবং মাটির সাথে ভার্মি কম্পোস্ট মেশান।",[2,3,4,6]]
];
const answer=t=>/ফলনরাজ|ধান ৮|ব্রি/.test(t)?Q[0]:/পোকা|মাজরা|পাতা|রোগ/.test(t)?Q[1]:/সবজি|ছাদ|টমেটো|মরিচ|শসা|করলা|সার/.test(t)?Q[2]:[t,"দুঃখিত, এ বিষয়ে নিশ্চিত তথ্য আমার কাছে নেই। অনুগ্রহ করে 01715-967598 নম্বরে কল করুন।",[]];
const Logo=({s})=>{const [bad,set]=useState(false);return bad?<span style={{width:s,height:s}} className="grid shrink-0 place-items-center rounded-full border-2 border-gold bg-deep font-bold text-gold">SA</span>:<img src="/logo.png" alt="SMART agro লোগো" width={s} height={s} style={{width:s,height:s}} className="shrink-0 rounded-full" onError={()=>set(true)}/>};
const Pack=({p})=><svg viewBox="0 0 120 140" role="img" aria-label={p.bn} className="mx-auto h-36"><path d="M18 8h84l-4 12 8 112H14l8-112z" fill="#1B4D2B"/><path d="M20 22h80" stroke="#F2C230" strokeDasharray="4 3"/><circle cx="60" cy="68" r="28" fill="#F8FAFC" stroke="#C92A2A" strokeWidth="2"/><text x="60" y="80" textAnchor="middle" fontSize="32">{p.icon}</text><path d="M16 104h88l1 16H15z" fill="#F2C230"/><text x="60" y="116" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1B4D2B">SMART agro</text><text x="60" y="38" textAnchor="middle" fontSize="10" fill="#fff">{p.size}</text></svg>;
export default function Home(){
const [tab,setTab]=useState("all"),[q,setQ]=useState(""),[cart,setCart]=useState({}),[open,setOpen]=useState(false),[chat,setChat]=useState(false),[msgs,setMsgs]=useState([]),[text,setText]=useState(""),[order,setOrder]=useState(null);
const change=(id,d)=>{setOrder(null);setCart(c=>{const n={...c,[id]:(c[id]||0)+d};if(n[id]<1)delete n[id];return n})};
const items=P.filter(p=>cart[p.id]),count=items.reduce((a,p)=>a+cart[p.id],0),total=items.reduce((a,p)=>a+p.price*cart[p.id],0);
const list=P.filter(p=>(tab==="all"||p.cat===tab)&&(p.bn+p.en).toLowerCase().includes(q.trim().toLowerCase()));
const ask=t=>{if(!t.trim())return;const [,a,ids]=answer(t);setMsgs(m=>[...m,{t,a,ids}]);setText("")};
const submit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),id="SA-"+Date.now().toString().slice(-8);
const body=`অর্ডার ${id}\n`+items.map(p=>`${p.bn} (${p.size}) x ${cart[p.id]} = ৳${p.price*cart[p.id]}`).join("\n")+`\nপণ্যের মোট: ৳${total}\nনাম: ${f.name}\nমোবাইল: ${f.phone}\nঠিকানা: ${f.address}\nপেমেন্ট: ${f.pay}`;
setOrder({id,total,url:"https://wa.me/8801715967598?text="+encodeURIComponent(body)});setCart({})};
return(<>
<p className="bg-deep px-3 py-2 text-center text-xs text-gold">আস্থা, নির্ভরতা ও নিশ্চয়তা | সারা বাংলাদেশে ক্যাশ অন ডেলিভারি | অর্ডার ও পরামর্শ: <a href="tel:+8801715967598">01715-967598</a> / <a href="tel:+8801711188204">01711-188204</a></p>
<header className="sticky top-0 z-20 border-b bg-white">
<div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 p-3">
<Logo s={48}/><b className="flex-1 text-sm text-deep sm:text-lg">SMART agro ।। স্মার্ট এগ্রো</b>
<input value={q} onChange={e=>{setQ(e.target.value);setTab("all")}} placeholder="পণ্য খুঁজুন" aria-label="পণ্য খুঁজুন" className="inp order-last sm:order-none sm:!w-64"/>
<button onClick={()=>setOpen(true)} className="btn bg-deep text-white">🛒 {count}</button></div>
<nav className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-3 pb-2">{TABS.map(([k,l])=><button key={k} onClick={()=>{setTab(k);document.getElementById("shop").scrollIntoView({behavior:"smooth"})}} className={`btn shrink-0 text-sm ${tab===k?"bg-deep text-white":"bg-slate-100"}`}>{l}</button>)}</nav></header>
<section className="border-b-4 border-gold bg-deep text-white"><div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-2">
<div><h1 className="text-3xl font-bold leading-snug md:text-5xl">ফলনরাজ – ব্রি হাইব্রিড ধান ৮</h1><p className="mt-1 text-gold">Falonraj - BRRI Hybrid Dhan 8</p>
<ul className="my-4 space-y-1">{["চিটা মুক্ত সর্বোচ্চ ফলন","ASE Technology সমৃদ্ধ","রোগবালাই প্রতিরোধী"].map(x=><li key={x}>✅ {x}</li>)}</ul>
<div className="flex flex-wrap gap-3"><a href="#shop" className="btn bg-gold text-deep">বীজ ও পণ্য দেখুন</a><button onClick={()=>setChat(true)} className="btn border border-white">২৪/৭ AI কৃষি পরামর্শ নিন</button></div></div>
<div className="flex flex-col items-center gap-3 text-center"><Logo s={240}/><p className="max-w-sm text-sm">আস্থা, নির্ভরতা ও নিশ্চয়তা — রোগবালাই মুক্ত শতভাগ বিশুদ্ধ বীজ উৎপাদন, সংরক্ষণ ও বিপণন।</p><button onClick={()=>{change(1,1);setOpen(true)}} className="btn bg-white text-deep">১ কেজি ৳450, কার্টে যোগ করুন</button></div></div></section>
<div className="grid grid-cols-3 gap-2 bg-white p-4 text-center text-sm font-bold text-deep"><p>122K+ কৃষক কমিউনিটি</p><p>১০০% বিশুদ্ধ ও পরীক্ষিত বীজ</p><p>সারা দেশে দ্রুত ডেলিভারি</p></div>
<main id="shop" className="mx-auto max-w-6xl scroll-mt-40 px-3 py-8"><h2 className="mb-4 text-2xl font-bold text-deep">আমাদের পণ্য</h2>
{!list.length&&<p>কোনো পণ্য পাওয়া যায়নি। অন্য নাম লিখে খুঁজুন।</p>}
<div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{list.map(p=><article key={p.id} className="flex flex-col rounded-xl border bg-white p-3"><Pack p={p}/><h3 className="font-bold leading-snug">{p.bn}</h3><p className="text-xs text-slate-500">{p.en}</p><p className="flex-1 text-sm">{p.note}</p><b className="my-2 text-deep">৳{p.price} / {p.size}</b><button onClick={()=>change(p.id,1)} className="btn bg-sprout text-sm text-deep">কার্টে যোগ করুন{cart[p.id]?` (${cart[p.id]})`:""}</button></article>)}</div></main>
<footer className="border-t-4 border-crim bg-deep px-4 pb-28 pt-8 text-center text-white"><div className="flex justify-center"><Logo s={96}/></div><b>SMART agro ।। স্মার্ট এগ্রো</b><p>শাখা: মতিঝিল, ঢাকা | পুরান বগুড়া, বগুড়া</p><p>রংপুর, খুলনা, সিলেটসহ সকল জেলায় ডেলিভারি</p><p><a href="mailto:zakirlcif@gmail.com">zakirlcif@gmail.com</a></p>
<p className="my-3 flex justify-center gap-5 text-gold">{["Facebook","YouTube","Instagram"].map(s=><a key={s} href={`https://${s.toLowerCase()}.com`} target="_blank" rel="noreferrer">{s}</a>)}</p><small>© {new Date().getFullYear()} SMART agro। সর্বস্বত্ব সংরক্ষিত।</small></footer>
{open&&<div className="fixed inset-0 z-40 flex justify-end bg-black/50" onClick={()=>setOpen(false)}><aside onClick={e=>e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto bg-white p-4">
<div className="flex justify-between"><h2 className="text-xl font-bold">আপনার কার্ট</h2><button onClick={()=>setOpen(false)} aria-label="বন্ধ" className="btn">✕</button></div>
{order?<div className="space-y-3 py-6 text-center"><p className="text-lg font-bold">অর্ডার প্রস্তুত</p><p>Order ID: <b>{order.id}</b><br/>পণ্যের মোট: ৳{order.total}</p><p className="text-crim">অর্ডার নিশ্চিত করতে নিচের বাটনে চাপ দিয়ে মেসেজটি পাঠান।</p><a href={order.url} target="_blank" rel="noreferrer" className="btn block bg-green-700 text-white">WhatsApp-এ অর্ডার পাঠান</a></div>
:!items.length?<p className="py-8">কার্ট খালি। পছন্দের পণ্য যোগ করুন।</p>:<>
{items.map(p=><div key={p.id} className="flex items-center gap-2 border-b py-2"><p className="flex-1 text-sm">{p.bn}<br/><b>৳{p.price*cart[p.id]}</b></p><button aria-label="কমান" onClick={()=>change(p.id,-1)} className="btn bg-slate-100">−</button>{cart[p.id]}<button aria-label="বাড়ান" onClick={()=>change(p.id,1)} className="btn bg-slate-100">+</button></div>)}
<p className="py-3 font-bold">মোট: ৳{total} <small className="font-normal">(ডেলিভারি চার্জ আলাদাভাবে জানানো হবে)</small></p>
<form onSubmit={submit} className="space-y-2"><input name="name" required placeholder="আপনার নাম" className="inp"/><input name="phone" required type="tel" pattern="(\+?88)?01[3-9][0-9]{8}" title="সঠিক মোবাইল নম্বর দিন, যেমন 01712345678" placeholder="মোবাইল (01XXXXXXXXX)" className="inp"/><textarea name="address" required placeholder="জেলা ও পূর্ণ ঠিকানা" className="inp"/>
<select name="pay" className="inp"><option>Cash on Delivery</option><option>bKash / Nagad</option></select><p className="text-xs">bKash/Nagad নম্বর অর্ডার নিশ্চিতের সময় জানানো হবে।</p><button className="btn w-full bg-gold text-deep">অর্ডার তৈরি করুন</button></form></>}</aside></div>}
{!chat&&<button onClick={()=>setChat(true)} className="btn fixed bottom-4 right-4 z-30 bg-green-700 text-white shadow-lg"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-gold motion-safe:animate-ping"/>24/7 AI কৃষিবিদ</button>}
{chat&&<div className="fixed bottom-3 left-3 right-3 z-30 flex h-[70dvh] flex-col rounded-2xl border bg-white shadow-2xl sm:left-auto sm:w-96">
<div className="flex justify-between rounded-t-2xl bg-deep p-3 text-white"><b>স্মার্ট কৃষি সহকারী AI</b><button onClick={()=>setChat(false)} aria-label="বন্ধ">✕</button></div>
<div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm"><p>আসসালামু আলাইকুম! কীভাবে সাহায্য করতে পারি?</p>{Q.map(([x])=><button key={x} onClick={()=>ask(x)} className="block rounded-lg border border-sprout p-2 text-left">{x}</button>)}
{msgs.map((m,i)=><div key={i} ref={i===msgs.length-1?el=>el?.scrollIntoView({block:"nearest"}):null} className="space-y-2"><p className="ml-8 rounded-lg bg-deep p-2 text-white">{m.t}</p><p className="rounded-lg bg-slate-100 p-2">{m.a}</p>{P.filter(p=>m.ids.includes(p.id)).map(p=><div key={p.id} className="flex items-center gap-2 rounded-lg border p-2"><span className="flex-1">{p.icon} {p.bn}, ৳{p.price}</span><button onClick={()=>change(p.id,1)} className="btn bg-gold text-xs">কার্টে যোগ করুন{cart[p.id]?` (${cart[p.id]})`:""}</button></div>)}</div>)}</div>
<form onSubmit={e=>{e.preventDefault();ask(text)}} className="flex gap-2 p-2"><input value={text} onChange={e=>setText(e.target.value)} placeholder="প্রশ্ন লিখুন" className="inp"/><button className="btn bg-deep text-white">পাঠান</button></form></div>}
</>)}
