// Hard-coded demo data. No backend.
export const TODAY = '2026-12-14'; // Monday, fixed so the demo always looks the same

export const PEOPLE = [
  { id: 'joann', name: 'Jo-ann', role: 'Coordinator', coordinator: true, medication: true },
  { id: 'ujunwa', name: 'Ujunwa', role: 'Student', medication: true },
  { id: 'eniola', name: 'Eniola', role: 'Retired', medication: true },
  { id: 'ellen', name: 'Ellen', role: 'Driver', medication: false, driverOnly: true },
  { id: 'sarah', name: 'Sarah', role: 'New', medication: false },
];

export const DAYS = [
  ['2026-12-14', 'Monday 14 Dec'],
  ['2026-12-15', 'Tuesday 15 Dec'],
  ['2026-12-16', 'Wednesday 16 Dec'],
  ['2026-12-17', 'Thursday 17 Dec'],
  ['2026-12-18', 'Friday 18 Dec'],
  ['2026-12-19', 'Saturday 19 Dec'],
  ['2026-12-20', 'Sunday 20 Dec'],
];

const MIRO = { cat: 'Miro', text: 'Bites when picked up.' };
const PATKA = { cat: 'Pätkä', text: 'Medicine at 18:00.' };

const morning = (date, who) => ({
  id: date + '-am', date, title: 'Morning feeding and cleaning', time: '07:00–10:00',
  who, notes: [MIRO],
});
const evening = (date, who) => ({
  id: date + '-pm', date, title: 'Evening feeding', time: '17:00–19:00',
  who, notes: [MIRO, PATKA], medication: true,
});

export const SHIFTS = [
  morning('2026-12-14', 'sarah'), evening('2026-12-14', 'ujunwa'),
  morning('2026-12-15', 'eniola'), evening('2026-12-15', null),
  morning('2026-12-16', null), evening('2026-12-16', 'ujunwa'),
  {
    id: 'vet-1', date: '2026-12-16', title: 'Vet trip', time: '13:00', who: 'ellen',
    notes: [PATKA],
    vet: {
      cat: 'Pätkä', carrier: 'Blue carrier, shelf 2',
      clinic: 'Example Vet Clinic (demo)', address: 'Esimerkkikatu 1, Kuopio',
    },
  },
  morning('2026-12-17', 'sarah'), evening('2026-12-17', 'joann'),
  morning('2026-12-18', 'ujunwa'), evening('2026-12-18', null),
  morning('2026-12-19', 'joann'),
  { id: 'adopt-sat', date: '2026-12-19', title: 'Adoption visits', time: '12:00–15:00', who: null, notes: [MIRO] },
  evening('2026-12-19', 'joann'),
  morning('2026-12-20', null), evening('2026-12-20', 'eniola'),
  { id: 'foster', date: '2026-12-20', title: 'Kitten fostering at home', time: 'From 16:00', who: null, notes: [] },
];
