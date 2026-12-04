// 포트폴리오에 보이는 내용은 이 파일에서 수정합니다.
// 공개 저장소이므로 회사명은 익명(S증권, S카드)으로 적습니다.

export const profile = {
  name: '조호영',
  title: '금융·증권 풀스택 개발자',
  intro:
    '증권 차트와 조건검색, 카드 정산 배치, 공공 교육 플랫폼 운영까지 만들어 왔습니다. 차트와 시장 지도는 직접 만든 데모이고, 값은 모두 가상입니다.',
  github: 'https://github.com/92hoy',
  email: '', // 공개해도 되는 주소를 넣으면 연락처 타일에 표시됩니다.
}

export interface Job {
  company: string
  role: string
  period: string // 비워두면 화면에 표시하지 않습니다.
  tags: string[] // 기술 필터와 연결됩니다.
  detail: string
}

export const jobs: Job[] = [
  {
    company: 'S증권',
    role: '정보계 시스템 운영',
    period: '2026.08 ~',
    tags: ['Objective-C', 'Oracle'],
    detail: '내부통제 차세대 업그레이드 시스템(Objective-C, Oracle)을 운영합니다.',
  },
  {
    company: 'S카드',
    role: '풀스택 개발',
    period: '',
    tags: ['Vue', 'TypeScript', 'Java', 'Oracle'],
    detail:
      '대고객 이벤트와 청소년 서비스를 개발했고, 카드사 전문 통신(ISO/TCP)과 대용량 정산 배치를 구축했습니다.',
  },
  {
    company: '증권사 MTS 솔루션',
    role: '차트·조건검색',
    period: '',
    tags: ['Objective-C', 'Android', 'Oracle'],
    detail: '전문가차트를 포함해 8개 증권사의 MTS 차트와 조건검색 솔루션을 개발했습니다.',
  },
  {
    company: 'K-MOOC',
    role: '플랫폼 개발·운영',
    period: '2018.03 ~',
    tags: ['Python', 'MySQL', 'Docker', 'Vagrant'],
    detail:
      '관리자 페이지와 강좌 검수 시스템을 개발하고, Vagrant 환경을 Docker 컨테이너로 옮기고 실장비 모니터링을 구축했습니다.',
  },
]

export const skillGroups: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['Vue', 'TypeScript', 'HTML5 Canvas'] },
  { group: 'Backend', items: ['Java', 'Python'] },
  { group: 'Mobile', items: ['Objective-C', 'Android'] },
  { group: 'DB', items: ['Oracle', 'MySQL'] },
  { group: 'Infra', items: ['Docker', 'Vagrant'] },
]
