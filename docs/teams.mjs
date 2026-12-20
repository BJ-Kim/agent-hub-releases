// Only public, synthetic examples. Do not use credentials, project paths or a live agent here.
export const teams = [
  {
    id: 'shop-api',
    names: ['Minsu', 'Plan'],
    roles: ['developer', 'planner'],
    title: ['Software team', '개발 팀'],
    task: ['Find the refund bug. Leave the code as is.', '환불 오류 원인을 찾아줘. 아직 코드는 고치지 마.'],
    assignment: [
      'Minsu, trace the refund request through the API.',
      'Minsu에게 환불 요청 경로 분석을 맡길게요.',
    ],
    result: [
      'Found it. A partial refund clears the entire order balance.',
      '부분 환불인데 주문 잔액 전체가 차감돼요.',
    ],
    direct: ['@Plan What should we test before release?', '@Plan 출시 전에 뭘 테스트해야 해?'],
    reply: [
      'Test partial refunds, then a second refund on the same order.',
      '부분 환불 후 같은 주문을 다시 환불해 보세요.',
    ],
    follow: ['What about a duplicate request?', '중복 요청은 어떻게 확인해?'],
    answer: [
      'Retry the same request twice. The balance should change only once.',
      '같은 요청을 두 번 보내도 잔액은 한 번만 바뀌어야 해요.',
    ],
  },
  {
    id: 'landing-page',
    names: ['Sora', 'Kai'],
    roles: ['designer', 'marketer'],
    title: ['Launch team', '출시 팀'],
    task: ['Why is our download hard to find on mobile?', '모바일에서 다운로드 버튼이 왜 잘 안 보일까?'],
    assignment: [
      'Sora, check the layout at phone width.',
      'Sora에게 휴대폰 너비에서 배치를 확인해 달라고 할게요.',
    ],
    result: [
      'The hero video pushes the button below the first screen.',
      '소개 영상 때문에 버튼이 첫 화면 아래로 밀려나요.',
    ],
    direct: ['@Kai Suggest a clearer button label.', '@Kai 버튼에 어떤 문구를 넣으면 좋을까?'],
    reply: [
      'Try “Download for Mac”. It tells people what they will get.',
      '“Mac용 다운로드”를 추천해요. 지원 기기를 바로 알 수 있어요.',
    ],
    follow: ['Where should the requirements go?', '설치 조건은 어디에 넣을까?'],
    answer: [
      'Place “Apple Silicon · macOS 13+” under the button.',
      '버튼 아래에 “Apple Silicon · macOS 13 이상”을 넣어요.',
    ],
  },
  {
    id: 'trend-desk',
    names: ['Jin', 'Mia'],
    roles: ['reviewer', 'marketer'],
    title: ['Research team', '리서치 팀'],
    task: ['Check today’s trend report for duplicates.', '오늘 트렌드 보고서에 중복이 있는지 봐줘.'],
    assignment: ['Jin, compare the sources in the report.', 'Jin에게 보고서의 출처 비교를 맡길게요.'],
    result: [
      'Three headlines link to the same release. There are two unique stories.',
      '제목 세 개가 같은 발표를 다뤄요. 남는 소식은 두 건이에요.',
    ],
    direct: ['@Mia Which topic is worth a video?', '@Mia 어떤 주제를 영상으로 만들면 좋을까?'],
    reply: [
      'Show the new offline mode on a train with no Wi-Fi.',
      '와이파이가 없는 기차에서 새 오프라인 모드를 보여주세요.',
    ],
    follow: ['What should the opening shot be?', '첫 장면은 뭐가 좋을까?'],
    answer: [
      'Turn on airplane mode and open a saved project.',
      '비행기 모드를 켜고 저장한 프로젝트를 여는 장면이요.',
    ],
  },
];

export const automations = [
  [
    'Every weekday at 9am, review yesterday’s commits. Report only changes that need a closer look.',
    '평일 오전 9시마다 어제 커밋을 읽고 검토가 필요한 변경만 알려줘.',
  ],
  [
    'Every Monday at 10am, read the dependency report. Flag new failures only.',
    '월요일 오전 10시마다 의존성 보고서를 읽고 새 실패만 알려줘.',
  ],
  [
    'At 5pm each weekday, check the release checklist and report unfinished items only.',
    '평일 오후 5시마다 출시 체크리스트에서 미완료 항목만 알려줘.',
  ],
  [
    'Every day at noon, compare the latest trend report with yesterday’s. Only flag new topics.',
    '매일 낮 12시에 최신 트렌드 보고서와 어제 보고서를 비교하고 새 주제만 알려줘.',
  ],
  [
    'At 4pm every Friday, read this week’s meeting notes and list any unresolved decisions.',
    '매주 금요일 오후 4시에 이번 주 회의록을 읽고 결론 나지 않은 안건을 알려줘.',
  ],
];

export const engines = ['codex', 'claude'];
export const roles = ['developer', 'reviewer', 'planner', 'designer', 'marketer'];
export function commands(team, setup) {
  return team.names.map((name, i) => {
    const [role, engine] = setup[i];
    if (!roles.includes(role) || !engines.includes(engine)) throw new Error('Unknown role or engine');
    return '!hub agent add ' + [name, role, engine, 'read'].join(' ');
  });
}
