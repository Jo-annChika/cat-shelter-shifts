import { useEffect, useState } from 'react';
import { BackHandler, Pressable, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { PEOPLE, SHIFTS } from './data';
import { blockReason } from './rules';
import { C } from './ui';
import WeekScreen from './screens/WeekScreen';
import ShiftScreen from './screens/ShiftScreen';
import MyShiftsScreen from './screens/MyShiftsScreen';

export default function App() {
  const [shifts, setShifts] = useState(SHIFTS);
  const [me, setMe] = useState(PEOPLE[1]);
  const [tab, setTab] = useState('week');
  const [openId, setOpenId] = useState(null);
  const open = shifts.find((x) => x.id === openId);

  // Android back button closes the shift screen
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!openId) return false;
      setOpenId(null);
      return true;
    });
    return () => sub.remove();
  }, [openId]);

  const assign = (id, who) =>
    setShifts((list) => list.map((x) => (x.id === id ? { ...x, who } : x)));

  const take = () => {
    if (!open.who && !blockReason(open, me)) assign(open.id, me.id);
  };
  const release = () => assign(open.id, null);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        <StatusBar style="dark" />
        <View style={{ flex: 1 }}>
          {open ? (
            <ShiftScreen shift={open} me={me} onTake={take} onRelease={release} onBack={() => setOpenId(null)} />
          ) : tab === 'week' ? (
            <WeekScreen shifts={shifts} me={me} setMe={setMe} openShift={setOpenId} />
          ) : (
            <MyShiftsScreen shifts={shifts} me={me} openShift={setOpenId} />
          )}
        </View>
        <View style={{ flexDirection: 'row', borderTopWidth: 1, borderColor: C.line, backgroundColor: C.card }}>
          {[['week', 'Week'], ['mine', 'My shifts']].map(([key, label]) => (
            <Pressable key={key} accessibilityRole="tab" onPress={() => { setTab(key); setOpenId(null); }}
              style={{ flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderTopWidth: 4, borderColor: tab === key ? C.accent : 'transparent' }}>
              <Text style={{ fontSize: 18, fontWeight: tab === key ? '700' : '400', color: C.ink }}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
