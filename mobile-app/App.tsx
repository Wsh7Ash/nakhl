import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CameraScreen from './src/screens/CameraScreen';
import ResultScreen from './src/screens/ResultScreen';
import TreatmentGuide from './src/screens/TreatmentGuide';
import ExpertConsultation from './src/screens/ExpertConsultation';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Camera">
        <Stack.Screen name="Camera" component={CameraScreen} options={{ title: 'Disease Detection' }} />
        <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Detection Result' }} />
        <Stack.Screen name="Treatment" component={TreatmentGuide} options={{ title: 'Treatment Guide' }} />
        <Stack.Screen name="Expert" component={ExpertConsultation} options={{ title: 'Expert Consultation' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
