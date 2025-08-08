import React from "react";
import { Platform } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";

// Import screens (we'll create these)
import NewsScreen from "../screens/web/apda/NewsScreen";
import BenefitsScreen from "../screens/web/apda/BenefitsScreen";
import DirectorsScreen from "../screens/web/apda/DirectorsScreen";
import ReunionsScreen from "../screens/web/apda/ReunionsScreen";
import StatutesScreen from "../screens/web/apda/StatutesScreen";
import LinksScreen from "../screens/web/links/LinksScreen";
import FeedbackScreen from "../screens/native/FeedbackScreen";

// Health screens
import HealthBenefitsScreen from "../screens/web/health/BenefitsScreen";
import ComisionScreen from "../screens/web/health/ComisionScreen";
import HealthFrequentQuestionsScreen from "../screens/web/health/FrequentQuestionsScreen";
import HealthStatutesScreen from "../screens/web/health/StatutesScreen";

// Education screens
import EducationBenefitsScreen from "../screens/web/education/BenefitsScreen";
import FrequentQuestionsScreen from "../screens/web/education/FrequentQuestionsScreen";
import RegulationsScreen from "../screens/web/education/RegulationsScreen";

const Stack = createStackNavigator();

export default function SimpleNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="News"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#2563eb",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          presentation: Platform.OS === "ios" ? "card" : "slide",
        }}
      >
        {/* Main APDA Screens */}
        <Stack.Screen
          name="News"
          component={NewsScreen}
          options={{ title: "APDA - Noticias" }}
        />
        <Stack.Screen
          name="Benefits"
          component={BenefitsScreen}
          options={{ title: "Beneficios APDA" }}
        />
        <Stack.Screen
          name="Directors"
          component={DirectorsScreen}
          options={{ title: "Directorio APDA" }}
        />
        <Stack.Screen
          name="Reunions"
          component={ReunionsScreen}
          options={{ title: "Reuniones APDA" }}
        />
        <Stack.Screen
          name="Statutes"
          component={StatutesScreen}
          options={{ title: "Estatutos APDA" }}
        />

        {/* Health Section */}
        <Stack.Screen
          name="HealthBenefits"
          component={HealthBenefitsScreen}
          options={{ title: "Beneficios de Salud" }}
        />
        <Stack.Screen
          name="Comision"
          component={ComisionScreen}
          options={{ title: "Comisión Médica" }}
        />
        <Stack.Screen
          name="HealthQuestions"
          component={HealthFrequentQuestionsScreen}
          options={{ title: "Preguntas Frecuentes - Salud" }}
        />
        <Stack.Screen
          name="HealthStatutes"
          component={HealthStatutesScreen}
          options={{ title: "Estatutos de Salud" }}
        />

        {/* Education Section */}
        <Stack.Screen
          name="EducationBenefits"
          component={EducationBenefitsScreen}
          options={{ title: "Beneficios Educacionales" }}
        />
        <Stack.Screen
          name="EducationQuestions"
          component={FrequentQuestionsScreen}
          options={{ title: "Preguntas Frecuentes - Educación" }}
        />
        <Stack.Screen
          name="Regulations"
          component={RegulationsScreen}
          options={{ title: "Reglamentos" }}
        />

        {/* Utility Screens */}
        <Stack.Screen
          name="Links"
          component={LinksScreen}
          options={{ title: "Enlaces Útiles" }}
        />
        <Stack.Screen
          name="Feedback"
          component={FeedbackScreen}
          options={{ title: "Libro de Reclamos" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
