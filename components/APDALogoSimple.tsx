// Logo simple de APDA como componente de imagen
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import APDAColors from "../theme/colors";

interface APDALogoSimpleProps {
  size?: number;
  variant?: "blue" | "white" | "gradient";
  showText?: boolean;
}

export default function APDALogoSimple({
  size = 60,
  variant = "blue",
  showText = true,
}: APDALogoSimpleProps) {
  const getLogoColors = () => {
    switch (variant) {
      case "white":
        return {
          primary: "#FFFFFF",
          secondary: "#F0F0F0",
          text: "#FFFFFF",
        };
      case "gradient":
        return {
          primary: APDAColors.primary,
          secondary: APDAColors.accent,
          text: APDAColors.primary,
        };
      default:
        return {
          primary: APDAColors.primary,
          secondary: APDAColors.primaryDark,
          text: APDAColors.primary,
        };
    }
  };

  const colors = getLogoColors();

  return (
    <View style={[styles.container, { width: size * 1.5, height: size }]}>
      {/* Logo principal */}
      <View style={[styles.logoContainer, { width: size, height: size }]}>
        {/* Forma principal del logo - representa la institución */}
        <View
          style={[
            styles.mainShape,
            {
              backgroundColor: colors.primary,
              width: size,
              height: size * 0.6,
              borderRadius: size * 0.1,
            },
          ]}
        />

        {/* Formas secundarias - representan unidad y progreso */}
        <View
          style={[
            styles.secondaryShape,
            {
              backgroundColor: colors.secondary,
              width: size * 0.7,
              height: size * 0.3,
              borderRadius: size * 0.05,
              top: size * 0.4,
              left: size * 0.15,
            },
          ]}
        />

        {/* Detalles del logo */}
        <View
          style={[
            styles.detailShape,
            {
              backgroundColor: colors.primary,
              width: size * 0.4,
              height: size * 0.15,
              borderRadius: size * 0.025,
              top: size * 0.2,
              left: size * 0.3,
            },
          ]}
        />
      </View>

      {/* Texto del logo */}
      {showText && (
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.logoText,
              {
                color: colors.text,
                fontSize: size * 0.25,
              },
            ]}
          >
            APDA
          </Text>
          <Text
            style={[
              styles.logoSubtext,
              {
                color: colors.text,
                fontSize: size * 0.15,
              },
            ]}
          >
            UdeC
          </Text>
        </View>
      )}
    </View>
  );
}

// Componente especializado para el banner universitario
export function UniversityBannerSimple({
  width = 300,
  height = 80,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <View style={[styles.bannerContainer, { width, height }]}>
      <View style={[styles.bannerBackground, { height }]} />

      {/* Patrón de columnas universitarias */}
      {Array.from({ length: 8 }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.columnPattern,
            {
              left: `${i * 12 + 5}%`,
              height: height * 0.8,
              width: Math.max(2, width * 0.015),
              bottom: 0,
            },
          ]}
        />
      ))}

      {/* Texto del banner */}
      <View style={styles.bannerTextContainer}>
        <Text style={[styles.bannerText, { fontSize: height * 0.25 }]}>
          Universidad de Concepción
        </Text>
        <Text style={[styles.bannerSubtext, { fontSize: height * 0.18 }]}>
          APDA - Asociación del Personal Docente y Administrativo
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  logoContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  mainShape: {
    position: "absolute",
    top: 0,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  secondaryShape: {
    position: "absolute",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  detailShape: {
    position: "absolute",
    elevation: 3,
  },
  textContainer: {
    marginLeft: 8,
    justifyContent: "center",
  },
  logoText: {
    fontWeight: "bold",
    letterSpacing: 1,
  },
  logoSubtext: {
    fontWeight: "500",
    opacity: 0.8,
    marginTop: 2,
  },

  // Banner styles
  bannerContainer: {
    position: "relative",
    backgroundColor: APDAColors.primary,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  bannerBackground: {
    position: "absolute",
    width: "100%",
    backgroundColor: APDAColors.primary,
    background: `linear-gradient(135deg, ${APDAColors.primary} 0%, ${APDAColors.primaryDark} 100%)`,
  },
  columnPattern: {
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  bannerTextContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  bannerText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  bannerSubtext: {
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    marginTop: 2,
    fontWeight: "500",
  },
});
