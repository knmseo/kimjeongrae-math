// 홈 페이지 전용
{
const SECS = [
  ['top', '처음'], ['clinic', '오전 클리닉'], ['csat', '수능'], ['homework', '과제'],
  ['care', '학습 관리'], ['teacher', '선생님'], ['reviews', '후기'], ['notice', '공지']
];

// 오전 클리닉 시험지 예시 (데모). WRONG = 틀린 문항 번호
const TOPICS = ['지수', '로그', '지수함수', '로그함수', '지수 방정식', '삼각함수', '삼각함수 그래프', '사인법칙', '코사인법칙', '등차수열',
  '등비수열', '수열의 합', '시그마', '귀납적 정의', '로그함수', '지수·로그 활용', '삼각함수 활용', '수열 킬러', '등차·등비 복합', '지수함수 킬러'];
const WRONG = [5, 13, 18];

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { cur: 0 }; }

  componentDidMount() {
    const els = SECS.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { const i = els.indexOf(e.target); if (i >= 0 && i !== this.state.cur) this.setState({ cur: i }); }
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
  }

  renderVals() {
    const cur = this.state.cur;
    return {
      secs: SECS.map(([id, label], i) => ({
        label, cur: i === cur ? 'true' : null,
        go: () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: 'start' }); }
      })),
      sheet: TOPICS.map((t, i) => {
        const n = i + 1, wrong = WRONG.includes(n);
        return { n, t, cls: wrong ? 'is-wrong' : '', m: wrong ? '✕' : '✓', mlabel: wrong ? '틀림' : '맞음' };
      }),
      care: [
        { title: '오전 클리닉', body: '등원하면 20문항 시험을 보고 그대로 자습합니다. 정규반 학생은 매일 나옵니다. 매일 오기 어려우면 요일을 정하고, 빠진 날의 시험지는 받지 않습니다.', fact: '두 달 40회 · 800문항' },
        { title: '문항 순서 설계', body: '연관된 문제는 나란히 놓고, 지난 개념은 간격을 두고 다시 만나게 합니다. 최근 수능 흐름의 킬러 문항은 이틀 간격으로 배치합니다.', fact: '시험지 순서는 선생님이 직접' },
        { title: '과제 검사', body: '다 못 하면 끝날 때까지 남습니다. 풀이가 없거나 설명하지 못하면 수업에서 제외합니다.', fact: '학기 100문제 · 방학 40문제' },
        { title: '보강', body: '결석한 수업은 영상으로 보강합니다. 밀린 과제는 다음 수업에서 그대로 검사합니다.', fact: '영상 보강 · 다음 수업 검사' }
      ],
      reviews: [
        { quote: '[수강후기 원문에서 발췌 예정]', who: '[학교 · 이니셜]' },
        { quote: '[수강후기 원문에서 발췌 예정]', who: '[학교 · 이니셜]' },
        { quote: '[수강후기 원문에서 발췌 예정]', who: '[학교 · 이니셜]' }
      ],
      notices: [
        { title: '겨울방학 오전 클리닉 운영 안내', date: '11.27' },
        { title: '겨울방학 특강: 1월 수학Ⅱ, 2월 미적분', date: '11.20' },
        { title: '과제와 보강 규정 안내', date: '11.13' }
      ]
    };
  }
}
window.Component = Component;
}
