import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
} from "react-native";
import APDAColors from "../../../theme/colors";
import Footer from "../../../components/Footer";

export default function LinksScreen() {
  const linkCategories = [
    {
      title: "Sitios Oficiales",
      links: [
        {
          name: "Sitio Web APDA",
          url: "https://www.apda.cl",
          description: "Portal oficial de la asociación",
          icon: "🌐",
        },
        {
          name: "Portal del Afiliado",
          url: "https://portal.apda.cl",
          description: "Acceso a servicios personalizados",
          icon: "👤",
        },
        {
          name: "Sistema de Beneficios",
          url: "https://beneficios.apda.cl",
          description: "Consulta y solicitud de beneficios",
          icon: "💰",
        },
      ],
    },
    {
      title: "Servicios de Salud",
      links: [
        {
          name: "Clínica APDA",
          url: "https://clinica.apda.cl",
          description: "Centro médico asociado",
          icon: "🏥",
        },
        {
          name: "Telemedicina",
          url: "https://telemedicina.apda.cl",
          description: "Consultas médicas online",
          icon: "💻",
        },
        {
          name: "Laboratorio Clínico",
          url: "https://laboratorio.apda.cl",
          description: "Resultados de exámenes",
          icon: "🔬",
        },
      ],
    },
    {
      title: "Educación y Capacitación",
      links: [
        {
          name: "Campus Virtual",
          url: "https://campus.apda.cl",
          description: "Cursos y capacitaciones online",
          icon: "🎓",
        },
        {
          name: "Biblioteca Digital",
          url: "https://biblioteca.apda.cl",
          description: "Recursos educativos",
          icon: "📚",
        },
        {
          name: "Becas y Ayudas",
          url: "https://becas.apda.cl",
          description: "Solicitud de becas educacionales",
          icon: "🎯",
        },
      ],
    },
    {
      title: "Servicios Gubernamentales",
      links: [
        {
          name: "ChileAtiende",
          url: "https://www.chileatiende.gob.cl",
          description: "Trámites y servicios del Estado",
          icon: "🏛️",
        },
        {
          name: "Ministerio del Trabajo",
          url: "https://www.mintrab.gob.cl",
          description: "Información laboral oficial",
          icon: "🏢",
        },
        {
          name: "Superintendencia de Seguridad Social",
          url: "https://www.suseso.cl",
          description: "Regulación de la seguridad social",
          icon: "🛡️",
        },
        {
          name: "Dirección del Trabajo",
          url: "https://www.dt.gob.cl",
          description: "Derechos laborales y fiscalización",
          icon: "⚖️",
        },
      ],
    },
    {
      title: "Organizaciones Relacionadas",
      links: [
        {
          name: "CUT Nacional",
          url: "https://www.cutchile.cl",
          description: "Central Unitaria de Trabajadores",
          icon: "✊",
        },
        {
          name: "Confederación de Profesionales",
          url: "https://www.confederacion.cl",
          description: "Agrupación de profesionales",
          icon: "👨‍💼",
        },
        {
          name: "ANEF",
          url: "https://www.anef.cl",
          description: "Asociación Nacional de Empleados Fiscales",
          icon: "🏛️",
        },
      ],
    },
    {
      title: "Herramientas Útiles",
      links: [
        {
          name: "Calculadora de Reajustes",
          url: "https://www.sii.cl/valores_y_fechas/uf/uf2024.htm",
          description: "Valores UF y reajustes",
          icon: "🔢",
        },
        {
          name: "Indicadores Económicos",
          url: "https://si3.bcentral.cl/Siete",
          description: "Banco Central de Chile",
          icon: "📊",
        },
        {
          name: "Consulta RUT",
          url: "https://www.rutificador.cl",
          description: "Validación de RUT chileno",
          icon: "🆔",
        },
      ],
    },
  ];

  const handleLinkPress = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.log("Don't know how to open URI: " + url);
      }
    } catch (error) {
      console.error("Error opening link:", error);
    }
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
        <Text style={styles.headerTitle}>Enlaces Útiles</Text>
        <Text style={styles.headerSubtitle}>
          Recursos y servicios relacionados con APDA
        </Text>
      </View>

      {/* Links Categories */}
      <View style={styles.content}>
        {linkCategories.map((category, categoryIndex) => (
          <View key={categoryIndex} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category.title}</Text>

            {category.links.map((link, linkIndex) => (
              <TouchableOpacity
                key={linkIndex}
                style={styles.linkCard}
                onPress={() => handleLinkPress(link.url)}
              >
                <View style={styles.linkIcon}>
                  <Text style={styles.iconText}>{link.icon}</Text>
                </View>

                <View style={styles.linkContent}>
                  <Text style={styles.linkName}>{link.name}</Text>
                  <Text style={styles.linkDescription}>{link.description}</Text>
                  <Text style={styles.linkUrl}>{link.url}</Text>
                </View>

                <View style={styles.linkArrow}>
                  <Text style={styles.arrowText}>→</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {/* Information Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Información Importante</Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              ℹ️ <Text style={styles.infoBold}>Nota:</Text> Algunos enlaces
              requieren credenciales específicas o pueden dirigirte a sitios
              externos.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              🔒 <Text style={styles.infoBold}>Seguridad:</Text> Siempre
              verifica que estés en el sitio oficial antes de ingresar
              información personal.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              🛠️ <Text style={styles.infoBold}>Soporte:</Text> Si tienes
              problemas para acceder a algún enlace, contacta a soporte@apda.cl
            </Text>
          </View>
        </View>

        {/* Contact Section */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>¿Necesitas Ayuda?</Text>
          <Text style={styles.contactDescription}>
            Si no encuentras el enlace que buscas o necesitas ayuda para acceder
            a algún servicio, contáctanos:
          </Text>

          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => Linking.openURL("mailto:soporte@apda.cl")}
          >
            <Text style={styles.contactButtonText}>�� soporte@apda.cl</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.phoneButton}
            onPress={() => Linking.openURL("tel:+56223456789")}
          >
            <Text style={styles.phoneButtonText}>📞 +56 2 2345 6789</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Footer />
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
  categorySection: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: APDAColors.textPrimary,
    marginBottom: 12,
  },
  linkCard: {
    backgroundColor: APDAColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: APDAColors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: APDAColors.border,
  },
  linkIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: APDAColors.primaryLight + "20", // 20% opacity
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  iconText: {
    fontSize: 24,
  },
  linkContent: {
    flex: 1,
  },
  linkName: {
    fontSize: 16,
    fontWeight: "600",
    color: APDAColors.textPrimary,
    marginBottom: 4,
  },
  linkDescription: {
    fontSize: 14,
    color: APDAColors.textSecondary,
    marginBottom: 4,
    lineHeight: 20,
  },
  linkUrl: {
    fontSize: 12,
    color: APDAColors.primary,
  },
  linkArrow: {
    marginLeft: 16,
  },
  arrowText: {
    fontSize: 18,
    color: APDAColors.textLight,
  },
  infoSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: APDAColors.border,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: APDAColors.textPrimary,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: APDAColors.surface,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: APDAColors.primary,
  },
  infoText: {
    fontSize: 14,
    color: APDAColors.textSecondary,
    lineHeight: 20,
  },
  infoBold: {
    fontWeight: "600",
    color: APDAColors.textPrimary,
  },
  contactSection: {
    backgroundColor: APDAColors.surface,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    shadowColor: APDAColors.shadow,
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
    color: APDAColors.textPrimary,
    marginBottom: 8,
  },
  contactDescription: {
    fontSize: 14,
    color: APDAColors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  contactButton: {
    backgroundColor: APDAColors.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  contactButtonText: {
    fontSize: 14,
    color: APDAColors.textOnPrimary,
    fontWeight: "500",
  },
  phoneButton: {
    backgroundColor: APDAColors.success,
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  phoneButtonText: {
    fontSize: 14,
    color: APDAColors.textOnPrimary,
    fontWeight: "500",
  },
});
