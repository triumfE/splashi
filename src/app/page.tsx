"use client";

import { Droplets, Star, Shield, Heart, Gift, Sparkles, Store, ChevronRight, Check, Users, Globe, Truck, Mail, Phone, MapPin } from "lucide-react";

const characters = [
  { name: "Captain Splash", emoji: "🦸", color: "#00b4d8", rarity: "Common" },
  { name: "Rainbow Drop", emoji: "🌈", color: "#f72585", rarity: "Common" },
  { name: "Ninja Drop", emoji: "🥷", color: "#023e8a", rarity: "Rare" },
  { name: "Dino Splash", emoji: "🦕", color: "#06d6a0", rarity: "Common" },
  { name: "Astro Splash", emoji: "🚀", color: "#7209b7", rarity: "Rare" },
  { name: "Ice Queen", emoji: "❄️", color: "#48cae4", rarity: "Ultra Rare" },
  { name: "Pirate Splash", emoji: "🏴‍☠️", color: "#fb5607", rarity: "Common" },
  { name: "Golden Drop", emoji: "✨", color: "#ffbe0b", rarity: "Legendary" },
];
const rarityColors: Record<string,string> = { Common:"#06d6a0", Rare:"#48cae4", "Ultra Rare":"#7209b7", Legendary:"#ffbe0b" };

