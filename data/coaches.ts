/**
 * Тренерский состав.
 *
 * Подтверждён только главный тренер — Илья Николаевич.
 * TODO: заказчику — прислать ФИО, должности, короткое био и фото остальных тренеров.
 * Карточки-заглушки ниже показывают структуру: заполнить `name`, `bio`, `photo` — и всё встанет на место.
 */
import { photos, type Photo } from '~/data/photos'

export type Coach = {
  id: string
  name: string
  role: string
  bio: string
  /** портрет из `data/photos.ts`; пока портретов нет, показывается заглушка */
  photo?: Photo
  photoHint: string
  lead?: boolean
}

export const coaches: Coach[] = [
  {
    id: 'head',
    name: 'Илья Николаевич',
    role: 'Главный тренер академии',
    bio: 'Отвечает за методику академии: из чего состоит занятие, когда ребёнок переходит в следующую группу и что он должен уметь к концу сезона.',
    photo: photos.headCoach,
    photoHint: 'фото: главный тренер',
    lead: true,
  },
  {
    id: 'coach-2',
    name: '', // TODO: имя тренера
    role: 'Тренер младшей группы',
    bio: '',
    photoHint: 'фото: тренер',
  },
  {
    id: 'coach-3',
    name: '', // TODO: имя тренера
    role: 'Тренер средней группы',
    bio: '',
    photoHint: 'фото: тренер',
  },
  {
    id: 'coach-4',
    name: '', // TODO: имя тренера
    role: 'Тренер старшей группы',
    bio: '',
    photoHint: 'фото: тренер',
  },
]
