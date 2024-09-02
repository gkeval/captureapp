import React, {useEffect} from 'react';
import 'react-native-get-random-values';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ApplicationNavigator from './app/navigators/applicationNavigator';
import {PERMISSIONS, request} from 'react-native-permissions';
import {Platform} from 'react-native';

const App = () => {
  const requestNotificationPermission = async () => {
    const result = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
  };
  useEffect(() => {
    if (Platform?.OS === 'android') {
      requestNotificationPermission();
    }
  }, []);
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <ApplicationNavigator />
    </GestureHandlerRootView>
  );
};

export default App;
