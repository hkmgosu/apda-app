// Componente de fondo con gradiente institucional inspirado en APDA UdeC
import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import APDAColors from "../theme/colors";

interface HeaderBackgroundProps {
  children?: React.ReactNode;
  style?: any;
  variant?: "primary" | "secondary" | "accent";
}

const { width } = Dimensions.get("window");

export default function HeaderBackground({
  children,
  style,
  variant = "primary",
}: HeaderBackgroundProps) {
  const getBackgroundColor = () => {
    switch (variant) {
      case "primary":
        return APDAColors.primary;
      case "secondary":
        return APDAColors.secondary;
      case "accent":
        return APDAColors.accent;
      default:
        return APDAColors.primary;
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor() },
        style,
      ]}
    >
      {/* Patrón geométrico sutil inspirado en la arquitectura UdeC */}
      <View style={styles.patternContainer}>
        <View style={styles.geometricPattern}>
          {Array.from({ length: 6 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.geometricElement,
                {
                  left: (i * width) / 8,
                  top: i % 2 === 0 ? 10 : 50,
                  opacity: 0.1,
                },
              ]}
            />
          ))}
        </View>

        {/* Círculos decorativos */}
        <View style={styles.circlePattern}>
          {Array.from({ length: 4 }).map((_, i) => (
            <View
              key={`circle-${i}`}
              style={[
                styles.decorativeCircle,
                {
                  right: i * 40 + 20,
                  top: i * 30 + 20,
                  opacity: 0.08,
                },
              ]}
            />
          ))}
        </View>
      </View>

      {/* Overlay para mejorar legibilidad */}
      <View style={styles.overlay} />

      {/* Contenido */}
      <View style={styles.contentContainer}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    minHeight: 180,
  },
  patternContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
  },
  geometricPattern: {
    position: "relative",
    flex: 1,
  },
  geometricElement: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    transform: [{ rotate: "45deg" }],
  },
  circlePattern: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
  },
  decorativeCircle: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    zIndex: 1,
  },
});
