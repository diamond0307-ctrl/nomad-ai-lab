const speakers = [
  { name: '五十嵐 邦夫', image: 'igarashi', width: 1620, height: 911,
    role: '経営者／起業家',
    bio: '日本の建設会社で25年間、設計・営業に携わった後、インドネシア・バリ島で起業。現在はヴィラと日本食レストランを経営。事業運営にAIを導入し、日本とバリ島を行き来しながら経営できる仕組みを構築している。' },
  { name: '石丸 篤史', image: 'ishimaru', width: 720, height: 826,
    role: <>デザイナー兼<wbr/>クリエイティブディレクター</>,
    bio: 'ユニクロのTシャツデザインをはじめ、企業ロゴやブランドのビジュアルデザインを手がける。現在はAIを活用し、Webサイトや広告、SNS向けのクリエイティブを制作している。' }
]

const profileStyles = `
  .speakers .duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch;row-gap:0}
  .speakers .teacher{display:grid;grid-row:span 4;grid-template-rows:subgrid;min-width:0}
  .teacher .teacher-role{color:var(--blue);font-weight:750;font-size:min(.92em,16px);line-height:1.5;word-break:keep-all;overflow-wrap:anywhere}
  .teacher .teacher-bio{margin-top:.8em;text-align:left;font-size:.96em;line-height:1.8;text-wrap:pretty}
  @media(max-width:700px){
    .speakers .duo{grid-template-columns:minmax(0,1fr);row-gap:1.75em;padding-inline:.45em}
    .speakers .teacher{grid-row:auto;grid-template-columns:min(23vw,108px) minmax(0,1fr);grid-template-rows:auto auto auto;column-gap:1.15em;text-align:left}
    .teacher .portrait{grid-row:1/3;align-self:center;width:100%}
    .teacher h3{align-self:end;margin:0 0 .12em}
    .teacher .teacher-bio{grid-column:1/-1;font-size:1em}
  }
`

export default function InterviewSection() {
  return <section className="speakers" aria-labelledby="teachers">
    <style>{profileStyles}</style>
    <div className="intro-teachers"><h2 id="teachers">登壇講師</h2><p className="voices">「AI、何から始める？」に<br/>仕事の実例でお答えします。</p></div>
    <div className="duo">
      {speakers.map(person => <article className={'teacher ' + person.image} key={person.image}>
        <div className="portrait">
          <img src={'./media/' + person.image + '.webp'} alt={person.name}
            width={person.width} height={person.height} loading="lazy"/>
        </div>
        <h3>{person.name}</h3>
        <p className="teacher-role">{person.role}</p>
        <p className="teacher-bio">{person.bio}</p>
      </article>)}
    </div>
  </section>
}
