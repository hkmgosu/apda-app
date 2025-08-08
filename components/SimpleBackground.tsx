// Imágenes de fondo simples para APDA usando CSS y gradientes
import React from "react";
import { View, StyleSheet, ImageBackground, Text } from "react-native";
import APDAColors from "../theme/colors";

interface SimpleBackgroundProps {
  children?: React.ReactNode;
  style?: any;
  variant?: "university" | "building" | "abstract" | "geometric";
}

export default function SimpleBackground({
  children,
  style,
  variant = "university",
}: SimpleBackgroundProps) {
  const getBackgroundStyle = () => {
    const baseStyle = {
      flex: 1,
      position: "relative" as const,
    };

    switch (variant) {
      case "university":
        return {
          ...baseStyle,
          backgroundColor: APDAColors.primary,
          backgroundImage: `linear-gradient(135deg, ${APDAColors.primary} 0%, ${APDAColors.primaryDark} 50%, ${APDAColors.secondary} 100%)`,
        };
      case "building":
        return {
          ...baseStyle,
          backgroundColor: APDAColors.secondary,
          backgroundImage: `linear-gradient(45deg, ${APDAColors.secondary} 0%, ${APDAColors.primary} 100%)`,
        };
      case "abstract":
        return {
          ...baseStyle,
          backgroundColor: APDAColors.accent,
          backgroundImage: `radial-gradient(circle at 30% 30%, ${APDAColors.accent} 0%, ${APDAColors.primary} 100%)`,
        };
      case "geometric":
        return {
          ...baseStyle,
          backgroundColor: APDAColors.primary,
          backgroundImage: `linear-gradient(90deg, ${APDAColors.primary} 50%, transparent 50%), linear-gradient(${APDAColors.primaryLight} 50%, transparent 50%)`,
          backgroundSize: "20px 20px",
        };
      default:
        return baseStyle;
    }
  };

  return (
    <View style={[getBackgroundStyle(), style]}>
      {/* Overlay decorativo */}
      <View style={styles.overlay} />

      {/* Patrón geométrico */}
      <View style={styles.patternOverlay}>
        {/* Círculos decorativos */}
        <View style={[styles.decorativeCircle, styles.circle1]} />
        <View style={[styles.decorativeCircle, styles.circle2]} />
        <View style={[styles.decorativeCircle, styles.circle3]} />

        {/* Líneas arquitectónicas */}
        <View style={styles.architecturalLines}>
          <View style={[styles.line, styles.line1]} />
          <View style={[styles.line, styles.line2]} />
          <View style={[styles.line, styles.line3]} />
        </View>
      </View>

      {/* Contenido */}
      <View style={styles.contentContainer}>{children}</View>
    </View>
  );
}

// Componente especializado para el header de APDA
export function APDAHeaderBackground({
  children,
  style,
}: {
  children?: React.ReactNode;
  style?: any;
}) {
  return (
    <View style={[styles.headerContainer, style]}>
      {/* Fondo principal */}
      <View style={styles.headerGradient} />

      {/* Logo pattern de fondo */}
      <View style={styles.logoPattern}>
        <View style={styles.logoShape1} />
        <View style={styles.logoShape2} />
        <View style={styles.logoShape3} />
      </View>

      {/* Universidad pattern */}
      <View style={styles.universityPattern}>
        {Array.from({ length: 6 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.columnElement,
              {
                left: `${i * 15 + 10}%`,
                height: `${60 + (i % 2) * 20}%`,
                opacity: 0.1,
              },
            ]}
          />
        ))}
      </View>

      {/* Contenido */}
      <View style={styles.headerContent}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
  },
  patternOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
  },
  decorativeCircle: {
    position: "absolute",
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.1)",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  circle1: {
    width: 100,
    height: 100,
    top: "20%",
    right: "15%",
  },
  circle2: {
    width: 60,
    height: 60,
    top: "60%",
    left: "20%",
  },
  circle3: {
    width: 80,
    height: 80,
    bottom: "20%",
    right: "25%",
  },
  architecturalLines: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  line: {
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  line1: {
    width: "60%",
    height: 2,
    top: "30%",
    left: "20%",
    transform: [{ rotate: "15deg" }],
  },
  line2: {
    width: "40%",
    height: 2,
    top: "70%",
    right: "20%",
    transform: [{ rotate: "-10deg" }],
  },
  line3: {
    width: 2,
    height: "50%",
    left: "15%",
    top: "25%",
  },
  contentContainer: {
    flex: 1,
    zIndex: 10,
  },

  // Header específico
  headerContainer: {
    position: "relative",
    minHeight: 200,
    backgroundColor: APDAColors.primary,
    overflow: "hidden",
  },
  headerGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: APDAColors.primary,
    background: `linear-gradient(135deg, ${APDAColors.primary} 0%, ${APDAColors.primaryDark} 50%, ${APDAColors.secondary} 100%)`,
  },
  logoPattern: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 60,
    height: 60,
    opacity: 0.2,
  },
  logoShape1: {
    position: "absolute",
    width: 60,
    height: 8,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 4,
    top: 0,
  },
  logoShape2: {
    position: "absolute",
    width: 40,
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 2,
    top: 15,
    left: 10,
  },
  logoShape3: {
    position: "absolute",
    width: 30,
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 2,
    top: 25,
    left: 15,
  },
  universityPattern: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    flexDirection: "row",
  },
  columnElement: {
    position: "absolute",
    bottom: 0,
    width: 8,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  headerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    paddingTop: 40,
    zIndex: 10,
  },
});
