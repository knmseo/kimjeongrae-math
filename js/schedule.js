// 시간표 페이지 전용
// 요일을 고르면 그날의 오전 · 오후 · 저녁이 타임라인으로 보입니다. 오른쪽은 한 주 전체.
// 시각은 아직 확정 전이라 오전/오후/저녁으로만 표시합니다.
{
const DAYS = ['월', '화', '수', '목', '금', '토'];
const SLOTS = ['오전', '오후', '저녁'];
const C = [
  { key: 'k-cli', name: '오전 클리닉', days: [0, 1, 2, 3, 4], slot: '오전', subject: '20문항 테스트 · 자습' },
  { key: 'k-spe', name: '겨울 특강', days: [0, 2, 4], slot: '오후', subject: '1월 수학Ⅱ · 2월 미적분' },
  { key: 'k-reg', name: 'HYPER 정규반', days: [2, 5], slot: '저녁', subject: '수학Ⅰ (2월 중순부터 기하 개념)' }
];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const t = (new Date().getDay() + 6) % 7; // 월=0
    this.state = { day: t < 6 ? t : 2 };
  }
  renderVals() {
    const day = this.state.day;
    const pick = (i) => () => this.setState({ day: i });
    const dayTabs = DAYS.map((label, i) => ({ label, on: i === day ? 'true' : 'false', pick: pick(i) }));
    const slots = SLOTS.map((label) => {
      const items = C.filter((c) => c.slot === label && c.days.includes(day));
      return { label, items, empty: !items.length, cls: items.length ? 'has' : 'is-empty' };
    });
    const weekHead = DAYS.map((label, i) => ({ label, cls: 'wk2-d' + (i === day ? ' is-day' : ''), pick: pick(i) }));
    const weekRows = SLOTS.map((label) => ({
      label,
      cells: DAYS.map((d, i) => {
        const c = C.find((x) => x.slot === label && x.days.includes(i));
        return { cls: 'wk2-c ' + (c ? c.key : 'none') + (i === day ? ' is-day' : ''), pick: pick(i), label: d + '요일 ' + label + ': ' + (c ? c.name : '수업 없음') };
      })
    }));
    const classes = C.map((c) => ({ ...c, dayChips: DAYS.map((d, i) => ({ label: d, cls: c.days.includes(i) ? 'on' : '' })) }));
    return { dayTabs, slots, weekHead, weekRows, classes };
  }
}
window.Component = Component;
}
