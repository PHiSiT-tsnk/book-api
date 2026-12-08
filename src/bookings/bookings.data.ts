export type MeetingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: MeetingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const MEETING_ROOMS: MeetingRoom[] = ['R301', 'R302', 'R401', 'R402'];

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai Jaidee', date: '2026-12-01', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Anucha Promma', date: '2026-12-01', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'Sirin Jaingam', date: '2026-12-02', startHour: 10, hours: 2 },
  { id: 4, room: 'R402', bookedBy: 'Thanakrit Wongrueang', date: '2026-12-02', startHour: 14, hours: 4 },
  { id: 5, room: 'R301', bookedBy: 'Paweena Sukcharoen', date: '2026-12-03', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Phisit Tassanakorn', date: '2026-12-03', startHour: 15, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'Thanwa S.', date: '2026-12-04', startHour: 11, hours: 1 },
  { id: 8, room: 'R402', bookedBy: 'Somchai Jaidee', date: '2026-12-04', startHour: 16, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Anucha Promma', date: '2026-12-05', startHour: 9, hours: 3 },
  { id: 10, room: 'R401', bookedBy: 'Sirin Jaingam', date: '2026-12-05', startHour: 13, hours: 2 },
];