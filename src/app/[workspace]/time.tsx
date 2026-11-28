import { Text, View } from 'react-native';
import { FloatingTabBarInset, Theme } from '@/constants/theme';
import { StyleSheet } from 'react-native';
import ClockCircleElement from "@/components/time/circle-element";
import ClockCircle from "@/components/time/clock-circle";

export default function TimeScreen() {
  return (
    <View style={{ flex: 1, paddingBottom: FloatingTabBarInset, justifyContent: "center", alignItems: "center", backgroundColor: Theme.Colors.surface }}>
      <Text style={{color: "white", fontSize: 36}}>Time</Text>
      <ClockCircle elemAmount={20} radius={100} />
    </View>
  );
}

const styles = StyleSheet.create({
    clock: {
        position: "absolute",
        top: '35%',
        left: '27%',
    }
});
