"use client";

import { Droplets, Star, Shield, Heart, Gift, Sparkles, Store, ChevronRight, Check, Users, Globe, Truck, Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { useLang } from "@/lib/lang";
import { useState } from "react";

const characters = [
  { name:"Captain Splash", emoji:"🦸", color:"#00b4d8", rarity:"Common" },
  { name:"Rainbow Drop", emoji:"🌈", color:"#f72585", rarity:"Common" },
  { name:"Ninja Drop", emoji:"🥷", color:"#023e8a", rarity:"Rare" },
  { name:"Dino Splash", emoji:"🦕", color:"#06d6a0", rarity:"Common" },
  { name:"Astro Splash", emoji:"🚀", color:"#7209b7", rarity:"Rare" },
  { name:"Ice Queen", emoji:"❄️", color:"#48cae4", rarity:"Ultra Rare" },
  { name:"Pirate Splash", emoji:"🏴‍☠️", color:"#fb5607", rarity:"Common" },
  { name:"Golden Drop", emoji:"✨", color:"#ffbe0b", rarity:"Legendary" },
];

const regionalExclusives = [
  { region:"🇸🇪 Sweden", char:"Viking Splash ⚔️", rarity:"Regional Exclusive" },
  { region:"🇳🇴 Norway", char:"Fjord Explorer 🏔️", rarity:"Regional Exclusive" },
  { region:"🇩🇰 Denmark", char:"LEGO Drop 🧱", rarity:"Regional Exclusive" },
  { region:"🇫🇮 Finland", char:"Aurora Splash 🌌", rarity:"Regional Exclusive" },
  { region:"🇩🇪 Germany", char:"Pretzel Drop 🥨", rarity:"Regional Exclusive" },
  { region:"🇫🇷 France", char:"Croissant Splash 🥐", rarity:"Regional Exclusive" },
  { region:"🇪🇸 Spain", char:"Fiesta Drop 💃", rarity:"Regional Exclusive" },
  { region:"🇬🇧 UK", char:"Royal Splash 👑", rarity:"Regional Exclusive" },
  { region:"🇺🇸 USA", char:"Liberty Drop 🗽", rarity:"Regional Exclusive" },
  { region:"🇯🇵 Japan", char:"Sakura Splash 🌸", rarity:"Regional Exclusive" },
  { region:"🇦🇪 Dubai", char:"Desert Explorer 🏜️", rarity:"Regional Exclusive" },
  { region:"🇧🇷 Brazil", char:"Carnival Splash 🎭", rarity:"Regional Exclusive" },
];

const rarityColors: Record<string,string> = { Common:"#06d6a0", Rare:"#48cae4", "Ultra Rare":"#7209b7", Legendary:"#ffbe0b", "Regional Exclusive":"#fb5607" };

export default function Home() {
  const { lang, setLang, t } = useLang();
  const [langOpen, setLangOpen] = useState(false);

  return (
    <div style={{ background:"#fff", position:"relative" }}>
      {/* Background image — visible behind all content */}
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none" }}>
        <img src="/splashi-bg.png" alt="" style={{ width:"100%", height:"100%", objectFit:"cover", opacity:0.06 }} />
      </div>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:"rgba(255,255,255,0.92)", backdropFilter:"blur(12px)", borderBottom:"1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:60 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:26 }}>💧</span>
            <span style={{ fontSize:22, fontWeight:900, color:"#023e8a" }}>splashi</span>
          </div>
          <div style={{ display:"flex", gap:24, fontSize:14, fontWeight:500, color:"#475569" }}>
            {["Characters","Parents","Business","Impact","Investors"].map(s =>
              <a key={s} href={`#${s.toLowerCase()}`} style={{ textDecoration:"none", color:"inherit" }}>{s}</a>
            )}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {/* Language switcher */}
            <div style={{ position:"relative" }}>
              <button onClick={()=>setLangOpen(!langOpen)} style={{ display:"flex", alignItems:"center", gap:4, padding:"6px 10px", borderRadius:8, border:"1px solid #e2e8f0", background:"white", cursor:"pointer", fontSize:13, fontWeight:600, color:"#475569" }}>
                {lang==="en"?"🇬🇧 EN":"🇸🇪 SV"} <ChevronDown size={12} />
              </button>
              {langOpen && (
                <div style={{ position:"absolute", top:"100%", right:0, marginTop:4, background:"white", borderRadius:8, boxShadow:"0 8px 24px rgba(0,0,0,0.12)", overflow:"hidden", zIndex:100 }}>
                  {([["en","🇬🇧 English"],["sv","🇸🇪 Svenska"]] as const).map(([id,label]) => (
                    <button key={id} onClick={()=>{setLang(id);setLangOpen(false);}} style={{ display:"block", width:"100%", padding:"10px 16px", border:"none", cursor:"pointer", background:lang===id?"#f0f9ff":"white", color:lang===id?"#0070f3":"#334155", fontSize:13, fontWeight:lang===id?600:400, textAlign:"left" }}>
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button style={{ background:"#ffbe0b", color:"#023e8a", padding:"10px 24px", borderRadius:999, border:"none", cursor:"pointer", fontSize:14, fontWeight:800 }}>
              {t("nav.order")}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background:"linear-gradient(180deg, #e0f7ff 0%, #caf0f8 40%, #ade8f4 100%)", padding:"130px 24px 80px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, pointerEvents:"none" }}>
          {["☁️","🌈","☁️","⭐","☁️"].map((e,i) =>
            <span key={i} className="animate-floatSlow" style={{ position:"absolute", fontSize:[36,28,44,22,32][i], opacity:0.3, top:`${[5,15,8,25,12][i]}%`, left:`${[10,75,45,88,30][i]}%`, animationDelay:`${i*1.2}s` }}>{e}</span>
          )}
          {/* Product image in hero — right side */}
          <img src="/splashi-bg.png" alt="Splashi" className="animate-float" style={{ position:"absolute", right:"-2%", bottom:"-5%", width:"clamp(250px, 30vw, 420px)", opacity:0.35, filter:"drop-shadow(0 10px 30px rgba(0,0,0,0.1))" }} />
        </div>
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center", position:"relative", zIndex:1 }}>
          <div className="animate-fadeInUp" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#ffbe0b", borderRadius:999, padding:"8px 20px", fontSize:14, fontWeight:800, color:"#023e8a", marginBottom:28, boxShadow:"0 4px 15px rgba(255,190,11,0.3)" }}>
            <Gift size={16} /> {t("hero.badge")}
          </div>
          <h1 className="animate-fadeInUp delay-100" style={{ fontSize:"clamp(40px, 7vw, 68px)", fontWeight:900, color:"#023e8a", lineHeight:1.05, marginBottom:20, opacity:0 }}>
            {t("hero.h1")}<br />
            <span style={{ color:"#00b4d8", fontSize:"clamp(24px, 3.5vw, 38px)", fontWeight:700 }}>{t("hero.h2")}</span>
          </h1>
          <p className="animate-fadeInUp delay-200" style={{ fontSize:20, color:"#0077b6", lineHeight:1.7, maxWidth:500, margin:"0 auto 12px", opacity:0, fontWeight:500 }}>{t("hero.p1")}</p>
          <p className="animate-fadeInUp delay-300" style={{ fontSize:16, color:"#0096c7", maxWidth:420, margin:"0 auto 36px", opacity:0 }}>{t("hero.p2")}</p>
          <div className="animate-fadeInUp delay-300" style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", opacity:0 }}>
            <a href="#business" style={{ background:"#023e8a", color:"white", padding:"16px 36px", borderRadius:999, textDecoration:"none", fontSize:16, fontWeight:800, display:"flex", alignItems:"center", gap:8, boxShadow:"0 6px 20px rgba(2,62,138,0.3)" }}>
              <Store size={18} /> {t("hero.cta1")}
            </a>
            <a href="#characters" style={{ background:"white", color:"#023e8a", padding:"16px 36px", borderRadius:999, textDecoration:"none", fontSize:16, fontWeight:700, border:"2px solid #023e8a" }}>
              {t("hero.cta2")}
            </a>
          </div>
          <div className="animate-fadeInUp delay-500" style={{ display:"flex", gap:16, justifyContent:"center", marginTop:28, opacity:0, flexWrap:"wrap" }}>
            {["100% water","No sugar","BPA-free","CE-marked toys","200ml"].map(x =>
              <span key={x} style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"#0077b6", fontWeight:600 }}>
                <Check size={13} style={{ color:"#06d6a0" }} /> {x}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding:"80px 24px", background:"white", position:"relative", overflow:"hidden" }}>
        <img src="/splashi-bg.png" alt="" style={{ position:"absolute", left:"-8%", top:"50%", transform:"translateY(-50%) rotate(-10deg)", width:"clamp(180px, 20vw, 300px)", opacity:0.08, pointerEvents:"none" }} />
        <div style={{ maxWidth:1000, margin:"0 auto", position:"relative", zIndex:1 }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:8 }}>{t("how.title")}</h2>
          <p style={{ textAlign:"center", color:"#64748b", fontSize:17, marginBottom:48 }}>{t("how.sub")}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
            {[1,2,3,4].map(i => {
              const e = ["🧃","🎉","📱","⭐"][i-1]; const c = ["#00b4d8","#ffbe0b","#7209b7","#f72585"][i-1];
              return (
                <div key={i} style={{ textAlign:"center", padding:24 }}>
                  <div style={{ fontSize:48, marginBottom:8 }}>{e}</div>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:c, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:900, color:"white", marginBottom:12 }}>{i}</div>
                  <h3 style={{ fontSize:17, fontWeight:700, color:"#023e8a", marginBottom:6 }}>{t(`how.${i}t`)}</h3>
                  <p style={{ fontSize:14, color:"#64748b", lineHeight:1.6 }}>{t(`how.${i}d`)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHARACTERS */}
      <section id="characters" style={{ padding:"80px 24px", background:"linear-gradient(180deg, #fff9db 0%, #fff3bf 100%)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:6 }}>{t("char.title")}</h2>
          <p style={{ textAlign:"center", color:"#64748b", fontSize:17, marginBottom:48 }}>{t("char.sub")}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {characters.map((c,i) => (
              <div key={c.name} className="animate-wiggle" style={{ background:"white", borderRadius:24, padding:28, textAlign:"center", border:c.rarity==="Legendary"?"3px solid #ffbe0b":"2px solid #e8e8e8", boxShadow:c.rarity==="Legendary"?"0 0 30px rgba(255,190,11,0.3)":"0 4px 12px rgba(0,0,0,0.05)", animationDelay:`${i*0.3}s`, cursor:"pointer" }}>
                <div style={{ fontSize:56, marginBottom:10 }}>{c.emoji}</div>
                <h3 style={{ fontSize:16, fontWeight:800, color:"#023e8a", marginBottom:4 }}>{c.name}</h3>
                <span style={{ fontSize:11, fontWeight:700, color:rarityColors[c.rarity], background:`${rarityColors[c.rarity]}18`, padding:"3px 12px", borderRadius:999 }}>{c.rarity}</span>
              </div>
            ))}
          </div>

          {/* Regional exclusives */}
          <div style={{ marginTop:48 }}>
            <h3 style={{ fontSize:22, fontWeight:800, color:"#023e8a", textAlign:"center", marginBottom:8 }}>
              🌍 {lang==="sv"?"Regionala exklusiva — jaga dem runt världen!":"Regional Exclusives — hunt them around the world!"}
            </h3>
            <p style={{ textAlign:"center", color:"#64748b", fontSize:15, marginBottom:24 }}>
              {lang==="sv"?"Varje land har sin egen unika karaktär. Resa + samla!":"Each country has its own unique character. Travel + collect!"}
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
              {regionalExclusives.map(r => (
                <div key={r.region} style={{ background:"white", borderRadius:16, padding:"16px 18px", textAlign:"center", border:"2px solid #fb560730" }}>
                  <div style={{ fontSize:14, marginBottom:4 }}>{r.region}</div>
                  <div style={{ fontSize:18, fontWeight:800, color:"#023e8a", marginBottom:4 }}>{r.char}</div>
                  <span style={{ fontSize:10, fontWeight:700, color:"#fb5607", background:"#fb560712", padding:"2px 8px", borderRadius:999 }}>Regional Exclusive</span>
                </div>
              ))}
            </div>
          </div>

          {/* Drop rates */}
          <div style={{ maxWidth:420, margin:"40px auto 0", background:"white", borderRadius:20, padding:24, border:"1px solid #e8e8e8" }}>
            <h4 style={{ fontSize:14, fontWeight:800, color:"#023e8a", marginBottom:14, textAlign:"center" }}>{t("char.rates")}</h4>
            {[{r:"Common",p:80,c:"#06d6a0"},{r:"Rare",p:15,c:"#48cae4"},{r:"Ultra Rare",p:4,c:"#7209b7"},{r:"Legendary",p:1,c:"#ffbe0b"}].map(x => (
              <div key={x.r} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
                <span style={{ width:75, fontSize:12, fontWeight:700, color:x.c }}>{x.r}</span>
                <div style={{ flex:1, height:10, background:"#f1f5f9", borderRadius:5 }}>
                  <div style={{ width:`${x.p}%`, height:"100%", background:x.c, borderRadius:5 }} />
                </div>
                <span style={{ fontSize:13, fontWeight:800, color:"#334155", width:35 }}>{x.p}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARENTS */}
      <section id="parents" style={{ padding:"80px 24px", background:"white", position:"relative", overflow:"hidden" }}>
        <img src="/splashi-bg.png" alt="" style={{ position:"absolute", right:"-5%", bottom:"-10%", width:"clamp(200px, 22vw, 340px)", opacity:0.07, pointerEvents:"none", transform:"rotate(8deg)" }} />
        <div style={{ maxWidth:900, margin:"0 auto", position:"relative", zIndex:1 }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:8 }}>{t("par.title")}</h2>
          <p style={{ textAlign:"center", color:"#64748b", fontSize:17, marginBottom:48 }}>{t("par.sub")}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {[
              { icon:Droplets, k:"1", bg:"#e0f7ff" },
              { icon:Shield, k:"2", bg:"#f0fdf4" },
              { icon:Heart, k:"3", bg:"#fdf2f8" },
              { icon:Gift, k:"4", bg:"#fefce8" },
            ].map(r => (
              <div key={r.k} style={{ display:"flex", gap:16, padding:24, background:r.bg, borderRadius:20 }}>
                <div style={{ width:52, height:52, borderRadius:16, background:"white", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <r.icon size={24} style={{ color:"#00b4d8" }} />
                </div>
                <div>
                  <h3 style={{ fontSize:17, fontWeight:700, color:"#023e8a", marginBottom:4 }}>{t(`par.${r.k}t`)}</h3>
                  <p style={{ fontSize:14, color:"#64748b", lineHeight:1.6 }}>{t(`par.${r.k}d`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B */}
      <section id="business" style={{ padding:"80px 24px", background:"linear-gradient(135deg, #023e8a, #0077b6)" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"white", textAlign:"center", marginBottom:8 }}>{t("b2b.title")}</h2>
          <p style={{ textAlign:"center", color:"rgba(255,255,255,0.7)", fontSize:17, marginBottom:48 }}>{t("b2b.sub")}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {[
              { icon:Store, k:"1", c:"#00b4d8" },
              { icon:Users, k:"2", c:"#f72585" },
              { icon:Globe, k:"3", c:"#06d6a0" },
              { icon:Truck, k:"4", c:"#ffbe0b" },
            ].map(b => (
              <div key={b.k} style={{ background:"rgba(255,255,255,0.07)", backdropFilter:"blur(10px)", borderRadius:20, padding:28, border:"1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ width:44, height:44, borderRadius:12, background:b.c, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
                  <b.icon size={22} style={{ color:"white" }} />
                </div>
                <h3 style={{ fontSize:18, fontWeight:700, color:"white", marginBottom:6 }}>{t(`b2b.${b.k}t`)}</h3>
                <p style={{ fontSize:14, color:"rgba(255,255,255,0.7)", lineHeight:1.6 }}>{t(`b2b.${b.k}d`)}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:36 }}>
            <a href="#contact" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#ffbe0b", color:"#023e8a", padding:"16px 36px", borderRadius:999, textDecoration:"none", fontSize:16, fontWeight:800 }}>
              {t("b2b.cta")} <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" style={{ padding:"80px 24px", background:"#e0f7ff" }}>
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
          <span style={{ fontSize:52, display:"block", marginBottom:16 }}>🌍</span>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", marginBottom:12 }}>{t("impact.title")}</h2>
          <p style={{ fontSize:18, color:"#0077b6", lineHeight:1.7, marginBottom:32 }}>{t("impact.desc")}</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
            {[{v:"50,000+",k:"1"},{v:"12",k:"2"},{v:"8,400",k:"3"}].map(s => (
              <div key={s.k} style={{ background:"white", borderRadius:20, padding:24 }}>
                <div style={{ fontSize:28, fontWeight:900, color:"#00b4d8" }}>{s.v}</div>
                <div style={{ fontSize:13, color:"#64748b", marginTop:4 }}>{t(`impact.${s.k}`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTORS */}
      <section id="investors" style={{ padding:"80px 24px", background:"white", position:"relative", overflow:"hidden" }}>
        <img src="/splashi-bg.png" alt="" style={{ position:"absolute", left:"-6%", top:"10%", width:"clamp(160px, 18vw, 280px)", opacity:0.06, pointerEvents:"none", transform:"rotate(-5deg)" }} />
        <div style={{ maxWidth:900, margin:"0 auto", position:"relative", zIndex:1 }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:48 }}>{t("inv.title")}</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
            {[{icon:Globe,k:"1"},{icon:Star,k:"2"},{icon:Sparkles,k:"3"}].map(c => (
              <div key={c.k} style={{ background:"#f0f9ff", borderRadius:20, padding:28 }}>
                <c.icon size={24} style={{ color:"#00b4d8", marginBottom:12 }} />
                <h3 style={{ fontSize:17, fontWeight:700, color:"#023e8a", marginBottom:6 }}>{t(`inv.${c.k}t`)}</h3>
                <p style={{ fontSize:14, color:"#64748b", lineHeight:1.6 }}>{t(`inv.${c.k}d`)}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:32 }}>
            <a href="mailto:invest@splashi.com" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#023e8a", color:"white", padding:"14px 32px", borderRadius:999, textDecoration:"none", fontSize:15, fontWeight:700 }}>
              <Mail size={16} /> {t("inv.cta")}
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding:"80px 24px", background:"linear-gradient(180deg, #caf0f8, #e0f7ff)" }}>
        <div style={{ maxWidth:560, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:32, fontWeight:900, color:"#023e8a", marginBottom:8 }}>{t("contact.title")}</h2>
          <p style={{ color:"#0077b6", fontSize:16, marginBottom:32 }}>{t("contact.sub")}</p>
          <div style={{ background:"white", borderRadius:24, padding:32, boxShadow:"0 8px 30px rgba(0,0,0,0.06)" }}>
            <input placeholder={t("contact.name")} style={inputStyle} />
            <input placeholder={t("contact.email")} style={inputStyle} />
            <select style={{ ...inputStyle, color:"#94a3b8", cursor:"pointer" }}>
              <option>{t("contact.role")}</option>
              {[1,2,3,4,5,6].map(i => <option key={i}>{t(`contact.r${i}`)}</option>)}
            </select>
            <textarea placeholder={t("contact.msg")} rows={3} style={{ ...inputStyle, resize:"vertical" as const }} />
            <button style={{ width:"100%", background:"#00b4d8", color:"white", padding:"14px", borderRadius:999, border:"none", cursor:"pointer", fontSize:16, fontWeight:800 }}>
              {t("contact.send")}
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:"#023e8a", padding:"48px 24px 32px", color:"rgba(255,255,255,0.6)" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:32 }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
              <span style={{ fontSize:22 }}>💧</span>
              <span style={{ fontSize:20, fontWeight:900, color:"white" }}>splashi</span>
            </div>
            <p style={{ fontSize:13, maxWidth:220 }}>The water kids get excited about.</p>
          </div>
          <div>
            <h4 style={{ color:"white", fontSize:13, fontWeight:700, marginBottom:12 }}>Contact</h4>
            <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, marginBottom:6 }}><Mail size={12} /> hello@splashi.com</div>
            <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, marginBottom:6 }}><Phone size={12} /> +46 70 123 4567</div>
            <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:13 }}><MapPin size={12} /> Gothenburg, Sweden</div>
          </div>
        </div>
        <div style={{ maxWidth:1000, margin:"32px auto 0", paddingTop:20, borderTop:"1px solid rgba(255,255,255,0.1)", textAlign:"center", fontSize:12 }}>
          © 2026 Splashi AB. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

const inputStyle: React.CSSProperties = { width:"100%", padding:"12px 16px", borderRadius:12, border:"1px solid #e2e8f0", fontSize:15, marginBottom:12, outline:"none" };
