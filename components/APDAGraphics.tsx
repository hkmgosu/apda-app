// Logos y elementos gráficos inspirados en APDA UdeC
import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, {
  Defs,
  LinearGradient,
  Stop,
  Circle,
  Rect,
  Text as SvgText,
  Path,
} from "react-native-svg";
import APDAColors from "../theme/colors";

interface APDALogoProps {
  size?: number;
  variant?: "primary" | "white" | "minimal";
}

export function APDALogo({ size = 120, variant = "primary" }: APDALogoProps) {
  const getColors = () => {
    switch (variant) {
      case "white":
        return {
          primary: "#FFFFFF",
          secondary: "#F8F9FA",
          accent: "#E9ECEF",
        };
      case "minimal":
        return {
          primary: APDAColors.primary,
          secondary: APDAColors.primaryLight,
          accent: APDAColors.textLight,
        };
      default:
        return {
          primary: APDAColors.primary,
          secondary: APDAColors.secondary,
          accent: APDAColors.accent,
        };
    }
  };

  const colors = getColors();

  return (
    <View style={[styles.logoContainer, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 120 120">
        <Defs>
          <LinearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={colors.primary} stopOpacity="1" />
            <Stop offset="50%" stopColor={colors.secondary} stopOpacity="1" />
            <Stop offset="100%" stopColor={colors.accent} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        {/* Círculo exterior */}
        <Circle
          cx="60"
          cy="60"
          r="58"
          fill="none"
          stroke={colors.primary}
          strokeWidth="2"
        />

        {/* Círculo interior */}
        <Circle cx="60" cy="60" r="45" fill="url(#grad1)" opacity="0.1" />

        {/* Formas geométricas representando la universidad */}
        <Rect
          x="45"
          y="25"
          width="30"
          height="8"
          fill={colors.primary}
          rx="2"
        />
        <Rect
          x="48"
          y="35"
          width="24"
          height="4"
          fill={colors.secondary}
          rx="1"
        />
        <Rect
          x="50"
          y="42"
          width="20"
          height="4"
          fill={colors.secondary}
          rx="1"
        />

        {/* Letras APDA estilizadas */}
        <SvgText
          x="60"
          y="70"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill={colors.primary}
        >
          APDA
        </SvgText>

        {/* Texto Universidad */}
        <SvgText
          x="60"
          y="85"
          textAnchor="middle"
          fontSize="8"
          fill={colors.accent}
        >
          UNIVERSIDAD
        </SvgText>
        <SvgText
          x="60"
          y="95"
          textAnchor="middle"
          fontSize="8"
          fill={colors.accent}
        >
          DE CONCEPCIÓN
        </SvgText>

        {/* Elementos decorativos */}
        <Circle cx="30" cy="30" r="3" fill={colors.secondary} opacity="0.6" />
        <Circle cx="90" cy="30" r="3" fill={colors.secondary} opacity="0.6" />
        <Circle cx="30" cy="90" r="3" fill={colors.accent} opacity="0.6" />
        <Circle cx="90" cy="90" r="3" fill={colors.accent} opacity="0.6" />
      </Svg>
    </View>
  );
}

// Componente de patrón decorativo para backgrounds
export function UniversityPattern({
  width = 200,
  height = 100,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <View style={styles.patternContainer}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <LinearGradient id="patternGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop
              offset="0%"
              stopColor={APDAColors.primary}
              stopOpacity="0.1"
            />
            <Stop
              offset="50%"
              stopColor={APDAColors.secondary}
              stopOpacity="0.05"
            />
            <Stop
              offset="100%"
              stopColor={APDAColors.primary}
              stopOpacity="0.1"
            />
          </LinearGradient>
        </Defs>

        {/* Columnas estilizadas representando arquitectura universitaria */}
        {Array.from({ length: 5 }).map((_, i) => (
          <Rect
            key={i}
            x={i * (width / 5) + 10}
            y="20"
            width="8"
            height={height - 40}
            fill="url(#patternGrad)"
            rx="2"
          />
        ))}

        {/* Base decorativa */}
        <Rect
          x="0"
          y={height - 10}
          width={width}
          height="4"
          fill={APDAColors.primary}
          opacity="0.2"
        />
      </Svg>
    </View>
  );
}

// Componente de banner con elementos universitarios
export function UniversityBanner({
  width = 300,
  height = 120,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <View style={[styles.bannerContainer, { width, height }]}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <LinearGradient id="bannerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop
              offset="0%"
              stopColor={APDAColors.primary}
              stopOpacity="0.8"
            />
            <Stop
              offset="100%"
              stopColor={APDAColors.secondary}
              stopOpacity="0.6"
            />
          </LinearGradient>
        </Defs>

        {/* Fondo del banner */}
        <Rect
          x="0"
          y="0"
          width={width}
          height={height}
          fill="url(#bannerGrad)"
          rx="8"
        />

        {/* Elementos arquitectónicos */}
        <Path
          d={`M20,${height - 20} Q${width / 2},10 ${width - 20},${height - 20}`}
          stroke={APDAColors.textOnPrimary}
          strokeWidth="2"
          fill="none"
          opacity="0.3"
        />

        {/* Círculos decorativos */}
        <Circle
          cx="50"
          cy="30"
          r="15"
          fill="none"
          stroke={APDAColors.textOnPrimary}
          strokeWidth="1"
          opacity="0.4"
        />
        <Circle
          cx={width - 50}
          cy="30"
          r="15"
          fill="none"
          stroke={APDAColors.textOnPrimary}
          strokeWidth="1"
          opacity="0.4"
        />

        {/* Texto central */}
        <SvgText
          x={width / 2}
          y={height / 2 - 5}
          textAnchor="middle"
          fontSize="24"
          fontWeight="bold"
          fill={APDAColors.textOnPrimary}
        >
          APDA
        </SvgText>
        <SvgText
          x={width / 2}
          y={height / 2 + 15}
          textAnchor="middle"
          fontSize="12"
          fill={APDAColors.textOnPrimary}
          opacity="0.9"
        >
          Universidad de Concepción
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  patternContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    opacity: 0.3,
  },
  bannerContainer: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    overflow: "hidden",
  },
});
