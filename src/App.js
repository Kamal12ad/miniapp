import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { store } from './redux/store';
import { theme } from './theme';
import RootNavigator from './navigation/RootNavigator';
import { StatusBar } from 'react-native';
import { OneSignal } from 'react-native-onesignal';

const App = () => {
  useEffect(() => {
    OneSignal.initialize('7cb83f6b-1e82-42fc-b040-a585a2815aa3');
    
    OneSignal.Notifications.requestPermission(true);

    OneSignal.Notifications.addEventListener('click', event => {
      console.log('Notification clicked:', event);
    });
  }, []);

  return (
    <Provider store={store}>
      <PaperProvider theme={theme}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={theme.colors.primary}
        />
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </PaperProvider>
    </Provider>
  );
};

export default App;
