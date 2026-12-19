const speakers = [
  { name: '五十嵐 邦夫', image: 'igarashi', width: 1620, height: 911,
    lines: ['宿と飲食店の経営者。', 'AIで店舗運営を効率化。'] },
  { name: '石丸 篤史', image: 'ishimaru', width: 720, height: 826,
    lines: ['Webデザイナー。', '制作や発信にAIを活用。'] }
]

export default function InterviewSection() {
  return <section className="speakers" aria-labelledby="teachers">
    <h2 id="teachers">登壇講師</h2>
    <div className="duo">
      {speakers.map(person => <article className={'teacher ' + person.image} key={person.image}>
        <div className="portrait">
          <img src={'./media/' + person.image + '.webp'} alt={person.name}
            width={person.width} height={person.height} loading="lazy"/>
        </div>
        <h3>{person.name}</h3>
        <p>{person.lines[0]}<br/>{person.lines[1]}</p>
      </article>)}
    </div>
    <p className="voices">現場で実際に使っている方法をお話しします。</p>
  </section>
}
