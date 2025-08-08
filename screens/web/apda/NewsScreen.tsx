import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useWebScroll } from "../../../components/hooks/useWebScroll";
import APDAColors from "../../../theme/colors";
import Footer from "../../../components/Footer";
import SimpleBackground, {
  APDAHeaderBackground,
} from "../../../components/SimpleBackground";
import APDALogoSimple, {
  UniversityBannerSimple,
} from "../../../components/APDALogoSimple";
import APDAImageBackground, {
  TestimonialBackground,
  UniversityBackground,
} from "../../../components/APDAImageBackground";

export default function NewsScreen() {
  const navigation = useNavigation();
  useWebScroll();

  const menuItems = [
    { title: "Beneficios APDA", screen: "Benefits", icon: "💼" },
    { title: "Directorio", screen: "Directors", icon: "👥" },
    { title: "Reuniones", screen: "Reunions", icon: "📅" },
    { title: "Estatutos", screen: "Statutes", icon: "📋" },
    { title: "Beneficios de Salud", screen: "HealthBenefits", icon: "🏥" },
    { title: "Comisión Médica", screen: "Comision", icon: "👨‍⚕️" },
    { title: "Preguntas Salud", screen: "HealthQuestions", icon: "❓" },
    { title: "Estatutos Salud", screen: "HealthStatutes", icon: "📜" },
    { title: "Beneficios Educación", screen: "EducationBenefits", icon: "🎓" },
    { title: "Preguntas Educación", screen: "EducationQuestions", icon: "❓" },
    { title: "Reglamentos", screen: "Regulations", icon: "📖" },
    { title: "Enlaces Útiles", screen: "Links", icon: "🔗" },
    { title: "Libro de Reclamos", screen: "Feedback", icon: "📝" },
  ];

  const newsItems = [
    {
      id: 1,
      title: "Comunicado: Inconvenientes solicitudes Nueva Masvida",
      date: "Julio 28, 2025",
      content:
        "Informamos a nuestros asociados que actualmente estamos experimentando inconvenientes con documentación proveniente de usuarios de Isapre Nueva Masvida.",
      category: "Comunicado",
    },
    {
      id: 2,
      title: "Comunicado: atención oficinas Los Ángeles y Chillán",
      date: "Julio 1, 2025",
      content:
        "Información importante sobre horarios de atención en nuestras oficinas de Los Ángeles y Chillán.",
      category: "Comunicado",
    },
    {
      id: 3,
      title: "Agrupación de Jubilados UdeC visitó APDA",
      date: "Junio 19, 2025",
      content:
        "La Agrupación de Jubilados de la Universidad de Concepción realizó una visita a nuestras instalaciones.",
      category: "Institucional",
    },
    {
      id: 4,
      title: "APDA acompañó a personal UdeC acogido a retiro",
      date: "Mayo 29, 2025",
      content:
        "APDA participó en la ceremonia de reconocimiento para el personal de la UdeC que se acogió a retiro.",
      category: "Ceremonia",
    },
    {
      id: 5,
      title: "Cambios en procedimiento de reembolso web en portal Mi APDA",
      date: "Mayo 20, 2025",
      content:
        "Se han implementado mejoras en el procedimiento de reembolso web en nuestro portal Mi APDA.",
      category: "Sistema",
    },
    {
      id: 6,
      title: "APDA y Dirección de Personal UdeC reactivan trabajo conjunto",
      date: "Abril 30, 2025",
      content:
        "Se ha reanudado la colaboración estrecha entre APDA y la Dirección de Personal de la Universidad de Concepción.",
      category: "Institucional",
    },
    {
      id: 7,
      title: "APDA UdeC fortalece su equipo con nuevo Gerente General",
      date: "Abril 22, 2025",
      content:
        "La asociación incorpora nuevo Gerente General para fortalecer la gestión institucional.",
      category: "Institucional",
    },
    {
      id: 8,
      title:
        "Campaña preventiva 2025: mayores prestaciones y montos de bonificación",
      date: "Abril 15, 2025",
      content:
        "La nueva campaña de medicina preventiva 2025 incluye mayores prestaciones y montos de bonificación.",
      category: "Salud",
    },
  ];

  const handleNavigation = (screenName: string) => {
    navigation.navigate(screenName as never);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={Platform.OS !== "web"}
      nestedScrollEnabled={true}
      scrollEnabled={true}
      bounces={Platform.OS !== "web"}
      alwaysBounceVertical={false}
    >
      {/* Banner Principal */}
      <View style={styles.bannerContainer}>
        <Image
          source={require("../../../assets/Banner-Home.png")}
          style={styles.bannerImage}
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.mainBannerTitle}>APDA UdeC</Text>
          <Text style={styles.mainBannerSubtitle}>
            Asociación del Personal Docente y Administrativo
          </Text>
        </View>
      </View>

      {/* Menu Grid */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Servicios</Text>
        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleNavigation(item.screen)}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Universidad Banner */}
      <View style={styles.bannerSection}>
        <UniversityBackground>
          <Text style={styles.bannerTitle}>Universidad de Concepción</Text>
          <Text style={styles.bannerSubtitle}>
            Asociación del Personal Docente y Administrativo
          </Text>
        </UniversityBackground>
      </View>

      {/* News Section */}
      <View style={styles.newsSection}>
        <Text style={styles.sectionTitle}>Noticias y Comunicados</Text>
        {newsItems.map((news) => (
          <View key={news.id} style={styles.newsCard}>
            <View style={styles.newsHeader}>
              <Text style={styles.newsCategory}>{news.category}</Text>
              <Text style={styles.newsDate}>{news.date}</Text>
            </View>
            <Text style={styles.newsTitle}>{news.title}</Text>
            <Text style={styles.newsContent}>{news.content}</Text>
          </View>
        ))}
      </View>

      {/* Footer */}
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APDAColors.background,
  } as any,
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Platform.OS === "web" ? 50 : 0,
  },
  bannerContainer: {
    position: "relative",
    height: 250,
    width: "100%",
    backgroundColor: APDAColors.primary,
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
  },
  bannerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(27, 75, 130, 0.7)", // APDAColors.primary with opacity
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  mainBannerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 8,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  mainBannerSubtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.95)",
    textAlign: "center",
    fontWeight: "500",
    textShadowColor: "rgba(0, 0, 0, 0.6)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  header: {
    backgroundColor: APDAColors.primary,
    padding: 24,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: APDAColors.textOnPrimary,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: APDAColors.footerTextSecondary,
    textAlign: "center",
  },
  menuSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
    color: APDAColors.textPrimary,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  menuItem: {
    backgroundColor: APDAColors.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    minWidth: "30%",
    maxWidth: "31%",
    flex: 1,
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
  menuIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  menuText: {
    fontSize: 12,
    textAlign: "center",
    color: APDAColors.textSecondary,
    fontWeight: "500",
  },
  newsSection: {
    padding: 16,
  },
  newsCard: {
    backgroundColor: APDAColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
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
  newsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  newsCategory: {
    fontSize: 12,
    fontWeight: "600",
    color: APDAColors.primary,
    backgroundColor: APDAColors.primaryLight + "20", // 20% opacity
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  newsDate: {
    fontSize: 12,
    color: APDAColors.textLight,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: APDAColors.textPrimary,
    marginBottom: 8,
  },
  newsContent: {
    fontSize: 14,
    color: APDAColors.textSecondary,
    lineHeight: 20,
  },
  bannerSection: {
    padding: 16,
    marginVertical: 8,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 4,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    fontWeight: "500",
  },
});
