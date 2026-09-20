import { Theme } from "@/constants/theme";
import { activeWorkspace, isOpenAddWorkspacePopup, showWorkspaceBackdrop, workspacePopupAtom } from "@/state/state";
import { useAtom } from "jotai";
import { Pressable, StyleSheet, Text } from "react-native";
import { createAnimatedComponent, interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { Workspace } from "../../../db/schema";
import { EllipsisVertical, Pencil } from "lucide-react-native";
import { usePopup } from "@/hooks/use-popup";

const AnimatedPressable = createAnimatedComponent(Pressable)

export default function WorkspaceMenuItem({item, i}: {i: number, item: Workspace}) {
  const isPressed = useSharedValue(0)
  const [isOpenMenu, setIsOpenMenu] = useAtom(workspacePopupAtom)

  const {closePopup, showPopup} = usePopup()

  const [currentWorkspace, setCurrentWorkspace] = useAtom(activeWorkspace)
    const [showBackdrop, setShowBackdrop] = useAtom(showWorkspaceBackdrop)

  const animatedBackground = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        isPressed.value,
        [0, 1],
        [Theme.Colors.floating, Theme.Colors.popupOnClick]
      )
    }
  })

    return (
        <AnimatedPressable key={i} style={[styles.menuItem, animatedBackground]}
        onPress={() => {
            setShowBackdrop(false)
            setIsOpenMenu(false)
            setCurrentWorkspace(item)
          }}
          onPressIn={() => isPressed.value = withTiming(1, { duration: 150 })}
          onPressOut={() => isPressed.value = withTiming(0, { duration: 150 })}
        >
          <Text style={styles.menuItemText}>{item.title}</Text>
        <Pressable onPress={
          () => {
            setShowBackdrop(false)
            showPopup({
              items: [
                {
                  title: 'Rename',
                  Icon: Pencil,
                  action: () => {closePopup()}
                }
              ],
              position: {
                left: 260,
                top: 40,
              },
              backdropClick: () => {
                setShowBackdrop(true)
                closePopup()
              }
            })
          }
          }>
            <EllipsisVertical color={Theme.Colors.textSecondary} />
          </Pressable>
        </AnimatedPressable>
    );
}

const styles = StyleSheet.create({
  menuItemText: {
    color: Theme.Colors.textPrimary,
    fontSize: 18,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'space-between',
    gap: Theme.Spacing.sm,
    paddingHorizontal: Theme.Spacing.lg,
    paddingVertical: Theme.Spacing.md,
  },
})
