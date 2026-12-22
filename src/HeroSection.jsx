import { useEffect, useRef, useState } from 'react'
import { sessions, hours, title } from './event.js'

export function Schedule() {
  return <div className="schedule">
    <span className="year">2027年</span>
    <div className="days">
      {sessions.map(({ day, weekday }, i) =>
        <time key={day} dateTime={'2027-01-' + day + 'T21:00:00+09:00'} aria-label={'1月' + day + '日' + weekday + '曜日'}>
          {i === 0 && <span>1/</span>}{day}<span className="weekday">{weekday}</span>
        </time>
      )}
    </div>
    <span className="hours"><span>各日</span>{hours}</span>
  </div>
}

export function LineLink({ route, first = false }) {
  return <a className="line-link" href={route.lineUrl} data-line-cta="true"
    data-traffic-route={route.trafficRoute} data-line-destination={route.lineDestination}
    target="_blank" rel="noopener">
    <span>{first ? '公式LINEで参加案内を受け取る' : '公式LINEで無料参加を予約する'}</span>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
    </svg>
  </a>
}

// A short page may not scroll a full viewport. The button yields to the final link
// as soon as it enters view, including after an FAQ or the browser toolbar changes size.
export function StickyLink({ route }) {
  const [visible, setVisible] = useState(false)
  const dock = useRef(null)
  useEffect(() => {
    const hero = document.getElementById('section-01')
    const end = document.querySelector('#section-13 [data-line-cta]')
    const small = window.matchMedia('(max-width: 700px)')
    let frame = 0
    function measure() {
      frame = 0
      const height = window.visualViewport?.height || window.innerHeight
      const start = Math.max(height * .78, hero.offsetHeight - 57)
      const finalTop = end.getBoundingClientRect().top
      const focused = document.activeElement
      const nearFocus = focused?.matches('summary:focus-visible') &&
        focused.getBoundingClientRect().bottom > height - dock.current.offsetHeight
      setVisible(small.matches && window.scrollY >= start && finalTop > height && !nearFocus)
    }
    function request() {
      if (!frame) frame = window.requestAnimationFrame(measure)
    }
    const observer = new ResizeObserver(request)
    observer.observe(document.body)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    window.visualViewport?.addEventListener('resize', request)
    document.addEventListener('focusin', request)
    document.addEventListener('focusout', request)
    measure()
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      window.visualViewport?.removeEventListener('resize', request)
      document.removeEventListener('focusin', request)
      document.removeEventListener('focusout', request)
    }
  }, [])
  return <section id="sticky" ref={dock} className={visible ? 'dock shown' : 'dock'} inert={!visible} aria-hidden={!visible} aria-label="無料参加予約">
    <LineLink route={route}/>
  </section>
}

