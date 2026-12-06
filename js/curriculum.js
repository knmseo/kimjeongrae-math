// 커리큘럼 페이지 전용
// 타임라인: 왼쪽 단계를 누르면 오른쪽 카드가 바뀝니다. 단계 간격과 카드 높이는 고정입니다.
// months: 1년 띠에 표시할 달 (없으면 띠를 숨김). now: 지금 모집 중인 단계
{
const ROAD = {
  reg: [
    { season: '겨울방학', months: '12–2월', mm: [12, 1, 2], now: true, title: '수학Ⅰ 완성', topics: ['수학Ⅰ 전 단원', '수학Ⅰ 킬러', '기하 개념 40분 × 5회', '오전 클리닉 20문항'], body: '수학Ⅰ을 학기 전에 끝냅니다.\n2월 중순부터는 하루 40분씩 기하 개념을 봅니다.' },
    { season: '1학기', months: '3–7월', mm: [3, 4, 5, 6, 7], title: '수학Ⅰ 내신', topics: ['학교별 내신', '수학Ⅰ 킬러', '수업당 과제 100문제 안팎'], body: '겨울에 다 풀어 본 유형이라\n학기 중 처음 보는 킬러가 없습니다.' },
    { season: '여름방학', months: '7–8월', mm: [7, 8], title: '수학Ⅱ', topics: ['수학Ⅱ 개념', '수학Ⅱ 킬러', '오전 심화 문풀 주 2회'], body: '정규반은 수학Ⅱ로 넘어갑니다.\n오전에는 킬러만 푸는 심화 문풀을 엽니다.' },
    { season: '2학기', months: '9–12월', mm: [9, 10, 11, 12], title: '수학Ⅱ 내신', topics: ['학교별 내신', '수능 기출'], body: '수능은 수학Ⅱ에서 갈립니다.\n3학년에 확통을 고르면 이때 반을 옮깁니다.' }
  ],
  spe: [
    { season: '겨울방학', months: '1월', mm: [1], now: true, title: '수학Ⅱ 특강', topics: ['고3 수준 심화', '킬러 해석', '월·수·금 오후'], body: '수학Ⅱ를 두 번 이상 공부한 학생 대상입니다.\n한 번만 했다면 기말 후 인강을 다시 보고 오세요.' },
    { season: '겨울방학', months: '2월', mm: [2], title: '미적분 특강', topics: ['노베이스 기준', '3주 반 (작년 2주)', '월·수·금 오후'], body: '처음 배우는 학생 기준으로 진행합니다.\n미적분이 최상위 등급을 가르기 때문에 기간을 늘렸습니다.' },
    { season: '1학기', months: '시험 4–5주 전', mm: null, title: '확률과 통계 내신', topics: ['주 1회', '학교별 내신 대비'], body: '방학엔 인강 하나면 충분합니다.\n학기 중 시험 4–5주 전부터 따로 수업합니다.' },
    { season: '여름방학', months: '7–8월', mm: [7, 8], title: '미적분 특강', topics: ['주 3회 · 10회', '오전 수학Ⅱ 킬러 문풀 주 2회'], body: '여름에는 미적분 특강을 주 3회 엽니다.\n오전에는 킬러만 푸는 수학Ⅱ 심화 문풀을 함께 엽니다.' }
  ]
};
const TRACKS = [['reg', 'HYPER 정규반'], ['spe', '특강']];

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { track: 'reg', sel: 0 }; }
  renderVals() {
    const { track, sel } = this.state;
    const tracks = TRACKS.map(([k, label]) => ({
      label, on: track === k ? 'true' : 'false',
      pick: () => { if (this.state.track !== k) this.setState({ track: k, sel: 0 }); }
    }));
    const steps = ROAD[track].map((r, i) => {
      const on = i === sel;
      const set = new Set(r.mm || []);
      return {
        ...r, on: on ? 'true' : 'false', hidden: on ? 'false' : 'true', now: !!r.now,
        cls: on ? 'is-on' : '',
        pick: () => this.setState({ sel: i }),
        yearLabel: r.mm ? '1년 중 ' + r.months : '',
        year: Array.from({ length: 12 }, (_, k) => ({ n: k + 1, cls: (set.has(k + 1) ? 'on' : '') + (r.mm ? '' : ' off') }))
      };
    });
    const day = [
      { when: '오전', title: '오전 클리닉', body: '입실 체크 후 그날의 20문항 테스트를 봅니다.' },
      { when: '오전', title: '자기 공부', body: '테스트가 끝나면 그 자리에서 자기 공부를 이어 갑니다.' },
      { when: '오후 · 저녁', title: '정규 · 특강 수업', body: '같은 킬러도 한 가지 해석으로 일관되게 풉니다.' },
      { when: '수업 후', title: '과제', body: '수업당 100문제, 방학엔 40문제.\n못 끝내면 남아서 끝냅니다.' }
    ];
    return { tracks, steps, day };
  }
}
window.Component = Component;
}
