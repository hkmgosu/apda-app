import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { Platform } from "react-native";
import SimpleNavigator from "./navigation/SimpleNavigator";
import SplashScreen from "./components/SplashScreen";
import APDAColors from "./theme/colors";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Simulate app initialization
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onFinishSplash = () => {
    setIsLoading(false);
  };

  if (!appIsReady || isLoading) {
    return (
      <>
        <SplashScreen onFinish={onFinishSplash} duration={3500} />
        <StatusBar style="light" backgroundColor={APDAColors.primary} />
      </>
    );
  }

  return (
    <>
      <SimpleNavigator />
      <StatusBar
        style={Platform.OS === "ios" ? "light" : "auto"}
        backgroundColor={APDAColors.primary}
      />
    </>
  );
}
