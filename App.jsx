// App.js
import * as React from 'react';
import { Button, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import ActivityScreen from './screens/AcitvityScreen';
import UpcomingEventsScreen from './screens/UpcomingEventsScreen';
import AboutUsScreen from './screens/AboutUsScreen';
import NewsLettersScreen from './screens/NewsLettersScreen';
import BibliographyScreen from './screens/BibliographyScreen';
import ContactUsScreen from './screens/ContactUsScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Eiacp Nioh' }} 
        />
        <Stack.Screen name="UpcomingEvents" component={UpcomingEventsScreen}  options={{title:'Upcoming Events'}}/>
         <Stack.Screen name="Activity" component={ActivityScreen}  options={{title:'Acitvity'}}/>
        <Stack.Screen name="NewsLetters" component={NewsLettersScreen}  options={{title:'News Letters'}}/>
        <Stack.Screen name="Bibliography" component={BibliographyScreen}  options={{title:'Bibliography'}}/>
        <Stack.Screen name="AboutUs" component={AboutUsScreen}  options={{title:'About Us'}}/>
        <Stack.Screen name="ContactUs" component={ContactUsScreen}  options={{title:'Contact Us'}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
