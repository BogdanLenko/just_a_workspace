import {StyleSheet, Text, View} from "react-native";
import {useEffect, useMemo, useState} from "react";
import ClockCircleElement from "@/components/time/circle-element";
import {Theme} from "@/constants/theme";
import {getDeltaTime} from "@/utils/time/getDeltaTime";


export default function ClockCircle({ radius, elemAmount }: {radius: number, elemAmount: number}){

    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setNow(Date.now());
        }, 500);

        return () => clearInterval(intervalId);
    }, []);

    const elemProperties: {
        deltaX: number,
        deltaY: number,
        rotation: number
    }[] = useMemo(() => {
        return Array.from({length: elemAmount}, (_, i) => {
            const angle = i * (360 / elemAmount)
            const radAngle = angle * Math.PI / 180
            const base = 2 * radius * Math.sin(radAngle / 2)
            const baseAngle = (180 - angle) / 2
            const radBaseAngle = baseAngle * Math.PI / 180

            return {
                deltaX: Math.cos(Math.PI - radBaseAngle) * base,
                deltaY: Math.sin(Math.PI - radBaseAngle) * base,
                rotation: angle + 90
            }
        })
    }, [elemAmount, radius])

    return (
        <View style={[style.clockCircle, {
            width: radius * 2,
            height: radius * 2,
            borderRadius: radius,
        }]}>
            <Text style={style.time}>{now}</Text>
            {
                elemProperties.map((elem, i) => {
                    return <ClockCircleElement
                        key={i}
                        isFilled={false}
                        rotation={elem.rotation}
                        fillPercentage={0}
                        deltaX={elem.deltaX}
                        deltaY={elem.deltaY}
                        radius={radius} />
                })
            }
        </View>
    )
}

const style = StyleSheet.create({
    clockCircle: {
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    time: {
        fontSize: Theme.Typography.sizes.xxl.fontSize + 10,
        color: Theme.Colors.textPrimary,
    },
})