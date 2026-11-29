import {StyleSheet, View} from "react-native";
import {Theme} from "@/constants/theme";


export default function ClockCircleElement({
                                               rotation,
                                               fillPercentage,
                                               deltaX,
                                               deltaY,
                                               radius,
                                               isFilled,
                                           }:
                                           {
                                               rotation: number,
                                               fillPercentage: number,
                                               deltaX: number,
                                               deltaY: number,
                                               radius: number,
                                               isFilled: boolean,
                                           }) {
    return (
        <View style={[{
            transform: [{rotate: `${rotation}deg`,}],
            top: radius + deltaY,
            left: 2 * radius + deltaX,
            backgroundColor: isFilled ? Theme.Colors.accent : Theme.Colors.popupOnClick,
        }, style.clockElement]}></View>
    );
}

const style = StyleSheet.create({
    clockElement: {
        position: "absolute",
        width: Theme.Time.clock.element.width,
        height: Theme.Time.clock.element.height,
        borderRadius: Theme.Time.clock.element.borderRadius,
    },
})