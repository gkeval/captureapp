import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {navigationRef} from '../utils/navigationUtils';
import Home from '../screens/home';
import {SafeAreaView, View} from 'react-native';
import Companies from '../screens/companies';
import QRScanner from '../screens/qrScanner';
import Upload from '../screens/upload';
import BarcodeScanner from '../screens/barcodeScanner';
import AppContextProvider from '../context/appContextProvider';
import Language from '../screens/language';
import AboutUs from '../screens/aboutUs';

const Stack = createNativeStackNavigator();

const ApplicationNavigator = () => {
  return (
    <AppContextProvider>
      <SafeAreaView style={{flex: 1}}>
        <NavigationContainer ref={navigationRef}>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerShown: false,
            }}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Companies" component={Companies} />
            <Stack.Screen name="QRScanner" component={QRScanner} />
            <Stack.Screen name="Upload" component={Upload} />
            <Stack.Screen name="BarcodeScanner" component={BarcodeScanner} />
            <Stack.Screen name="Language" component={Language} />
            <Stack.Screen name="AboutUs" component={AboutUs} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </AppContextProvider>
  );
};

export default ApplicationNavigator;
