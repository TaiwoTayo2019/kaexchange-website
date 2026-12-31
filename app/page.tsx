'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [faqOpen,     setFaqOpen]     = useState<number|null>(null)
  const [sendAmt,     setSendAmt]     = useState('500')
  const [rates,       setRates]       = useState({ GBP:1974 })
  const [isLive,      setIsLive]      = useState(false)
  const [subject,     setSubject]     = useState('')
  const [message,     setMessage]     = useState('')
  const [waitEmail,   setWaitEmail]   = useState('')

  // Planned prices: 1% of the market rate, plus 99p under £50. Same rules as the app.
  const rate = Math.floor(rates.GBP * 0.99)
  const fee = (parseFloat(sendAmt)||0) < 50 ? '£0.99' : 'Free'
  const recv = Math.round((parseFloat(sendAmt)||0) * rate)

  useEffect(()=>{
    fetch('https://open.er-api.com/v6/latest/NGN')
      .then(r=>r.json()).then(d=>{
        if(d?.rates){
          setRates({ GBP:Math.round(1/d.rates.GBP) })
          setIsLive(true)
        }
      }).catch(()=>{})
  },[])

  useEffect(()=>{
    document.body.style.overflow=(menuOpen||contactOpen)?'hidden':''
  },[menuOpen,contactOpen])

  function scrollTo(id:string){ setMenuOpen(false); setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}),300) }

  // There is no form service yet, so forms open the visitor's own email app. Nothing pretends to be saved.
  function email(subject:string, body:string){
    window.location.href=`mailto:hello@kaexchange.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const navLinks=[
    {label:'Why Us',id:'why'},
    {label:'How It Works',id:'how'},
    {label:'Routes',id:'corridors'},
    {label:'Security',id:'security'},
    {label:'FAQ',id:'faq'},
    {label:'Support',id:'support'},
  ]


  const faqs=[
    {q:'Can I send money today?',a:'Not yet. KaExchange is in testing and does not move real money. Join the waitlist and we will tell you when it opens.'},
    {q:'Is KaExchange licensed?',a:'Not yet. We will not take a single payment until the service is properly authorised. When it is, this page will name the licensed companies involved so you can check them yourself.'},
    {q:'Which route comes first?',a:'From the UK to Nigerian bank accounts. Other countries come later, one at a time.'},
    {q:'Will my family need the app?',a:'No. The plan is for naira to go straight into their own Nigerian bank account.'},
    {q:'What will it cost?',a:'Our plan is to keep 1% of the market exchange rate, with no fee on transfers of £50 or more and 99p below that. You will see all of it before you confirm. Final prices will be confirmed at launch.'},
    {q:'What will I need to sign up?',a:'You will need to be 18 or over, live in the UK, and have a valid passport, driving licence or national ID card.'},
  ]

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <a href="#" className="nav-logo"><div className="hex">K&gt;</div>KA<span>Exchange</span></a>
        <div className="nav-desktop-links">{navLinks.map(l=><a key={l.id} href={`#${l.id}`}>{l.label}</a>)}</div>
        <button className="nav-desktop-btn" onClick={()=>scrollTo('download')}>Join the Waitlist</button>
        <div className="hamburger" onClick={()=>setMenuOpen(true)}><span/><span/><span/></div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen&&(
        <div className="mobile-menu">
          <button className="mob-close-btn" onClick={()=>setMenuOpen(false)}>✕</button>
          {navLinks.map(l=><button key={l.id} className="mob-link" onClick={()=>scrollTo(l.id)}>{l.label}</button>)}
          <button className="mob-cta-btn" onClick={()=>scrollTo('download')}>Join the Waitlist</button>
        </div>
      )}

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-glow"/><div className="hero-glow2"/>
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-pill"><span className="pill-dot"/>🇬🇧 → 🇳🇬 Launching Soon</div>
            <h1>The smarter way to send<br/><em>money back home.</em></h1>
            <p className="hero-sub">
              Send from the UK straight to any Nigerian bank account.<br/>
              <strong style={{color:'rgba(255,255,255,0.9)'}}>Being built for Nigerians in the diaspora</strong> — by people who understand what home means.
            </p>
            <div className="hero-btns">
              <button className="btn-teal" onClick={()=>scrollTo('download')}>Join the Waitlist</button>
              <a href="#why" className="btn-outline">See What We Are Building</a>
            </div>
          </div>
          <div className="hero-calc-col"><div className="calc-wrap">
            <div className="calc-head">
              <span className="calc-title">See how it will work</span>
              <span className="live-badge"><span className="live-dot"/>{isLive?'Today, after our 1%':'Example rate'}</span>
            </div>
            <div className="calc-label">You Send</div>
            <div className="calc-input-row">
              <input
                type="number"
                value={sendAmt}
                onChange={e=>setSendAmt(e.target.value)}
                autoComplete="off"
              />
              <div className="curr-pill">
                <span style={{color:'#fff',fontWeight:700}}>🇬🇧 GBP</span>
              </div>
            </div>
            <div className="calc-rate-row">
              <span className="arrow">↓</span>
              <span className="calc-rate-text">1 GBP = {rate.toLocaleString()} NGN</span>
              <span className="arrow">↓</span>
            </div>
            <div className="calc-label">Recipient Gets</div>
            <div className="calc-result-row">
              <div><div className="res-label">They Would Receive</div></div>
              <div className="res-value">₦{recv.toLocaleString()}</div>
            </div>
            <div className="calc-fee-row">
              <span>Planned fee: <strong>{fee}</strong></span>
              <span>Example only. Not an offer.</span>
            </div>
            <button className="calc-cta" onClick={()=>scrollTo('download')}>Tell Me When It Opens →</button>
          </div></div>
        </div>
      </section>

      {/* MOBILE ONLY CALCULATOR */}
      <div className="calc-section"><div className="calc-wrap">
        <div className="calc-head">
          <span className="calc-title">See how it will work</span>
          <span className="live-badge"><span className="live-dot"/>{isLive?'Today, after our 1%':'Example rate'}</span>
        </div>
        <div className="calc-label">You Send</div>
        <div className="calc-input-row">
          <input
            type="number"
            value={sendAmt}
            onChange={e=>setSendAmt(e.target.value)}
            autoComplete="off"
          />
          <div className="curr-pill">
            <span style={{color:'#fff',fontWeight:700}}>🇬🇧 GBP</span>
          </div>
        </div>
        <div className="calc-rate-row">
          <span className="arrow">↓</span>
          <span className="calc-rate-text">1 GBP = {rate.toLocaleString()} NGN</span>
          <span className="arrow">↓</span>
        </div>
        <div className="calc-label">Recipient Gets</div>
        <div className="calc-result-row">
          <div><div className="res-label">They Would Receive</div></div>
          <div className="res-value">₦{recv.toLocaleString()}</div>
        </div>
        <div className="calc-fee-row">
          <span>Planned fee: <strong>{fee}</strong></span>
          <span>Example only. Not an offer.</span>
        </div>
        <button className="calc-cta" onClick={()=>scrollTo('download')}>Tell Me When It Opens →</button>
          </div></div>

      {/* WHY */}
      <section className="section diff-section" id="why">
        <div className="section-inner">
          <span className="tag">Why KaExchange</span>
          <h2>What we are building.</h2>
          <p className="sub">These are the promises we are designing around. We will only launch when we can keep them.</p>
          <div className="diff-grid">
            {[
              ['💸','The Full Price, First','You see the fee, the exchange rate and the exact naira amount before you confirm.'],
              ['🏦','Straight to Their Bank','Money goes to your family\'s own Nigerian bank account. They do not need our app.'],
              ['🔎','Check the Name Before You Send','The app shows the name on the account, so you can catch a wrong number before you pay.'],
              ['📍','Follow Every Step','See when your payment arrives and when the money is delivered.'],
              ['↩️','A Clear Refund Rule','If the bank cannot accept a transfer, you get everything back, including the fee.'],
              ['📒','Family Address Book','Save the people you send to and pick them next time without retyping bank details.'],
            ].map(([icon,title,desc])=>(
              <div key={title} className="diff-item">
                <div className="diff-icon">{icon}</div>
                <div className="diff-body"><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how">
        <div className="section-inner">
          <span className="tag">Simple Process</span>
          <h2 style={{color:'#fff'}}>How it will work.</h2>
          <p className="sub" style={{color:'rgba(255,255,255,0.55)'}}>Four steps, all in the app.</p>
          <div className="steps">
            {[
              ['1',false,'Create Your Account','Sign up with your UK mobile number and verify your identity with your ID and a selfie.'],
              ['2',false,'Add Your Family','Choose their bank and enter their account number. We show you the name on the account.'],
              ['3',false,'Add Money and Send','Add pounds by card or bank transfer. Check the fee, the rate and what will arrive, then send.'],
              ['✓',true,'Delivered','The money goes to their bank account and you get a receipt.'],
            ].map(([num,done,title,desc])=>(
              <div key={title as string} className="step">
                <div className={`step-num${done?' done':''}`}>{num}</div>
                <div className="step-body"><h3>{title as string}</h3><p>{desc as string}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORRIDORS */}
      <section className="corr-section" id="corridors">
        <div className="section-inner">
          <span className="tag">Routes</span>
          <h2>Starting with the UK to Nigeria.</h2>
          <p className="sub">We will open one route at a time, and only once each one is properly authorised.</p>
          <div className="corr-grid">
            {[
              ['🇬🇧','🇳🇬','UK → Nigeria','Pounds to any Nigerian bank account','First'],
              ['🇺🇸','🇳🇬','USA → Nigeria','Dollars to Nigerian bank accounts','Later'],
              ['🇪🇺','🇳🇬','Eurozone → Nigeria','Euros to Nigerian bank accounts','Later'],
              ['🇨🇦','🇳🇬','Canada → Nigeria','Canadian dollars to Nigerian bank accounts','Later'],
            ].map(([f,t,title,desc,when])=>(
              <div key={title as string} className="corr-item">
                <div className="corr-flags">{f}<span className="corr-arrow">→</span>{t}</div>
                <div className="corr-info">
                  <h4>{title as string}</h4>
                  <p>{desc as string}</p>
                </div>
                <span className="live-chip">{when}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <section className="security-section" id="security">
        <div className="section-inner">
          <span className="tag">Security</span>
          <h2 style={{color:'#fff'}}>Built to be safe from the start.</h2>
          <p className="sub" style={{color:'rgba(255,255,255,0.5)'}}>This is how the test version already works.</p>
          <div className="security-grid">
            {[
              ['🔑','Passwords and PINs','Stored in a scrambled form that nobody can read, including our own staff.'],
              ['🔢','A PIN for Every Transfer','Five wrong tries lock it, so nobody can guess their way in.'],
              ['📘','Every Penny Accounted For','Each payment is recorded twice and must balance. Records cannot be edited or deleted.'],
              ['🪪','Identity Checks First','Nobody can send money until their identity has been verified.'],
              ['💳','No Card Details Held','A licensed payment company will handle card payments. We will never ask for your card PIN.'],
              ['📏','Sending Limits','Limits per transfer and per day help protect you if your phone is stolen.'],
            ].map(([icon,title,desc])=>(
              <div key={title as string} className="sec-item">
                <span className="sec-icon">{icon}</span>
                <h4>{title as string}</h4>
                <p>{desc as string}</p>
              </div>
            ))}
          </div>
          <div className="compliance-bar">
            <h4>Where we are with licensing</h4>
            <p style={{color:'rgba(255,255,255,0.75)',lineHeight:1.7,fontSize:'0.92rem',margin:0}}>KaExchange is not yet authorised to provide payment services and does not accept or send money. We are building in test mode and will launch only with the right authorisation in place.</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="section-inner">
          <span className="tag">About KaExchange</span>
          <h2>Sending money home<br/>should be simple.</h2>
          <p className="sub">Too many Nigerians abroad deal with unclear fees, delayed transfers and unhelpful support. KaExchange is being built to fix that.</p>
          <div className="values-grid">
            {[
              ['🎯','Clear Prices','You know the exact cost before you send.'],
              ['🤍','Family First','Designed around what Nigerian families need.'],
              ['🧾','Honest Updates','If something goes wrong, we say so and tell you what happens next.'],
              ['🌍','Built for Nigerians','Made with Nigerian banks, names and families in mind.'],
            ].map(([i,t,d])=>(
              <div key={t as string} className="val-item"><div className="vi">{i}</div><h4>{t as string}</h4><p>{d as string}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" id="faq">
        <div style={{maxWidth:1100,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:32}}>
            <span className="tag">Common Questions</span>
            <h2 style={{fontFamily:'var(--sora)',fontSize:'clamp(1.6rem,4vw,2.6rem)',fontWeight:800,lineHeight:1.18}}>Everything you need to know.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f,i)=>(
              <div key={i} className="faq-item">
                <button className="faq-q" onClick={()=>setFaqOpen(faqOpen===i?null:i)}>
                  {f.q}<span className={`faq-icon${faqOpen===i?' open':''}`}>+</span>
                </button>
                {faqOpen===i&&<div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="section" id="support">
        <div className="section-inner">
          <div style={{textAlign:'center'}}>
            <span className="tag">Contact</span>
            <h2>Talk to us.</h2>
            <p className="sub">Questions, ideas or a partnership? We would like to hear from you.</p>
          </div>
          <div className="support-list">
            {[
              {i:'💬',t:'Send a Message',d:'Tell us what you need and we will reply by email.',a:()=>setContactOpen(true),l:'Write to us →'},
              {i:'📖',t:'Common Questions',d:'What KaExchange will do, what it will cost and when it opens.',a:()=>scrollTo('faq'),l:'Read the answers →'},
              {i:'📧',t:'Email',d:'Prefer email? Write to hello@kaexchange.co.uk.',a:()=>email('KaExchange question',''),l:'hello@kaexchange.co.uk →'},
            ].map(c=>(
              <div key={c.t} className="support-card">
                <div className="sup-icon">{c.i}</div>
                <div><h4>{c.t}</h4><p>{c.d}</p><button className="sup-link" onClick={c.a}>{c.l}</button></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOWNLOAD */}
      <section className="dl-section" id="download">
        <div className="dl-glow"/>
        <div className="dl-inner">
          <div className="avail-badge">🇬🇧 → 🇳🇬 Launching Soon</div>
          <h2 style={{fontFamily:'var(--sora)',fontSize:'clamp(1.6rem,4vw,2.6rem)',fontWeight:800,color:'#fff',marginBottom:12,lineHeight:1.18}}>Be first to know<br/>when we open.</h2>
          <p className="sub" style={{color:'rgba(255,255,255,0.55)'}}>Leave your email and we will write to you when UK to Nigeria transfers open. No spam.</p>
          <div className="waitlist">
            <input type="email" placeholder="Enter your email" value={waitEmail} onChange={e=>setWaitEmail(e.target.value)}/>
            <button onClick={()=>{if(waitEmail)email('Join the KaExchange waitlist',`Please add me to the waitlist: ${waitEmail}`)}}>
              Join Waitlist
            </button>
          </div>
          <p style={{fontSize:'0.78rem',color:'rgba(255,255,255,0.45)',marginTop:12}}>This opens your email app. Press send to join.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-logo"><div className="hex">K&gt;</div>KA<span>Exchange</span></div>
            <p className="footer-desc">Money transfers from the UK to Nigeria. In testing, launching soon.</p>
            <p style={{fontSize:'0.78rem',color:'rgba(255,255,255,0.65)',lineHeight:1.6}}>KaExchange is not yet authorised to provide payment services and does not accept or send money.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col"><h5>Explore</h5>{navLinks.map(l=><a key={l.id} href={`#${l.id}`}>{l.label}</a>)}</div>
            <div className="footer-col"><h5>Contact</h5><a href="mailto:hello@kaexchange.co.uk">hello@kaexchange.co.uk</a></div>
          </div>
          <div className="footer-bottom-row">
            <div className="footer-bottom">
              <p style={{color:'rgba(255,255,255,0.65)',lineHeight:1.7,marginBottom:8}}>KaExchange is a trading name of KAEXCHANGE LIMITED, a company registered in England and Wales. Company number 16729087. Registered office: 19 Dunmore, Guildford, GU2 8LA.</p>
              <p>© KAEXCHANGE LIMITED. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* CONTACT MODAL */}
      {contactOpen&&(
        <div className="overlay" onClick={e=>{if(e.target===e.currentTarget)setContactOpen(false)}}>
          <div className="sheet">
            <div className="sheet-handle"/>
            <button className="sheet-close" onClick={()=>setContactOpen(false)}>×</button>
            <div className="sheet-title">Send a message</div>
            <p className="sheet-sub">This opens your email app with your message ready to send.</p>
            <div className="form-group"><label>Subject</label><input type="text" value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. Partnership"/></div>
            <div className="form-group"><label>Message</label><textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="How can we help?"/></div>
            <button className="form-submit" onClick={()=>{email(subject||'KaExchange question',message);setContactOpen(false)}}>
              Open my email
            </button>
          </div>
        </div>
      )}

    </>
  )
}
