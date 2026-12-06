import { type Href, useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import { useUser } from "@/src/stores/userStore";
import type { GameMode } from "@/src/types";

const GAME_ROUTES: Partial<Record<Exclude<GameMode, null>, Href>> = {};

export function useNavigateGameMode() {
  const user = useUser((state) => state.user);
  const authReady = useUser((state) => state.authReady);
  const router = useRouter();

  return (mode: Exclude<GameMode, null>, requiresAuth: boolean) => {
    if (requiresAuth && !authReady) {
      Toast.show({
        type: "custom",
        text1: "Loading...",
        visibilityTime: 1500,
      });

      return;
    }

    if (requiresAuth && authReady && !user) {
      Toast.show({
        type: "custom",
        text1: "Please sign in",
        visibilityTime: 3500,
      });

      return;
    }

    const route = GAME_ROUTES[mode];
    if (!route) {
      Toast.show({
        type: "custom",
        text1: "Coming soon",
        visibilityTime: 2000,
      });

      return;
    }

    router.push(route);
  };
}
