/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState, useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { store } from './src/store';
import SplashScreen from './src/components/SplashScreen';
import MainApp from './src/MainApp';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  return (
    <Provider store={store}>
      <PaperProvider>
        <SafeAreaProvider>
          <StatusBar barStyle="dark-content" />
          {showSplash ? (
            <SplashScreen onFinish={handleSplashFinish} />
          ) : (
            <MainApp />
          )}
        </SafeAreaProvider>
      </PaperProvider>
    </Provider>
  );
}

export default App;
