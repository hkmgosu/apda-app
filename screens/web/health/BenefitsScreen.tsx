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

export default function HealthBenefitsScreen() {
  const healthBenefits = [
    {
      id: 1,
      title: "Atención Médica Integral",
      description:
        "Acceso a consultas médicas, exámenes y tratamientos especializados para afiliados y sus familias.",
      features: [
        "Consultas médicas generales",
        "Especialistas en diversas áreas",
        "Exámenes de laboratorio",
        "Radiología y diagnóstico por imágenes",
        "Descuentos en medicamentos",
      ],
    },
    {
      id: 2,
      title: "Programa Preventivo",
      description: "Programas de prevención y promoción de la salud.",
      features: [
        "Chequeos médicos anuales",
        "Vacunación",
        "Programas nutricionales",
        "Actividades deportivas",
        "Charlas de salud",
      ],
    },
    {
      id: 3,
      title: "Urgencias Médicas",
      description: "Cobertura para situaciones de emergencia médica.",
      features: [
        "Atención de urgencia 24/7",
        "Ambulancia",
        "Hospitalización de emergencia",
        "Cirugías de urgencia",
        "Cuidados intensivos",
      ],
    },
  ];

  const handleContact = () => {
    Linking.openURL("mailto:salud@apda.cl");
  };

  return (
    <ScrollView
      style={styles.container}
      contentInsetAdjustmentBehavior={
        Platform.OS === "ios" ? "automatic" : undefined
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Beneficios de Salud</Text>
        <Text style={styles.headerSubtitle}>
          Servicios médicos para afiliados y sus familias
        </Text>
      </View>

      <View style={styles.content}>
        {healthBenefits.map((benefit) => (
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
          <Text style={styles.contactDescription}>
            Para más información sobre beneficios de salud o para iniciar una
            solicitud:
          </Text>

          <TouchableOpacity
            style={styles.contactButton}
            onPress={handleContact}
          >
            <Text style={styles.contactButtonText}>✉ salud@apda.cl</Text>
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
    backgroundColor: "#ef4444",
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
    color: "#fecaca",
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
    color: "#ef4444",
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
  contactDescription: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
    marginBottom: 16,
  },
  contactButton: {
    backgroundColor: "#ef4444",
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
