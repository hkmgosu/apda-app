import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
} from "react-native";

export default function EducationBenefitsScreen() {
  const educationBenefits = [
    {
      id: 1,
      title: "Becas Universitarias",
      description:
        "Apoyo financiero para estudios superiores de afiliados y sus hijos.",
      features: [
        "Becas para pregrado",
        "Becas para posgrado",
        "Apoyo para matrículas",
        "Subsidio mensual de estudios",
      ],
    },
    {
      id: 2,
      title: "Capacitación Profesional",
      description: "Cursos y programas de desarrollo profesional.",
      features: [
        "Cursos técnicos especializados",
        "Certificaciones profesionales",
        "Talleres de liderazgo",
        "Programas de actualización",
      ],
    },
  ];

  const handleContact = () => {
    Linking.openURL("mailto:educacion@apda.cl");
  };

  return (
    <ScrollView
      style={styles.container}
      contentInsetAdjustmentBehavior={
        Platform.OS === "ios" ? "automatic" : undefined
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Beneficios Educacionales</Text>
        <Text style={styles.headerSubtitle}>
          Programas educativos para afiliados y sus familias
        </Text>
      </View>

      <View style={styles.content}>
        {educationBenefits.map((benefit) => (
          <View key={benefit.id} style={styles.benefitCard}>
            <Text style={styles.benefitTitle}>{benefit.title}</Text>
            <Text style={styles.benefitDescription}>{benefit.description}</Text>

            <View style={styles.featuresSection}>
              <Text style={styles.featuresTitle}>Incluye:</Text>
              {benefit.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={styles.featureBullet}>•</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Información y Solicitudes</Text>
          <TouchableOpacity
            style={styles.contactButton}
            onPress={handleContact}
          >
            <Text style={styles.contactButtonText}>✉ educacion@apda.cl</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    backgroundColor: "#3b82f6",
    padding: 24,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#bfdbfe",
    textAlign: "center",
  },
  content: {
    padding: 16,
  },
  benefitCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  benefitTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 8,
  },
  benefitDescription: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
    marginBottom: 16,
  },
  featuresSection: {
    marginBottom: 16,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  featureBullet: {
    fontSize: 14,
    color: "#3b82f6",
    marginRight: 8,
    marginTop: 1,
  },
  featureText: {
    fontSize: 14,
    color: "#6b7280",
    flex: 1,
    lineHeight: 20,
  },
  contactSection: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 8,
  },
  contactButton: {
    backgroundColor: "#3b82f6",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  contactButtonText: {
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "500",
  },
});
