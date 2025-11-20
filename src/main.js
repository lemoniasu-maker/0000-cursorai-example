import './style.css'

const experiences = [
  {
    title: '컬러랩 Creative Technologist',
    period: '2022 - 현재',
    description:
      '인터랙티브 설치 작품과 웹 기반 브랜딩 경험을 기획하고, 화려한 색감을 살린 사용자 경험을 만들어왔어요.',
  },
  {
    title: '프리랜서 디지털 디자이너',
    period: '2020 - 2022',
    description:
      '스타트업과 협업하며 브랜드 사이트, 모션 그래픽, 프로모션 페이지 등을 디자인·개발했습니다.',
  },
  {
    title: 'UI/UX 스터디 리더',
    period: '2019 - 2020',
    description:
      '주 1회 디자인 스터디를 열어 프로토타이핑, 마이크로 인터랙션, 컬러 시스템에 대해 나눴어요.',
  },
]

const experienceList = experiences
  .map(
    ({ title, period, description }) => `
      <article class="experience-card">
        <header>
          <h3>${title}</h3>
          <span class="period">${period}</span>
        </header>
        <p>${description}</p>
      </article>
    `,
  )
  .join('')

document.querySelector('#app').innerHTML = `
  <main class="profile">
    <section class="hero glass">
      <p class="eyebrow">반짝이는 색감으로 이야기를 전하는 사람</p>
      <h1>나만의 자기소개 페이지</h1>
      <p class="lead">
        이 공간에 당신의 목소리를 가득 채워보세요. 좋아하는 작업 스타일, 영감을 주는 문장,
        앞으로의 목표까지 모두 자유롭게 담을 수 있어요.
      </p>
      <div class="hero-tags">
        <span class="tag neon-pink">Creative</span>
        <span class="tag neon-cyan">Multicolor</span>
        <span class="tag neon-yellow">Portfolio</span>
      </div>
    </section>

    <section class="about glass">
      <h2>내 소개</h2>
      <p>
        간단한 한 줄 소개부터 취미, 작업 철학, 좋아하는 컬러 팔레트까지 마음껏 적어보세요.
        아래 문단을 직접 수정하면 나만의 이야기가 담긴 공간이 됩니다.
      </p>
      <p class="placeholder">
        예시) “감각적인 색 조합과 부드러운 인터랙션을 연구하는 디지털 크리에이터,
        여행과 사진에서 영감을 받아 다채로운 경험을 디자인합니다.”
      </p>
    </section>

    <section class="experience glass">
      <div class="section-heading">
        <h2>활동한 경력</h2>
        <p>프로젝트, 회사, 스터디 등 기억에 남는 이력을 자유롭게 추가하세요.</p>
      </div>
      <div class="experience-list">
        ${experienceList}
      </div>
    </section>
  </main>
`
