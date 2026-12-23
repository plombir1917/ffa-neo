/**
 * Фотографии академии. Все пути к снимкам собраны здесь, чтобы менять их в одном месте.
 *
 * Файлы `photo-*.jpg` собирает `scripts/grade.py`: единая цветокоррекция, до 2400 px.
 * Оригиналы из съёмки сохранены в `docs/photos-original/` и в сборку не попадают.
 *
 * `alt` — не подпись, а описание для тех, кто не видит картинку: озвучивается
 * скринридером и показывается, если фото не загрузилось.
 */
export type Photo = { src: string; alt: string };

export const photos = {
  coachTalk: {
    src: '/images/photo-talk-v3.jpg',
    alt: 'Тренер объясняет упражнение группе детей в форме «НЕО» в манеже',
  },
  coachBoard: {
    src: '/images/photo-board-v3.jpg',
    alt: 'Тренер с тактической доской разбирает упражнение с детьми в манеже',
  },
  kidsSmiling: {
    src: '/images/photo-smile-v3.jpg',
    alt: 'Два воспитанника академии в форме «НЕО» смеются на кромке поля',
  },
  teamTrophies: {
    src: '/images/photo-team-v3.jpg',
    alt: 'Команда академии с тренерами, флагом «НЕО», кубками и медалями после турнира',
  },
  academyDay: {
    src: '/images/photo-day-v3.jpg',
    alt: 'Тренеры и воспитанники академии на празднике у ворот',
  },
  cupCelebration: {
    src: '/images/photo-cup-v3.jpg',
    alt: 'Дети и тренер вместе поднимают кубок',
  },
  headCoach: {
    src: '/images/photo-head-v3.jpg',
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
