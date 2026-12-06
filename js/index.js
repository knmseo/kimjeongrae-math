// 홈 페이지 전용
{
class Component extends DCLogic {
  renderVals() {
    return {
      quick: [
        { kicker: '커리큘럼', title: '예비 고2 1년 로드맵', body: '겨울엔 수학Ⅰ과 수학Ⅱ·미적분 특강, 여름엔 수학Ⅱ. 1년 순서를 한눈에.', href: 'curriculum.html' },
        { kicker: '시간표', title: '겨울방학 반과 시간', body: '오전 클리닉, 정규반, 특강의 요일을 주간 시간표로 확인하세요.', href: 'schedule.html' },
        { kicker: '강의 영상', title: '보강은 영상으로', body: '결석한 수업은 영상으로 보강합니다. 밀린 과제는 다음 수업에서 검사합니다.', href: 'videos.html' },
        { kicker: '수강 신청', title: '상담 후 반 배정', body: '신청하시면 학부모님 번호로 상담 일정을 안내드립니다.', href: 'apply.html' }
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
