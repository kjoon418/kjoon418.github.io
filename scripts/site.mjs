export const site = {
  name: "Watson's Blog",
  author: 'Dr. John H. Watson',
  description: '주인장이 직접 말아주는 개발 이야기',
  url: 'https://kjoon418.github.io',
  github: 'https://github.com/kjoon418',
};

export const categories = [
  { key: 'all', label: '전체', title: 'All', path: '/category/all/' },
  { key: 'tech', label: '기술', title: 'Tech', path: '/category/tech/' },
  { key: 'daily', label: '일상', title: 'Daily', path: '/category/daily/' },
  { key: 'retrospect', label: '회고', title: 'Retrospect', path: '/category/retrospect/' },
];

export const homeCategory = categories.find(({ key }) => key === 'tech');

export const series = [
  {
    key: 'system-design',
    title: '시스템 디자인',
    summary: '요구사항 정의부터 메시지 큐·로깅·스케줄러까지 시스템 설계의 선택과 이유 알아보기',
    featured: true,
    path: '/series/system-design/',
  },
];
