// Componente de imagen de fondo inspirado en la página de APDA
// Basado en la imagen testimonial encontrada en el sitio web
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from "react-native";
import APDAColors from "../theme/colors";

interface APDAImageBackgroundProps {
  children?: React.ReactNode;
  variant?: "testimonial" | "institutional" | "university" | "abstract";
  height?: number;
  style?: any;
}

export default function APDAImageBackground({
  children,
  variant = "institutional",
  height = 200,
  style,
}: APDAImageBackgroundProps) {
  const getBackgroundPattern = () => {
    switch (variant) {
      case "testimonial":
        return (
          <View style={styles.testimonialPattern}>
            {/* Patrón inspirado en la imagen IMG_1240-scaled-e1725555733749.jpg del sitio */}
            <View
              style={[
                styles.testimonialShape1,
                { backgroundColor: APDAColors.primary },
              ]}
            />
            <View
              style={[
                styles.testimonialShape2,
                { backgroundColor: APDAColors.accent },
              ]}
            />
            <View
              style={[
                styles.testimonialShape3,
                { backgroundColor: APDAColors.secondary },
              ]}
            />

            {/* Elementos decorativos que simulan elementos arquitectónicos */}
            {Array.from({ length: 5 }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.architecturalElement,
                  {
                    left: `${i * 20 + 10}%`,
                    height: `${60 + (i % 2) * 20}%`,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    opacity: 0.3 - i * 0.05,
                  },
                ]}
              />
            ))}
          </View>
        );

      case "university":
        return (
          <View style={styles.universityPattern}>
            {/* Patrón de columnas universitarias */}
            {Array.from({ length: 8 }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.universityColumn,
                  {
                    left: `${i * 12 + 2}%`,
                    height: `${70 + (i % 3) * 15}%`,
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    opacity: 0.8 - i * 0.08,
                  },
                ]}
              />
            ))}

            {/* Elementos circulares decorativos */}
            <View style={[styles.decorativeCircle, styles.circle1]} />
            <View style={[styles.decorativeCircle, styles.circle2]} />
          </View>
        );

      case "abstract":
        return (
          <View style={styles.abstractPattern}>
            {/* Formas geométricas abstractas */}
            <View
              style={[
                styles.abstractShape1,
                { backgroundColor: APDAColors.primary },
              ]}
            />
            <View
              style={[
                styles.abstractShape2,
                { backgroundColor: APDAColors.accent },
              ]}
            />
            <View
              style={[
                styles.abstractShape3,
                { backgroundColor: APDAColors.secondary },
              ]}
            />
          </View>
        );

      default: // institutional
        return (
          <View style={styles.institutionalPattern}>
            {/* Logo pattern institucional */}
            <View
              style={[
                styles.logoPattern1,
                { backgroundColor: APDAColors.primary },
              ]}
            />
            <View
              style={[
                styles.logoPattern2,
                { backgroundColor: APDAColors.primaryDark },
              ]}
            />
            <View
              style={[
                styles.logoPattern3,
                { backgroundColor: APDAColors.accent },
              ]}
            />
          </View>
        );
    }
  };

  return (
    <View style={[styles.container, { height }, style]}>
      {/* Fondo base con gradiente */}
      <View style={[styles.backgroundGradient, { height }]} />

      {/* Patrón específico por variante */}
      {getBackgroundPattern()}

      {/* Overlay para mejorar legibilidad */}
      <View style={styles.overlay} />

      {/* Contenido */}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

// Componente especializado para testimonios (inspirado en la imagen del sitio)
export function TestimonialBackground({
  children,
  style,
}: {
  children?: React.ReactNode;
  style?: any;
}) {
  return (
    <APDAImageBackground variant="testimonial" height={180} style={style}>
      <View style={styles.testimonialContent}>{children}</View>
    </APDAImageBackground>
  );
}

// Componente para secciones universitarias
export function UniversityBackground({
  children,
  style,
}: {
  children?: React.ReactNode;
  style?: any;
}) {
  return (
    <APDAImageBackground variant="university" height={160} style={style}>
      <View style={styles.universityContent}>{children}</View>
    </APDAImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  backgroundGradient: {
    position: "absolute",
    width: "100%",
    backgroundColor: APDAColors.primary,
    // Simula gradiente con colores institucionales
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    zIndex: 5,
  },
  content: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    zIndex: 10,
  },

  // Patrones específicos
  testimonialPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  testimonialShape1: {
    position: "absolute",
    top: "20%",
    right: "10%",
    width: 80,
    height: 60,
    borderRadius: 8,
    opacity: 0.3,
    transform: [{ rotate: "15deg" }],
  },
  testimonialShape2: {
    position: "absolute",
    bottom: "30%",
    left: "15%",
    width: 60,
    height: 40,
    borderRadius: 6,
    opacity: 0.2,
    transform: [{ rotate: "-10deg" }],
  },
  testimonialShape3: {
    position: "absolute",
    top: "50%",
    right: "25%",
    width: 40,
    height: 30,
    borderRadius: 4,
    opacity: 0.25,
  },
  architecturalElement: {
    position: "absolute",
    bottom: 0,
    width: 8,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },

  universityPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  universityColumn: {
    position: "absolute",
    bottom: 0,
    width: 6,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  decorativeCircle: {
    position: "absolute",
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  circle1: {
    width: 60,
    height: 60,
    top: "20%",
    right: "20%",
  },
  circle2: {
    width: 40,
    height: 40,
    bottom: "25%",
    left: "25%",
  },

  abstractPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  abstractShape1: {
    position: "absolute",
    top: "10%",
    left: "20%",
    width: 100,
    height: 20,
    borderRadius: 10,
    opacity: 0.4,
    transform: [{ rotate: "25deg" }],
  },
  abstractShape2: {
    position: "absolute",
    bottom: "20%",
    right: "15%",
    width: 80,
    height: 15,
    borderRadius: 8,
    opacity: 0.3,
    transform: [{ rotate: "-15deg" }],
  },
  abstractShape3: {
    position: "absolute",
    top: "60%",
    left: "30%",
    width: 50,
    height: 50,
    borderRadius: 25,
    opacity: 0.2,
  },

  institutionalPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  logoPattern1: {
    position: "absolute",
    top: "25%",
    right: "20%",
    width: 60,
    height: 12,
    borderRadius: 6,
    opacity: 0.3,
  },
  logoPattern2: {
    position: "absolute",
    top: "40%",
    right: "25%",
    width: 40,
    height: 8,
    borderRadius: 4,
    opacity: 0.2,
  },
  logoPattern3: {
    position: "absolute",
    top: "50%",
    right: "30%",
    width: 30,
    height: 6,
    borderRadius: 3,
    opacity: 0.25,
  },

  // Contenido especializado
  testimonialContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  universityContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
  },
});
