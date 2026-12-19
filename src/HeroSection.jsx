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
    <span>{first ? '公式LINEで無料参加の案内を受け取る' : '公式LINEで無料参加予約をする'}</span>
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
      const start = Math.min(height * 0.83, hero.offsetHeight - 80)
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

export default function HeroSection({ route }) {
  return <section className="hero" id="section-01" aria-labelledby="course">
    <div className="cover frame">
      <div className="lead">
        <header className="mast"><span className="brand">L.A.B +</span><span>3夜連続・無料オンラインLIVE</span></header>
        <p className="headline">2027年は、<br/><strong>ゼロ</strong>から始める。</p>
        <p className="sub">AIを「触る」だけで終わらせない。<br/>仕事の選択肢を増やす3日間の実践講座。</p>
      </div>
      <div className="key-art" aria-hidden="true">
        <img src="./media/keys.webp" alt="" width="1122" height="1402" fetchPriority="high"/>
      </div>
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