function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <svg className="artwork" viewBox="0 0 600 420" fill="none">
      <defs>
        <radialGradient id="contact-shadow"><stop stopColor="#3360bf" stopOpacity=".26"/><stop offset="1" stopColor="#337dff" stopOpacity="0"/></radialGradient>
        <clipPath id="key-outline">
          <path d="M7 249Q9 237 37 202Q45 187 69 184Q99 180 137 167L164 157Q190 149 201 172L250 268Q255 279 255 295L270 275Q277 265 294 271L376 298Q385 302 400 326Q405 333 399 345L356 444Q350 458 335 454L218 409Q205 404 209 391L226 353L91 395Q63 402 51 379L8 265Q5 257 7 249Z"/>
        </clipPath>
        <clipPath id="post-photo"><rect x="8" y="8" width="132" height="133" rx="12"/></clipPath>
        <linearGradient id="cardtop"><stop stopColor="#fe4773"/><stop offset="1" stopColor="#ff804c"/></linearGradient>
        <linearGradient id="dial" x1=".1" y1=".2" x2="1" y2=".9"><stop stopColor="#0fe1b1"/><stop offset="1" stopColor="#00b6b1"/></linearGradient>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#52dcec"/><stop offset=".5" stopColor="#597dff"/><stop offset="1" stopColor="#ae72ff"/></linearGradient>
      </defs>
      <g className="orbital">
        <ellipse cx="300" cy="225" rx="280" ry="104" transform="rotate(-19 300 225)" stroke="#fff" strokeWidth="3"/>
        <ellipse cx="300" cy="225" rx="289" ry="114" transform="rotate(-19 300 225)" stroke="#4c70f5" strokeWidth="1.8" opacity=".4" strokeDasharray="3 7" />
        <path d="M72 177C-17 121 107 89 107 124C107 159 6 143 50 61" fill="none" stroke="url(#ribbon)" strokeWidth="10" strokeLinecap="round"/>
        <path d="M457 354q33 35 57-10t60-8" fill="none" stroke="#ffb600" strokeWidth="10" strokeLinecap="round"/>
      </g>
      <g transform="translate(411 44) rotate(10 72 83)">
        <g className="mini-post">
          <rect width="148" height="173" rx="19" fill="white"/>
          <image href="./media/tote.webp" x="8" y="8" width="132" height="133" preserveAspectRatio="xMidYMid slice" clipPath="url(#post-photo)"/>
          <path fill="#ff4460" d="M24 162C1 147 22 142 24 151C33 142 42 151 24 162Z"/>
          <path stroke="#273766" strokeWidth="2.5" strokeLinejoin="round" d="M40 154a6 6 0 1 1 4 6l-5 1 2-4ZM59 149l14-1-5 13-3-6zM119 148h10v13l-5-4-5 4Z"/>
          <g className="heart">
            <path d="M123-18h38q13 0 13 14v22q0 14-13 14h-13l-12 10-1-10h-12q-13 0-13-14V-4q0-14 13-14Z" fill="url(#cardtop)"/>
            <path d="M142 22C103-4 137-13 142 1C155-14 175 1 142 22Z" fill="white"/>
          </g>
        </g>
      </g>
      <ellipse cx="316" cy="364" rx="185" ry="27" fill="url(#contact-shadow)"/>
      <g transform="translate(109 -77) scale(.884)">
        <g className="keys">
          <image width="410" height="512" href="./media/keys.webp" preserveAspectRatio="none" clipPath="url(#key-outline)"/>
        </g>
      </g>
      <g transform="translate(24 227) rotate(-11 87 62)">
        <g className="mini-form">
          <rect fill="white" width="163" height="120" rx="16"/>
          <path d="M0 16Q0 0 16 0H147Q163 0 163 16V25H0Z" fill="#2256e9"/>
          {[14,25,36].map(x=><circle key={x} cx={x} cy="12.5" r="3.2" fill="white"/>)}
          <path d="M20 47H76M20 64H114" stroke="#9bb6ef" strokeWidth="8" strokeLinecap="round"/>
          <rect x="17" y="80" width="126" height="23" rx="11.5" fill="#1460ff"/>
          <g className="tick">
            <circle cx="145" cy="21" r="31" fill="url(#dial)" stroke="white" strokeWidth="5"/>
            <path d="M132 21l9 9 17-19" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <path className="pointer" d="M104 89l45 14-18 7 11 18-10 6-10-19-14 12Z" fill="#ffdf37" stroke="#081e46" strokeWidth="4" strokeLinejoin="round"/>
        </g>
      </g>
      <g fill="#ffcc16" className="twinkle">
        <path d="M175 4Q179 37 214 41Q180 45 175 80Q171 45 136 41Q171 37 175 4Z"/>
        <path d="M136 58Q138 72 152 74Q138 76 136 90Q134 76 120 74Q134 72 136 58Z"/>
      </g>
      <path d="M525 222Q530 254 559 258Q529 261 525 294Q521 262 492 258Q521 253 525 222Z" fill="#8158ff" className="twinkle violet"/>
      <path d="M219 333l-10 23m28-11 5 20m-41-44-18 8" stroke="#ff5c50" strokeWidth="8" strokeLinecap="round" className="accent"/>
      <circle cx="396" cy="38" r="8" fill="#05c5a1"/><circle cx="96" cy="197" r="7" fill="#ff646d"/>
    </svg>
  </div>
}

export default function HeroSection({ route }) {
  return <section className="hero" id="section-01" aria-labelledby="course">
    <div className="cover frame">
      <header className="mast"><span className="brand">L.A.B +</span><span className="live">3夜連続・無料オンラインLIVE</span></header>
      <div className="lead">
        <p className="headline"><span>2027年は、</span><br/><strong>ゼロ<svg aria-hidden="true" viewBox="0 0 200 35" preserveAspectRatio="none"><path d="M7 28Q97 4 192 12L176 19Q62 16 12 34Z" fill="currentColor"/><path d="M6 19Q87 3 190 8" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none"/></svg></strong>から始める。</p>
        <p className="sub">AIで、仕事の選択肢を増やす3日間。</p>
      </div>
      <HeroArt />
    </div>
    <div className="hero-base">
      <div className="frame registration">
        <div className="when">
          <h1 id="course">{title}</h1>
          <Schedule />
        </div>
        <div className="action">
          <LineLink first route={route} />
          <p>視聴URLはLINEでお届け。いつでも解除できます。</p>
        </div>
      </div>
    </div>
  </section>
}
