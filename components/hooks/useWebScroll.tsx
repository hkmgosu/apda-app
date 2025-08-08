import { useEffect } from "react";
import { Platform } from "react-native";

export const useWebScroll = () => {
  useEffect(() => {
    if (Platform.OS === "web") {
      // Ensure the document body allows scrolling
      document.body.style.overflow = "auto";
      document.body.style.height = "auto";
      document.body.style.minHeight = "100vh";

      // Set up the main container styles
      const appContainer = document.getElementById("root") || document.body;
      if (appContainer) {
        appContainer.style.height = "auto";
        appContainer.style.minHeight = "100vh";
        appContainer.style.overflow = "visible";
      }
    }
  }, []);
};
