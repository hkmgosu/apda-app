import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
} from "react-native";
import APDAColors from "../theme/colors";

interface FooterProps {
  style?: any;
}

export default function Footer({ style }: FooterProps) {
  const handleEmailPress = () => {
    Linking.openURL("mailto:info@apda.cl");
  };

  const handlePhonePress = () => {
    Linking.openURL("tel:+56413839703");
  };

  const handleAddressPress = () => {
    const address = "Edmundo Larenas 220, Concepción, Chile";
    const encodedAddress = encodeURIComponent(address);
    Linking.openURL(`https://maps.google.com/?q=${encodedAddress}`);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        {/* Logo/Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.organizationName}>APDA</Text>
          <Text style={styles.organizationFull}>
            Asociación del Personal Docente y Administrativo
          </Text>
          <Text style={styles.university}>Universidad de Concepción</Text>
        </View>

        {/* Main Content - Horizontal on web, vertical on mobile */}
        <View style={styles.mainContent}>
          {/* Contact Information */}
          <View style={styles.contactSection}>
            <Text style={styles.sectionTitle}>Contacto</Text>

            <TouchableOpacity
              onPress={handleAddressPress}
              style={styles.contactItem}
            >
              <Text style={styles.contactIcon}>📍</Text>
              <Text style={styles.contactText}>
                Edmundo Larenas 220{"\n"}
                Concepción, Chile
              </Text>
            </TouchableOpacity>

            <View style={styles.contactRow}>
              <TouchableOpacity
                onPress={handlePhonePress}
                style={styles.contactItem}
              >
                <Text style={styles.contactIcon}>📞</Text>
                <View>
                  <Text style={styles.contactText}>
                    Servicio Médico: 41 3839703-04-05
                  </Text>
                  <Text style={styles.contactText}>
                    Fondo de Indemnización: 41 3839706
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleEmailPress}
              style={styles.contactItem}
            >
              <Text style={styles.contactIcon}>✉️</Text>
              <Text style={styles.contactText}>info@apda.cl</Text>
            </TouchableOpacity>
          </View>

          {/* Campus Information */}
          <View style={styles.campusSection}>
            <Text style={styles.sectionTitle}>Campus</Text>

            <View style={styles.campusItem}>
              <Text style={styles.campusName}>Campus Chillán</Text>
              <Text style={styles.campusAddress}>Av. Vicente Méndez 595</Text>
              <Text style={styles.campusPhone}>Fono: 42 2208720</Text>
            </View>

            <View style={styles.campusItem}>
              <Text style={styles.campusName}>Campus Los Ángeles</Text>
              <Text style={styles.campusAddress}>Juan Antonio Coloma 0201</Text>
              <Text style={styles.campusPhone}>Fono: 43 2405228</Text>
            </View>
          </View>
        </View>

        {/* Copyright */}
        <View style={styles.copyrightSection}>
          <Text style={styles.copyrightText}>
            © 2025 APDA - Universidad de Concepción
          </Text>
          <Text style={styles.copyrightText}>
            Todos los derechos reservados
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: APDAColors.footerBackground,
    marginTop: "auto",
  },
  content: {
    padding: Platform.OS === "web" ? 32 : 24,
    paddingBottom: Platform.OS === "web" ? 24 : 16,
    maxWidth: Platform.OS === "web" ? 1200 : undefined,
    alignSelf: Platform.OS === "web" ? "center" : "stretch",
  },
  mainContent: {
    flexDirection: Platform.OS === "web" ? "row" : "column",
    gap: Platform.OS === "web" ? 40 : 0,
    justifyContent: Platform.OS === "web" ? "space-between" : "flex-start",
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: APDAColors.footerTextSecondary + "40", // 40% opacity
  },
  organizationName: {
    fontSize: 28,
    fontWeight: "bold",
    color: APDAColors.footerText,
    marginBottom: 4,
  },
  organizationFull: {
    fontSize: 16,
    color: APDAColors.footerTextSecondary,
    textAlign: "center",
    marginBottom: 4,
  },
  university: {
    fontSize: 14,
    color: APDAColors.footerTextSecondary,
    textAlign: "center",
    fontStyle: "italic",
  },
  contactSection: {
    marginBottom: Platform.OS === "web" ? 0 : 20,
    flex: Platform.OS === "web" ? 1 : undefined,
    paddingRight: Platform.OS === "web" ? 20 : 0,
  },
  campusSection: {
    marginBottom: Platform.OS === "web" ? 0 : 20,
    flex: Platform.OS === "web" ? 1 : undefined,
    paddingLeft: Platform.OS === "web" ? 20 : 0,
  },
  sectionTitle: {
    fontSize: Platform.OS === "web" ? 20 : 18,
    fontWeight: "600",
    color: APDAColors.footerText,
    marginBottom: Platform.OS === "web" ? 16 : 12,
  },
  contactRow: {
    marginBottom: Platform.OS === "web" ? 12 : 8,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Platform.OS === "web" ? 12 : 8,
    paddingVertical: Platform.OS === "web" ? 8 : 4,
  },
  contactIcon: {
    fontSize: Platform.OS === "web" ? 18 : 16,
    marginRight: Platform.OS === "web" ? 12 : 10,
    marginTop: 2,
  },
  contactText: {
    fontSize: Platform.OS === "web" ? 15 : 14,
    color: APDAColors.footerTextSecondary,
    lineHeight: Platform.OS === "web" ? 22 : 18,
  },
  campusItem: {
    marginBottom: Platform.OS === "web" ? 16 : 12,
    paddingLeft: Platform.OS === "web" ? 20 : 16,
    paddingVertical: Platform.OS === "web" ? 8 : 0,
  },
  campusName: {
    fontSize: Platform.OS === "web" ? 17 : 16,
    fontWeight: "500",
    color: APDAColors.footerText,
    marginBottom: 3,
  },
  campusAddress: {
    fontSize: Platform.OS === "web" ? 15 : 14,
    color: APDAColors.footerTextSecondary,
    marginBottom: 2,
  },
  campusPhone: {
    fontSize: Platform.OS === "web" ? 15 : 14,
    color: APDAColors.footerTextSecondary,
  },
  copyrightSection: {
    borderTopWidth: 1,
    borderTopColor: APDAColors.footerTextSecondary + "40", // 40% opacity
    paddingTop: Platform.OS === "web" ? 24 : 16,
    alignItems: "center",
    marginTop: Platform.OS === "web" ? 32 : 16,
  },
  copyrightText: {
    fontSize: Platform.OS === "web" ? 13 : 12,
    color: APDAColors.footerTextSecondary,
    textAlign: "center",
    marginBottom: 3,
  },
});
