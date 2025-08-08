import React from "react";
import { View, Text, ScrollView, StyleSheet, Platform } from "react-native";

export default function FrequentQuestionsScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentInsetAdjustmentBehavior={
        Platform.OS === "ios" ? "automatic" : undefined
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Preguntas Frecuentes - Educación</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.messageCard}>
          <Text style={styles.messageTitle}>Próximamente</Text>
          <Text style={styles.messageText}>
            Preguntas y respuestas frecuentes sobre beneficios educacionales.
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