export default function Home() {
  return (
    <div style={{ background:"#fff", position:"relative" }}>
      {/* Fixed product image — always visible */}
      <div style={{
        position:"fixed", bottom:0, right:0, zIndex:40,
        width:"clamp(200px, 25vw, 380px)",
        height:"auto",
        pointerEvents:"none",
        opacity:0.92,
        filter:"drop-shadow(0 -10px 40px rgba(0,0,0,0.15))",
      }}>
        <img src="/splashi-product.png" alt="Splashi Surprise Water" style={{ width:"100%", height:"auto", display:"block" }} />
      </div>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:"rgba(255,255,255,0.92)", backdropFilter:"blur(12px)", borderBottom:"1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:60 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:26 }}>💧</span>
            <span style={{ fontSize:22, fontWeight:900, color:"#023e8a" }}>splashi</span>
          </div>
          <div style={{ display:"flex", gap:28, fontSize:14, fontWeight:500, color:"#475569" }}>
            {["Characters","Parents","Business","Impact","Investors"].map(s =>
              <a key={s} href={`#${s.toLowerCase()}`} style={{ textDecoration:"none", color:"inherit" }}>{s}</a>
            )}
          </div>
          <button style={{ background:"#ffbe0b", color:"#023e8a", padding:"10px 24px", borderRadius:999, border:"none", cursor:"pointer", fontSize:14, fontWeight:800 }}>
            Order Samples
          </button>
        </div>
      </nav>

      {/* HERO — matches the pastel blue/yellow juice-box world */}
      <section style={{ background:"linear-gradient(180deg, #e0f7ff 0%, #caf0f8 40%, #ade8f4 100%)", padding:"130px 24px 80px", position:"relative", overflow:"hidden" }}>
        {/* Floating elements */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none" }}>
          {["☁️","🌈","☁️","⭐","☁️"].map((e,i) =>
            <span key={i} className="animate-floatSlow" style={{ position:"absolute", fontSize:[36,28,44,22,32][i], opacity:0.3, top:`${[5,15,8,25,12][i]}%`, left:`${[10,75,45,88,30][i]}%`, animationDelay:`${i*1.2}s` }}>{e}</span>
          )}
          {characters.slice(0,4).map((c,i) =>
            <span key={c.name} className="animate-float" style={{ position:"absolute", fontSize:44, bottom:`${[15,25,10,30][i]}%`, left:`${[3,85,70,12][i]}%`, animationDelay:`${i*0.8}s`, opacity:0.2 }}>{c.emoji}</span>
          )}
          {/* Water drops falling */}
          {[1,2,3,4,5].map(i =>
            <span key={i} className="animate-droplet" style={{ position:"absolute", fontSize:16, top:"-20px", left:`${15+i*16}%`, animationDelay:`${i*0.6}s`, opacity:0.15 }}>💧</span>
          )}
        </div>

        <div style={{ maxWidth:750, margin:"0 auto", textAlign:"center", position:"relative", zIndex:1 }}>
          <div className="animate-fadeInUp" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#ffbe0b", borderRadius:999, padding:"8px 20px", fontSize:14, fontWeight:800, color:"#023e8a", marginBottom:28, boxShadow:"0 4px 15px rgba(255,190,11,0.3)" }}>
            <Gift size={16} /> NEW! Surprise toy inside every bottle!
          </div>

          <h1 className="animate-fadeInUp delay-100" style={{ fontSize:"clamp(40px, 7vw, 68px)", fontWeight:900, color:"#023e8a", lineHeight:1.05, marginBottom:20, letterSpacing:"-0.03em", opacity:0 }}>
            splashi<br />
            <span style={{ color:"#00b4d8", fontSize:"clamp(24px, 3.5vw, 38px)", fontWeight:700, letterSpacing:0 }}>
              surprise water!
            </span>
          </h1>

          <p className="animate-fadeInUp delay-200" style={{ fontSize:20, color:"#0077b6", lineHeight:1.7, maxWidth:500, margin:"0 auto 12px", opacity:0, fontWeight:500 }}>
            Pure water. Zero sugar. A collectible toy in every pack.
          </p>
          <p className="animate-fadeInUp delay-300" style={{ fontSize:16, color:"#0096c7", lineHeight:1.6, maxWidth:420, margin:"0 auto 36px", opacity:0 }}>
            Made for little adventurers. Kids drink more water because they <em>want</em> to. Parents love it.
          </p>

          <div className="animate-fadeInUp delay-300" style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", opacity:0 }}>
            <a href="#business" style={{ background:"#023e8a", color:"white", padding:"16px 36px", borderRadius:999, textDecoration:"none", fontSize:16, fontWeight:800, display:"flex", alignItems:"center", gap:8, boxShadow:"0 6px 20px rgba(2,62,138,0.3)" }}>
              <Store size={18} /> For Retailers & Restaurants
            </a>
            <a href="#characters" style={{ background:"white", color:"#023e8a", padding:"16px 36px", borderRadius:999, textDecoration:"none", fontSize:16, fontWeight:700, border:"2px solid #023e8a" }}>
              Collect them all! 💧
            </a>
          </div>

          <div className="animate-fadeInUp delay-500" style={{ display:"flex", gap:20, justifyContent:"center", marginTop:28, opacity:0 }}>
            {["100% water","No sugar","BPA-free","CE-marked toys","200ml kids size"].map(t =>
              <span key={t} style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"#0077b6", fontWeight:600 }}>
                <Check size={13} style={{ color:"#06d6a0" }} /> {t}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding:"80px 24px", background:"white" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:8 }}>How It Works</h2>
          <p style={{ textAlign:"center", color:"#64748b", fontSize:17, marginBottom:48 }}>Rip to reveal your surprise!</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
            {[
              { s:"1", t:"Grab a Splashi", d:"Pick one from the shelf — every pack has a surprise inside!", c:"#00b4d8", e:"🧃" },
              { s:"2", t:"Drink & discover", d:"Enjoy pure water, then rip open the capsule to find your figure!", c:"#ffbe0b", e:"🎉" },
              { s:"3", t:"Scan the QR", d:"Add to your digital collection. Earn XP and unlock mini-games!", c:"#7209b7", e:"📱" },
              { s:"4", t:"Collect & trade", d:"Trade with friends. Hunt for the Golden Drop — only 1% chance!", c:"#f72585", e:"⭐" },
            ].map(s => (
              <div key={s.s} style={{ textAlign:"center", padding:24 }}>
                <div style={{ fontSize:48, marginBottom:8 }}>{s.e}</div>
                <div style={{ width:40, height:40, borderRadius:"50%", background:s.c, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:900, color:"white", marginBottom:12 }}>{s.s}</div>
                <h3 style={{ fontSize:17, fontWeight:700, color:"#023e8a", marginBottom:6 }}>{s.t}</h3>
                <p style={{ fontSize:14, color:"#64748b", lineHeight:1.6 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHARACTERS */}
      <section id="characters" style={{ padding:"80px 24px", background:"linear-gradient(180deg, #fff9db 0%, #fff3bf 100%)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:6 }}>Which Splash Are You Today?</h2>
          <p style={{ textAlign:"center", color:"#64748b", fontSize:17, marginBottom:48 }}>8 characters to collect — can you find the Golden Drop?</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {characters.map((c,i) => (
              <div key={c.name} className="animate-wiggle" style={{ background:"white", borderRadius:24, padding:28, textAlign:"center", border: c.rarity==="Legendary" ? "3px solid #ffbe0b" : "2px solid #e8e8e8", boxShadow: c.rarity==="Legendary" ? "0 0 30px rgba(255,190,11,0.3)" : "0 4px 12px rgba(0,0,0,0.05)", animationDelay:`${i*0.3}s`, cursor:"pointer", transition:"transform 0.2s" }}>
                <div style={{ fontSize:56, marginBottom:10 }}>{c.emoji}</div>
                <h3 style={{ fontSize:16, fontWeight:800, color:"#023e8a", marginBottom:4 }}>{c.name}</h3>
                <span style={{ fontSize:11, fontWeight:700, color:rarityColors[c.rarity], background:`${rarityColors[c.rarity]}18`, padding:"3px 12px", borderRadius:999 }}>{c.rarity}</span>
              </div>
            ))}
          </div>
          <div style={{ maxWidth:420, margin:"40px auto 0", background:"white", borderRadius:20, padding:24, border:"1px solid #e8e8e8" }}>
            <h4 style={{ fontSize:14, fontWeight:800, color:"#023e8a", marginBottom:14, textAlign:"center" }}>Drop Rates</h4>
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
      <section id="parents" style={{ padding:"80px 24px", background:"white" }}>
        <div style={{ maxWidth:900, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:8 }}>Why Parents Love Splashi</h2>
          <p style={{ textAlign:"center", color:"#64748b", fontSize:17, marginBottom:48 }}>Finally, a drink you feel good about</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {[
              { icon:Droplets, t:"100% Pure Water", d:"Nothing else. No sugar, sweeteners, flavoring or preservatives.", bg:"#e0f7ff" },
              { icon:Shield, t:"Safe Toys, Always", d:"CE-marked, choking-safe, hygienically separated from drink. Age 3+.", bg:"#f0fdf4" },
              { icon:Heart, t:"Builds Healthy Habits", d:"Kids choose water because it's exciting. The habit stays for life.", bg:"#fdf2f8" },
              { icon:Gift, t:"Smart 200ml Size", d:"Perfect portion for kids. Easy to hold, fits in any lunchbox.", bg:"#fefce8" },
            ].map(r => (
              <div key={r.t} style={{ display:"flex", gap:16, padding:24, background:r.bg, borderRadius:20 }}>
                <div style={{ width:52, height:52, borderRadius:16, background:"white", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:"0 2px 8px rgba(0,0,0,0.06)" }}>
                  <r.icon size={24} style={{ color:"#00b4d8" }} />
                </div>
                <div>
                  <h3 style={{ fontSize:17, fontWeight:700, color:"#023e8a", marginBottom:4 }}>{r.t}</h3>
                  <p style={{ fontSize:14, color:"#64748b", lineHeight:1.6 }}>{r.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B */}
      <section id="business" style={{ padding:"80px 24px", background:"linear-gradient(135deg, #023e8a, #0077b6)" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"white", textAlign:"center", marginBottom:8 }}>Partner With Splashi</h2>
          <p style={{ textAlign:"center", color:"rgba(255,255,255,0.7)", fontSize:17, marginBottom:48 }}>For retailers, restaurants, schools and distributors</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {[
              { icon:Store, t:"Retail & Grocery", d:"Premium kids section placement. High repeat purchase rate. ICA, Coop, Hemköp, Pressbyrån.", c:"#00b4d8" },
              { icon:Users, t:"Restaurants & Cafés", d:"Replace sugary drinks on kids menus. Healthy happy meal concept. Parents choose your venue.", c:"#f72585" },
              { icon:Globe, t:"Schools & Daycare", d:"Bulk programs. Healthy hydration initiative. Educational materials included.", c:"#06d6a0" },
              { icon:Truck, t:"Distributors", d:"Competitive margins. Marketing support. Limited edition drops create urgency and buzz.", c:"#ffbe0b" },
            ].map(b => (
              <div key={b.t} style={{ background:"rgba(255,255,255,0.07)", backdropFilter:"blur(10px)", borderRadius:20, padding:28, border:"1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ width:44, height:44, borderRadius:12, background:b.c, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
                  <b.icon size={22} style={{ color:"white" }} />
                </div>
                <h3 style={{ fontSize:18, fontWeight:700, color:"white", marginBottom:6 }}>{b.t}</h3>
                <p style={{ fontSize:14, color:"rgba(255,255,255,0.7)", lineHeight:1.6 }}>{b.d}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:36 }}>
            <a href="#contact" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#ffbe0b", color:"#023e8a", padding:"16px 36px", borderRadius:999, textDecoration:"none", fontSize:16, fontWeight:800 }}>
              Request B2B Pricing <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" style={{ padding:"80px 24px", background:"#e0f7ff" }}>
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
          <span style={{ fontSize:52, display:"block", marginBottom:16 }}>🌍</span>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", marginBottom:12 }}>Every Sip Makes a Difference</h2>
          <p style={{ fontSize:18, color:"#0077b6", lineHeight:1.7, marginBottom:32 }}>
            For every 10 bottles sold, we donate 1 liter of clean water to children who need it most.
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
            {[{v:"50,000+",l:"Liters donated"},{v:"12",l:"Countries reached"},{v:"8,400",l:"Children helped"}].map(s => (
              <div key={s.l} style={{ background:"white", borderRadius:20, padding:24 }}>
                <div style={{ fontSize:28, fontWeight:900, color:"#00b4d8" }}>{s.v}</div>
                <div style={{ fontSize:13, color:"#64748b", marginTop:4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTORS */}
      <section id="investors" style={{ padding:"80px 24px", background:"white" }}>
        <div style={{ maxWidth:900, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:900, color:"#023e8a", textAlign:"center", marginBottom:48 }}>For Investors</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
            {[
              { t:"$90B Market", d:"Global kids beverage market. Healthy segment growing 12% annually.", icon:Globe },
              { t:"5 Revenue Streams", d:"Drinks, merch, app subscriptions, licensing, B2B partnerships.", icon:Star },
              { t:"Brand Universe", d:"Characters enable TV, books, games. Think Pokémon — started as cards.", icon:Sparkles },
            ].map(c => (
              <div key={c.t} style={{ background:"#f0f9ff", borderRadius:20, padding:28 }}>
                <c.icon size={24} style={{ color:"#00b4d8", marginBottom:12 }} />
                <h3 style={{ fontSize:17, fontWeight:700, color:"#023e8a", marginBottom:6 }}>{c.t}</h3>
                <p style={{ fontSize:14, color:"#64748b", lineHeight:1.6 }}>{c.d}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:32 }}>
            <a href="mailto:invest@splashi.com" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#023e8a", color:"white", padding:"14px 32px", borderRadius:999, textDecoration:"none", fontSize:15, fontWeight:700 }}>
              <Mail size={16} /> Request Investor Deck
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding:"80px 24px", background:"linear-gradient(180deg, #caf0f8, #e0f7ff)" }}>
        <div style={{ maxWidth:560, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:32, fontWeight:900, color:"#023e8a", marginBottom:8 }}>Get in Touch</h2>
          <p style={{ color:"#0077b6", fontSize:16, marginBottom:32 }}>Retailers, restaurants, distributors — let&apos;s talk.</p>
          <div style={{ background:"white", borderRadius:24, padding:32, boxShadow:"0 8px 30px rgba(0,0,0,0.06)" }}>
            <input placeholder="Your name" style={inputStyle} />
            <input placeholder="Email" style={inputStyle} />
            <select style={{ ...inputStyle, color:"#94a3b8", cursor:"pointer" }}>
              <option>I am a...</option>
              <option>Retailer / Grocery</option>
              <option>Restaurant / Café</option>
              <option>School / Daycare</option>
              <option>Distributor</option>
              <option>Investor</option>
              <option>Parent</option>
            </select>
            <textarea placeholder="Tell us more..." rows={3} style={{ ...inputStyle, resize:"vertical" as const }} />
            <button style={{ width:"100%", background:"#00b4d8", color:"white", padding:"14px", borderRadius:999, border:"none", cursor:"pointer", fontSize:16, fontWeight:800 }}>
              Send Message 💧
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
          {[
            { h:"Product", items:["Characters","How it Works","For Parents","Nutrition"] },
            { h:"Business", items:["Retail","Restaurants","Schools","Distributors","Investors"] },
          ].map(col => (
            <div key={col.h}>
              <h4 style={{ color:"white", fontSize:13, fontWeight:700, marginBottom:12 }}>{col.h}</h4>
              {col.items.map(l => <div key={l} style={{ fontSize:13, marginBottom:6 }}>{l}</div>)}
            </div>
          ))}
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
