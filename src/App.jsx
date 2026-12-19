import HeroSection, { Schedule, LineLink, StickyLink } from './HeroSection.jsx'
import InterviewSection from './InterviewSection.jsx'
import { DEFAULT_LINE_ATTRIBUTION } from './line-routing.js'
import { sessions } from './event.js'
import './motion-lp.css'
import './mobile.css'

const audience = [
  'AIを試したけれど、仕事に活かせていない',
  '情報が多すぎて、何から始めるか迷う',
  '現場で使える手順をまとめて知りたい'
]

const faq = [
  ['本当に無料ですか？', 'はい、3日間とも参加費は無料です。公式LINEで視聴URLをお届けします。初めて友だち追加する方は、届いた質問にお答えください。'],
  ['初心者でもついていけますか？', 'はい。AIの基本から始めます。これから仕事に取り入れたい方も、安心してご参加ください。'],
  ['参加できない日がある場合は？', '各回とも当日のライブ配信限定です。後日ご覧いただけるアーカイブ配信はありません。']
]

function Outline() {
  return <div className="outline">
    <section aria-labelledby="audience-title">
      <h2 id="audience-title">こんな状態から一歩進みたい方へ</h2>
      <ul className="audience">
        {audience.map(text => <li key={text}>
          <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none">
            <path d="m2.5 10 5 5 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {text}
        </li>)}
      </ul>
      <p className="principle">難しい専門用語は使わず、明日からの仕事に<wbr/>AIを取り入れる手順を3日間で整理します。</p>
    </section>
    <section className="program" aria-labelledby="program-title">
      <h2 id="program-title">3夜連続LIVEでお届けすること</h2>
      <ol>
        {sessions.map(({ day, weekday, theme }) => <li key={day}>
          <span className="date">1/{day}<span className="weekday">{weekday}</span></span>
          <span>{theme}</span>
        </li>)}
      </ol>
    </section>
  </div>
}

function Join({ route }) {
  return <section className="join" id="section-13" aria-labelledby="join-title">
    <h2 id="join-title">開催概要・よくあるご質問</h2>
    <div className="join-inner">
      <div className="facts">
        <Schedule />
        <p>オンラインLIVE配信　参加無料</p>
      </div>
      <div className="faq">
        {faq.map(([question, answer]) => <details key={question} name="faq">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>)}
      </div>
      <div className="action">
        <LineLink route={route} />
        <p>タップすると、LINEの友だち追加画面が開きます。</p>
      </div>
    </div>
  </section>
}

export default function App({ lineAttribution: route = DEFAULT_LINE_ATTRIBUTION }) {
  return <main>
    <HeroSection route={route} />
    <div className="reading frame">
      <Outline />
      <InterviewSection />
      <Join route={route}/>
    </div>
    <StickyLink route={route}/>
  </main>
}
