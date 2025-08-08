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
import APDAColors from "../../../theme/colors";

export default function BenefitsScreen() {
  const benefits = [
    {
      id: 1,
      category: "Salud",
      title: "Servicio Médico APDA",
      description:
        "Atención médica integral para asociados y sus familias con bonificaciones y reembolsos.",
      features: [
        "Centro Médico Concepción",
        "Centro Fonoterapia Concepción",
        "Convenio dental Concepción - Chillán",
        "Campaña de Medicina Preventiva 2025",
        "Reembolso web para bonificaciones",
      ],
      contact: "Servicio Médico: 41 3839703 – 04 – 05",
    },
    {
      id: 2,
      category: "Recreación",
      title: "Centros de Recreación",
      description:
        "Instalaciones recreativas para el descanso y esparcimiento de los asociados.",
      features: [
        "Termas de Catillo Parral",
        "Balneario Laguna Chica San Pedro de la Paz",
        "Balneario San Pedro temporada estival",
        "Actividades familiares y deportivas",
      ],
      contact: "Oficina Central: 41 3839703",
    },
    {
      id: 3,
      category: "Préstamos",
      title: "Fondo de Indemnización",
      description:
        "Préstamos y ayudas económicas para situaciones especiales de los asociados.",
      features: [
        "Préstamos de indemnización",
        "Apoyo económico emergencias",
        "Fondo solidario",
        "Asesoría financiera",
      ],
      contact: "Fondo de Indemnización: 41 3839706",
    },
    {
      id: 4,
      category: "Cultura",
      title: "Actividades Culturales",
      description: "Eventos y actividades culturales para toda la familia.",
      features: [
        "Obra: La Nona Teatro Universidad de Concepción",
        "Espectáculos teatrales",
        "Eventos artísticos y culturales",
        "Descuentos en actividades recreativas",
      ],
      contact: "Oficina Central: 41 3839703",
    },
    {
      id: 5,
      category: "Convenios",
      title: "Convenios Comerciales",
      description:
        "Descuentos y beneficios especiales en comercios y servicios asociados.",
      features: [
        "Descuentos en salud y bienestar",
        "Convenios gastronómicos",
        "Servicios profesionales",
        "Turismo y recreación",
      ],
      contact: "Oficina Central: 41 3839703",
    },
  ];

  const handleContact = (contact: string) => {
    // Si es un número de teléfono, abrir con tel:
    if (
      contact.includes("41 ") ||
      contact.includes("42 ") ||
      contact.includes("43 ")
    ) {
      const phoneNumber = contact.match(/\d{2}\s\d{7}/)?.[0]?.replace(/\s/, "");
      if (phoneNumber) {
        Linking.openURL(`tel:+56${phoneNumber}`);
      }
    } else {
      // Si es email, abrir con mailto:
      Linking.openURL(`mailto:${contact}`);
    }
  };

  const getCategoryColor = (category: string) => {
    return (
      APDAColors.categories[category as keyof typeof APDAColors.categories] ||
      APDAColors.categories.General
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentInsetAdjustmentBehavior={
        Platform.OS === "ios" ? "automatic" : undefined
      }
      scrollIndicatorInsets={Platform.OS === "ios" ? { right: 1 } : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Beneficios APDA UdeC</Text>
        <Text style={styles.headerSubtitle}>
          Asociación del Personal Docente y Administrativo
        </Text>
      </View>

      {/* Benefits List */}
      <View style={styles.content}>
        {benefits.map((benefit) => (
          <View key={benefit.id} style={styles.benefitCard}>
            <View style={styles.benefitHeader}>
              <View
                style={[
                  styles.categoryBadge,
                  { backgroundColor: getCategoryColor(benefit.category) },
                ]}
              >
                <Text style={styles.categoryText}>{benefit.category}</Text>
              </View>
            </View>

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

            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => handleContact(benefit.contact)}
            >
              <Text style={styles.contactButtonText}>
                📞 Contactar: {benefit.contact}
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Requirements Section */}
        <View style={styles.requirementsSection}>
          <Text style={styles.requirementsTitle}>Requisitos Generales</Text>

          <View style={styles.requirementCard}>
            <Text style={styles.requirementTitle}>
              Para Acceder a los Beneficios:
            </Text>
            <View style={styles.requirementList}>
              <Text style={styles.requirementItem}>
                • Ser afiliado activo de APDA
              </Text>
              <Text style={styles.requirementItem}>
                • Estar al día con las cotizaciones
              </Text>
              <Text style={styles.requirementItem}>
                • Presentar solicitud formal
              </Text>
              <Text style={styles.requirementItem}>
                • Cumplir con los requisitos específicos de cada beneficio
              </Text>
            </View>
          </View>

          <View style={styles.requirementCard}>
            <Text style={styles.requirementTitle}>
              Documentación Requerida:
            </Text>
            <View style={styles.requirementList}>
              <Text style={styles.requirementItem}>
                • Cédula de identidad vigente
              </Text>
              <Text style={styles.requirementItem}>
                • Certificado de afiliación
              </Text>
              <Text style={styles.requirementItem}>
                • Formulario de solicitud completo
              </Text>
              <Text style={styles.requirementItem}>
                • Documentos adicionales según el beneficio
              </Text>
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Información y Solicitudes</Text>
          <Text style={styles.contactDescription}>
            Para más información sobre cualquier beneficio o para iniciar una
            solicitud, puedes contactarnos:
          </Text>

          <TouchableOpacity
            style={styles.generalContactButton}
            onPress={() => Linking.openURL("tel:+56413839703")}
          >
            <Text style={styles.generalContactText}>
              📞 41 3839703 (Oficina Central)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.phoneButton}
            onPress={() => Linking.openURL("tel:+56413839706")}
          >
            <Text style={styles.phoneButtonText}>
              💰 41 3839706 (Fondo Indemnización)
            </Text>
          </TouchableOpacity>

          <View style={styles.addressSection}>
            <Text style={styles.addressTitle}>Oficinas:</Text>
            <Text style={styles.addressText}>
              📍 Edmundo Larenas 220, Concepción{"\n"}
              📍 Av. Vicente Méndez 595, Campus Chillán{"\n"}
              📍 Juan Antonio Coloma 0201, Campus Los Ángeles
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APDAColors.background,
  },
  header: {
    backgroundColor: APDAColors.primary,
    padding: 24,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: APDAColors.textOnPrimary,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: APDAColors.footerTextSecondary,
    textAlign: "center",
  },
  content: {
    padding: 16,
  },
  benefitCard: {
    backgroundColor: APDAColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: APDAColors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  benefitHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: APDAColors.textOnPrimary,
  },
  benefitTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: APDAColors.textPrimary,
    marginBottom: 8,
  },
  benefitDescription: {
    fontSize: 14,
    color: APDAColors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  featuresSection: {
    marginBottom: 16,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: APDAColors.textPrimary,
    marginBottom: 8,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  featureBullet: {
    fontSize: 14,
    color: APDAColors.primary,
    marginRight: 8,
    marginTop: 1,
  },
  featureText: {
    fontSize: 14,
    color: APDAColors.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  contactButton: {
    backgroundColor: APDAColors.primaryLight + "20", // 20% opacity
    borderWidth: 1,
    borderColor: APDAColors.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  contactButtonText: {
    fontSize: 14,
    color: APDAColors.primary,
    fontWeight: "500",
  },
  requirementsSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  requirementsTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 16,
  },
  requirementCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  requirementTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  requirementList: {
    gap: 4,
  },
  requirementItem: {
    fontSize: 14,
    color: "#6b7280",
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
  generalContactButton: {
    backgroundColor: "#2563eb",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  generalContactText: {
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "500",
  },
  phoneButton: {
    backgroundColor: "#10b981",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  phoneButtonText: {
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "500",
  },
  addressSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 8,
  },
  addressText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
  },
});
