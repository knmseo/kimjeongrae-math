// 홈 페이지 전용
{
// ----- 히어로 오른쪽: 수학 기호 더미 -----
// 기호가 한 번 떨어져 쌓이고 멈춥니다 (반복 없음). 움직임 줄이기 설정이면 처음부터 쌓인 상태로 보입니다.
// 기호를 바꾸려면 GLYPHS만 고치세요: [글자, 크기, 기울임 여부, 색 토큰]
const GLYPHS = [
  ['∫', 150, 0, 'sage-deep'], ['∑', 118, 0, 'sage-ink'], ['π', 96, 0, 'sage'], ['√', 108, 0, 'sage-deep'],
  ['∞', 92, 0, 'sage-light'], ['x', 104, 1, 'sage-ink'], ['∂', 90, 1, 'sage'], ['?', 112, 0, 'acc-light'],
  ['θ', 88, 1, 'sage-deep'], ['Δ', 92, 0, 'sage-light'], ['lim', 72, 0, 'sage-ink'], ['f', 112, 1, 'sage'],
  ['=', 84, 0, 'sage-deep'], ['y', 92, 1, 'sage-light'], ['÷', 80, 0, 'sage'], ['(', 120, 0, 'sage-deep'],
  [')', 120, 0, 'sage-ink'], ['dx', 76, 1, 'sage'], ['2', 86, 0, 'sage-deep'], ['n', 84, 1, 'sage-light'],
  ['+', 90, 0, 'sage-ink'], ['∫', 104, 0, 'sage-light'], ['×', 78, 0, 'sage-deep'], ['e', 82, 1, 'sage'],
  ['log', 64, 0, 'sage-deep'], ['π', 72, 0, 'sage-ink'], ['−', 80, 0, 'sage-light'], ['sin', 62, 0, 'sage'],
  ['3', 78, 0, 'sage-light'], ['∑', 84, 0, 'sage'], ['x', 70, 1, 'sage-deep'], ['0', 74, 0, 'sage-ink'],
  ['√', 80, 0, 'sage-light'], ['θ', 66, 1, 'sage-ink']
];

function rng(seed) { // 매번 같은 모양으로 쌓이도록 고정된 난수
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

function makePile(W, H) {
  const rand = rng(1093);
  const small = W < 440;
  const k = small ? W / 460 : Math.min(1.05, W / 540);
  const n = small ? 28 : GLYPHS.length;
  return GLYPHS.slice(0, n).map(([t, size, it, c], i) => {
    const s = size * k;
    const r = s * (t.length === 1 ? (/[()]/.test(t) ? 0.28 : 0.34) : 0.22 + 0.14 * t.length);
    const x = Math.min(W - r, Math.max(r, W / 2 + (rand() + rand() - 1) * W * 0.4));
    const y = -r - i * H * 0.06 - rand() * H * 0.3;
    return { t, s, it, c, r, x, y, px: x + (rand() - 0.5) * 2, py: y, rot: (rand() - 0.5) * 70 };
  });
}

function step(b, W, H) {
  for (const p of b) {
    const vx = (p.x - p.px) * 0.99, vy = (p.y - p.py) * 0.99;
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 0.55;
  }
  for (let it = 0; it < 5; it++) {
    for (let i = 0; i < b.length; i++) {
      const a = b[i];
      for (let j = i + 1; j < b.length; j++) {
        const c = b[j], dx = c.x - a.x, dy = c.y - a.y, min = a.r + c.r, d2 = dx * dx + dy * dy;
        if (d2 > 0 && d2 < min * min) {
          const d = Math.sqrt(d2), push = (min - d) / d / 2;
          a.x -= dx * push; a.y -= dy * push; c.x += dx * push; c.y += dy * push;
        }
      }
      if (a.y > H - a.r) { a.y = H - a.r; a.px += (a.x - a.px) * 0.6; }
      if (a.x < a.r) a.x = a.r; else if (a.x > W - a.r) a.x = W - a.r;
    }
  }
  let v = 0;
  for (const p of b) v = Math.max(v, Math.abs(p.x - p.px) + Math.abs(p.y - p.py));
  return v;
}

const view = (b) => b.map((p) => ({
  t: p.t,
  style: 'left: ' + p.x.toFixed(1) + 'px; top: ' + p.y.toFixed(1) + 'px; font-size: ' + p.s.toFixed(1) + 'px; color: var(--' + p.c + '); font-style: ' + (p.it ? 'italic' : 'normal') + '; transform: translate(-50%, -50%) rotate(' + p.rot.toFixed(1) + 'deg)'
}));

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { pile: [] }; }

  componentDidMount() {
    const box = document.querySelector('[data-pile]');
    if (!box) return;
    let w = 0, raf = 0;
    const build = (animate) => {
      cancelAnimationFrame(raf);
      const W = box.clientWidth, H = box.clientHeight;
      w = W;
      const b = makePile(W, H);
      if (!animate) {
        for (let i = 0; i < 900; i++) step(b, W, H);
        this.setState({ pile: view(b) });
        return;
      }
      let frames = 0, calm = 0;
      const tick = () => {
        const v = step(b, W, H) + step(b, W, H);
        this.setState({ pile: view(b) });
        frames++; calm = v < 0.08 ? calm + 1 : 0;
        if (calm < 20 && frames < 420) raf = requestAnimationFrame(tick);
      };
      tick();
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const go = () => build(!still);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    let t = 0;
    window.addEventListener('resize', () => {
      clearTimeout(t);
      t = setTimeout(() => { if (Math.abs(box.clientWidth - w) > 24) build(false); }, 200);
    });
  }

  renderVals() {
    return {
      pile: this.state.pile,
      care: [
        { title: '오전 클리닉', body: '등원하면 20문항 시험을 보고 그대로 자습합니다. 정규반 학생은 매일 나옵니다. 매일 오기 어려우면 요일을 정하고, 빠진 날의 시험지는 받지 않습니다.', fact: '두 달 40회 · 800문항' },
        { title: '문항 순서 설계', body: '연관된 문제는 나란히 놓고, 지난 개념은 간격을 두고 다시 만나게 합니다. 최근 수능 흐름의 킬러 문항은 이틀 간격으로 배치합니다.', fact: '시험지 순서는 선생님이 직접' },
        { title: '과제 검사', body: '학기 중에는 수업마다 100문제 안팎, 방학에는 40문제 정도입니다. 다 못 하면 끝날 때까지 남습니다. 풀이가 없거나 설명하지 못하면 수업에서 제외합니다.', fact: '학기 100문제 · 방학 40문제' },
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
