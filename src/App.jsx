import HeroSection, { Schedule, LineLink, StickyLink } from './HeroSection.jsx'
import { useEffect } from 'react'
import InterviewSection from './InterviewSection.jsx'
import { DEFAULT_LINE_ATTRIBUTION } from './line-routing.js'
import { sessions } from './event.js'
import './motion-lp.css'
import './mobile.css'

const faq = [
  ['本当に無料ですか？', 'はい、3日間とも無料です。公式LINEで視聴URLをお届けします。初めて友だち追加する方は、届いた質問にお答えください。'],
  ['初心者でもついていけますか？', 'はい。専門用語を避け、AIの基本から、実際の仕事に取り入れる手順をお話しします。'],
  ['見逃し配信はありますか？', '各回とも当日のライブ限定です。アーカイブ配信はありません。']
]
function DayIcon({day}){
  return <svg viewBox="0 0 48 48" aria-hidden="true" stroke="currentColor" strokeWidth="2.65" strokeLinecap="round" strokeLinejoin="round" fill="none">
    {day===25?<><path d="M16 32c0-7-6-6-6-15a13 13 0 0 1 26 0c0 9-6 8-6 15ZM18 37h10m-8 5h6M23 32V20l5-5m-5 5-5-5"/><path d="M36 6l3-3M8 25l-4 2m36-4 4 2"/></>
    :day===26?<><rect x="4" y="7" width="39" height="29" rx="4" fill="white"/><path d="M5 16h37m-31-4h1m5 0h1"/><path d="M21 21l18 7-7 3 6 9-5 3-6-9-5 5Z" fill="#ffda25"/></>
    :<><path d="M26 32c11-6 16-16 16-28-11 0-22 6-28 16L12 26l8 8z" fill="white"/><path d="M15 19H8l-5 9 9-2M28 31v8l-9 5 2-10M7 36l-3 4m10-3-5 6"/><circle cx="30" cy="16" r="4"/></>}
  </svg>
}
function Program(){
  return <section className="program" aria-labelledby="program-title">
    <h2 id="program-title"><em>3夜</em>で学ぶこと</h2>
    <ol>{sessions.map(({day,weekday,theme})=><li key={day}>
      <span className="day-art"><DayIcon day={day}/></span>
      <div><span className="date">1/{day}<span className="weekday">{weekday}</span></span><p>{theme}</p></div>
    </li>)}</ol>
  </section>
}

function Join({route}){
  return <section className="join" id="section-13" aria-labelledby="join-title">
    <div className="frame join-inner">
      <div className="faq"><h2 id="join-title">よくあるご質問</h2>
        {faq.map(([question,answer])=><details name="faq" key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </div>
      <div className="last-call">
        <h2>3夜連続・オンラインLIVE</h2>
        <Schedule/>
        <p className="conditions">参加無料　／　当日ライブ限定</p>
        <div className="action">
          <LineLink route={route}/>
          <p>LINEの友だち追加画面が開きます。</p>
        </div>
      </div>
    </div>
  </section>
}

export default function App({lineAttribution:route=DEFAULT_LINE_ATTRIBUTION}){
  useEffect(()=>{
    if(!window.IntersectionObserver)return
    const io=new IntersectionObserver(rows=>rows.forEach(row=>{
      if(row.isIntersecting){row.target.classList.add('arrived');io.unobserve(row.target)}
    }),{threshold:.18})
    document.querySelectorAll('.program, .speakers').forEach(x=>io.observe(x))
    return ()=>io.disconnect()
  },[])
  return <main>
    <HeroSection route={route}/>
    <div className="reading frame">
      <Program/>
      <InterviewSection/>
    </div>
    <Join route={route}/>
    <StickyLink route={route}/>
  </main>
}
