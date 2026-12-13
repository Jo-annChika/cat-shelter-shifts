import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PEOPLE } from './data';

export const C = {
  bg: '#FAF7F2', card: '#FFFFFF', ink: '#1F1B16', muted: '#55504A', line: '#D9D2C7',
  accent: '#1D5C4A', warnBg: '#FFF1D6', warnInk: '#7A4300',
};

export function Button({ label, onPress, secondary }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={[s.button, secondary && s.secondary]}>
      <Text style={[s.buttonText, secondary && { color: C.accent }]}>{label}</Text>
    </Pressable>
  );
}

export function ShiftCard({ shift, me, onPress }) {
  const person = PEOPLE.find((p) => p.id === shift.who);
  const status = !person ? '! Needs a volunteer' : person.id === me.id ? '✓ Your shift' : person.name;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} testID={'shift-' + shift.id}
      style={[s.card, !person && s.open]}>
      <Text style={s.title}>{shift.title}</Text>
      <Text style={s.body}>{shift.time}</Text>
      <Text style={[s.status, !person && { color: C.warnInk }]}>{status}</Text>
    </Pressable>
  );
}

export const s = StyleSheet.create({
  page: { padding: 16, paddingBottom: 40, gap: 10 },
  h1: { fontSize: 26, fontWeight: '700', color: C.ink },
  h2: { fontSize: 20, fontWeight: '700', color: C.ink, marginTop: 8 },
  body: { fontSize: 18, color: C.ink },
  muted: { fontSize: 16, color: C.muted },
  card: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 14, gap: 4 },
  open: { backgroundColor: C.warnBg, borderColor: C.warnInk },
  title: { fontSize: 19, fontWeight: '600', color: C.ink },
  status: { fontSize: 18, fontWeight: '700', color: C.accent },
  button: { minHeight: 56, borderRadius: 12, backgroundColor: C.accent, borderWidth: 2, borderColor: C.accent, alignItems: 'center', justifyContent: 'center', padding: 12 },
  secondary: { backgroundColor: C.card },
  buttonText: { fontSize: 19, fontWeight: '700', color: '#FFFFFF', textAlign: 'center' },
});
