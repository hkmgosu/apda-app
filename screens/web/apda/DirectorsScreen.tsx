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

export default function DirectorsScreen() {
  const directors = [
    {
      id: 1,
      name: "Presidente APDA",
      position: "Presidente del Directorio",
      email: "presidencia@apda.cl",
      phone: "41 3839703",
      department: "Presidencia",
    },
    {
      id: 2,
      name: "Vicepresidente APDA",
      position: "Vicepresidente",
      email: "vicepresidencia@apda.cl",
      phone: "41 3839703",
      department: "Vicepresidencia",
    },
    {
      id: 3,
      name: "Secretario General",
      position: "Secretario del Directorio",
      email: "secretaria@apda.cl",
      phone: "41 3839703",
      department: "Secretaría",
    },
    {
      id: 4,
      name: "Tesorero APDA",
      position: "Tesorero",
      email: "tesoreria@apda.cl",
      phone: "41 3839703",
      department: "Tesorería",
    },
    {
      id: 5,
      name: "Gerente General",
      position: "Gerente General",
      email: "gerencia@apda.cl",
      phone: "41 3839703",
      department: "Gerencia",
    },
    {
      id: 6,
      name: "Director Servicio Médico",
      position: "Director Médico",
      email: "medico@apda.cl",
      phone: "41 3839704",
      department: "Salud",
    },
    {
      id: 7,
      name: "Director Fondo Indemnización",
      position: "Director de Fondo",
      email: "fondo@apda.cl",
      phone: "41 3839706",
      department: "Indemnización",
    },
  ];

  const handleEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  const handlePhone = (phone: string) => {
    // Manejar números chilenos que empiezan con código de área
    if (
      phone.startsWith("41 ") ||
      phone.startsWith("42 ") ||
      phone.startsWith("43 ")
    ) {
      const cleanPhone = phone.replace(/\s/g, "");
      Linking.openURL(`tel:+56${cleanPhone}`);
    } else {
      const cleanPhone = phone.replace(/\s/g, "");
      Linking.openURL(`tel:${cleanPhone}`);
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
        <Text style={styles.headerTitle}>Directorio APDA UdeC</Text>
        <Text style={styles.headerSubtitle}>Directorio y Administración</Text>
      </View>

      {/* Directors List */}
      <View style={styles.content}>
        {directors.map((director) => (
          <View key={director.id} style={styles.directorCard}>
            <View style={styles.directorHeader}>
              <Text style={styles.directorName}>{director.name}</Text>
              <Text style={styles.directorDepartment}>
                {director.department}
              </Text>
            </View>

            <Text style={styles.directorPosition}>{director.position}</Text>

            <View style={styles.contactSection}>
              <TouchableOpacity
                style={styles.contactItem}
                onPress={() => handleEmail(director.email)}
              >
                <Text style={styles.contactIcon}>✉️</Text>
                <Text style={styles.contactText}>{director.email}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.contactItem}
                onPress={() => handlePhone(director.phone)}
              >
                <Text style={styles.contactIcon}>📞</Text>
                <Text style={styles.contactText}>{director.phone}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Contact Information */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Información de Contacto</Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Oficina Central:</Text>
            <Text style={styles.infoText}>
              Edmundo Larenas 220{"\n"}
              Concepción, Chile
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Campus Chillán:</Text>
            <Text style={styles.infoText}>
              Av. Vicente Méndez 595{"\n"}
              Teléfono: 42 2208720
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Campus Los Ángeles:</Text>
            <Text style={styles.infoText}>
              Juan Antonio Coloma 0201{"\n"}
              Teléfono: Anexo 43 2405228
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Contactos Principales:</Text>
            <TouchableOpacity onPress={() => handlePhone("41 3839703")}>
              <Text style={[styles.infoText, styles.linkText]}>
                Servicio Médico: 41 3839703 – 04 – 05
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handlePhone("41 3839706")}>
              <Text style={[styles.infoText, styles.linkText]}>
                Fondo de Indemnización: 41 3839706
              </Text>
            </TouchableOpacity>
          </View>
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
    backgroundColor: "#2563eb",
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
    color: "#e2e8f0",
    textAlign: "center",
  },
  content: {
    padding: 16,
  },
  directorCard: {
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
  directorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  directorName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    flex: 1,
  },
  directorDepartment: {
    fontSize: 12,
    fontWeight: "500",
    color: "#2563eb",
    backgroundColor: "#eff6ff",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  directorPosition: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 12,
    fontWeight: "500",
  },
  contactSection: {
    gap: 8,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
  },
  contactIcon: {
    fontSize: 16,
    marginRight: 8,
    width: 20,
  },
  contactText: {
    fontSize: 14,
    color: "#2563eb",
    textDecorationLine: "underline",
    flex: 1,
  },
  infoSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 16,
  },
  infoCard: {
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
  infoLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
  },
  linkText: {
    color: "#2563eb",
    textDecorationLine: "underline",
  },
});
