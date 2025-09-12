import { UserProfile, Workout, ProgressMetric, Notification } from '@/types';

export const users: UserProfile[] = [
  { id: 'user-1', name: 'Alex', avatarUrl: 'https://picsum.photos/seed/user1/200/200', fitnessGoal: 'muscle gain' },
  { id: 'user-2', name: 'Jordan', avatarUrl: 'https://picsum.photos/seed/user2/200/200', fitnessGoal: 'fat loss' },
];

export const workouts: Workout[] = [
  { id: 'w1', userId: 'user-1', date: new Date(), activity: 'Upper Body Strength', completed: true },
  { id: 'w2', userId: 'user-2', date: new Date(), activity: 'Cardio & Core', completed: false },
  { id: 'w3', userId: 'user-1', date: new Date(new Date().setDate(new Date().getDate() + 2)), activity: 'Lower Body Power', completed: false },
  { id: 'w4', userId: 'user-2', date: new Date(new Date().setDate(new Date().getDate() + 2)), activity: 'Full Body HIIT', completed: false },
];

export const progressData: { [key: string]: ProgressMetric[] } = {
  'user-1': [
    { date: '2023-01', weight: 70, bodyFat: 15 },
    { date: '2023-02', weight: 71, bodyFat: 14.5 },
    { date: '2023-03', weight: 72, bodyFat: 14 },
    { date: '2023-04', weight: 73, bodyFat: 13.8 },
  ],
  'user-2': [
    { date: '2023-01', weight: 65, bodyFat: 25 },
    { date: '2023-02', weight: 64, bodyFat: 24 },
    { date: '2023-03', weight: 63, bodyFat: 23.5 },
    { date: '2023-04', weight: 62.5, bodyFat: 22.8 },
  ],
};

export const notifications: Notification[] = [
    { id: 'n1', userId: 'user-1', message: 'Jordan just completed a workout!', date: new Date(), read: false },
    { id: 'n2', userId: 'user-2', message: 'Alex hit a new personal best on bench press!', date: new Date(new Date().setHours(new Date().getHours() - 1)), read: false },
    { id: 'n3', userId: 'user-1', message: 'You have a workout scheduled for tomorrow.', date: new Date(new Date().setHours(new Date().getHours() - 3)), read: true },
];
