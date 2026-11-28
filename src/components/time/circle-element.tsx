import {StyleSheet, View} from "react-native";
import {Theme} from "@/constants/theme";


export default function ClockCircleElement({
                                               rotation,
                                               fillPercentage,
                                               deltaX,
                                               deltaY,
                                               radius,
                                           }:
                                           {
                                               rotation: number,
                                               fillPercentage: number,
                                           deltaX: number,
                                           deltaY: number,
                                               radius: number,
                                           }) {
    return (
        <View style={[{
            transform: [{rotate: `${rotation}deg`}],
            top: deltaY,
            left: radius + deltaX,
        }, style.clockElement]}></View>
    );
}

const style = StyleSheet.create({
    clockElement: {
        position: "absolute",
        width: 5,
        height: 20,
        borderRadius: 50,
        backgroundColor: Theme.Colors.accent,
    },
})