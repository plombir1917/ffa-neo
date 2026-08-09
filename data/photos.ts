/**
 * Фотографии академии. Все пути к снимкам собраны здесь, чтобы менять их в одном месте.
 *
 * Файлы лежат в `public/images/`, ужаты до 1600 px по длинной стороне.
 * Оригиналы из съёмки сохранены в `docs/photos-original/` и в сборку не попадают.
 *
 * `alt` — не подпись, а описание для тех, кто не видит картинку: озвучивается
 * скринридером и показывается, если фото не загрузилось.
 */
export type Photo = { src: string; alt: string };

export const photos = {
  heroBall: {
    src: '/images/ball-juggling.png',
    alt: 'Воспитанник академии набивает мяч на поле стадиона',
  },
  coachTactics: {
    src: '/images/coach-tactics.png',
    alt: 'Тренер разбирает игровую ситуацию по тактической доске с группой детей в манеже',
  },
  kidsSmiling: {
    src: '/images/kids-smiling.png',
    alt: 'Два воспитанника академии в форме «НЕО» смеются на кромке поля',
  },
  teamTrophies: {
    src: '/images/team-trophies.png',
    alt: 'Команда академии с тренерами, флагом «НЕО», кубками и медалями после турнира',
  },
  academyDay: {
    src: '/images/academy-day.png',
    alt: 'Тренеры и воспитанники академии на празднике у ворот',
  },
  cupCelebration: {
    src: '/images/cup-celebration.png',
    alt: 'Дети и тренер вместе поднимают кубок',
  },
  headCoach: {
    src: '/images/main-coach.jpg',
    alt: 'Илья Николаевич, главный тренер академии «НЕО», на фоне трибун стадиона',
  },
} satisfies Record<string, Photo>;

/**
 * Полоса кадров в галерее — квадратная, а снимки горизонтальные.
 * Если отдавать туда обычные файлы, `object-fit: cover` срежет их по высоте:
 * из присланных браузеру пикселей в плитку попадёт меньше половины, и фото поплывёт.
 * Поэтому для галереи лежат заранее нарезанные квадраты — браузер получает ровно то,
 * что видит. Нарезка: `sharp(...).resize({ fit: 'cover', position: 'attention' })`.
 */
export const gallery: Photo[] = [
  { src: '/images/cup-celebration-sq.jpg', alt: photos.cupCelebration.alt },
  { src: '/images/academy-day-sq.jpg', alt: photos.academyDay.alt },
  { src: '/images/kids-smiling-sq.jpg', alt: photos.kidsSmiling.alt },
  { src: '/images/team-trophies-sq.jpg', alt: photos.teamTrophies.alt },
];
