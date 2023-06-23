import React from 'react';
import 'react-native-get-random-values';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ApplicationNavigator from './app/navigators/applicationNavigator';

const App = () => {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <ApplicationNavigator />
    </GestureHandlerRootView>
  );
};

export default App;
