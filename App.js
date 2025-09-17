import React from 'react';
import { Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

// Importe os componentes de tela que você criou.
import SmsScreen from './screens/SmsScreen';
import PhoneScreen from './screens/PhoneScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Sms"
          component={SmsScreen}
          options={({ navigation }) => ({
            title: 'Enviar SMS',
            headerRight: () => (
              <Button
                onPress={() => navigation.navigate('Phone')}
                title="Ligar"
              />
            ),
          })}
        />
        <Stack.Screen
          name="Phone"
          component={PhoneScreen}
          options={({ navigation }) => ({
            title: 'Fazer Ligação',
            headerRight: () => (
              <Button
                onPress={() => navigation.navigate('Sms')}
                title="SMS"
              />
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}