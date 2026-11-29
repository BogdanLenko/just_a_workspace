import { Text, View } from 'react-native';
import { FloatingTabBarInset, Theme } from '@/constants/theme';
import { StyleSheet } from 'react-native';
import ClockCircleElement from "@/components/time/circle-element";
import ClockCircle from "@/components/time/clock-circle";

export default function TimeScreen() {
  return (
    <View style={{ flex: 1, paddingBottom: FloatingTabBarInset, justifyContent: "center", alignItems: "center", backgroundColor: Theme.Colors.surface }}>
        <ClockCircle elemAmount={31} radius={150} />
    </View>
  );
}

const styles = StyleSheet.create({
    clock: {
    }
});
