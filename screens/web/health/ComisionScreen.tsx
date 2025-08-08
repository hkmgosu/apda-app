import React from "react";
import { View, Text, ScrollView, StyleSheet, Platform } from "react-native";

export default function ComisionScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentInsetAdjustmentBehavior={
        Platform.OS === "ios" ? "automatic" : undefined
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Comisión Médica</Text>
        <Text style={styles.headerSubtitle}>
          Información sobre la comisión médica de APDA
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.messageCard}>
          <Text style={styles.messageTitle}>Próximamente</Text>
          <Text style={styles.messageText}>
            En esta sección encontrarás información sobre la comisión médica,
            sus integrantes y funciones.
          </Text>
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
  messageCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  messageTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 12,
  },
  messageText: {
    fontSize: 16,
    color: "#6b7280",
    lineHeight: 24,
  },
});
