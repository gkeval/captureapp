import * as React from 'react';
import {
  ImageBackground,
  KeyboardAvoidingView,
  ScrollView,
  View,
} from 'react-native';
import Header from '@components/header';
import styles from './styles/screen.styles';
import Loader from './loader';

const Screen = ({
  children,
  isLoading = false,
  isRadius = true,
  isScrollable = false,
}) => {
  return (
    <View style={styles.container}>
      {isScrollable ? (
        <KeyboardAvoidingView style={{flex: 1}} behavior="margin">
          <ScrollView contentContainerStyle={{flex: 1}} overScrollMode="never">
            <ImageBackground
              source={require('../assets/images/grey_stats_icon.png')}
              imageStyle={styles.backgroundStyle}
              style={styles.background}>
              <Header isRadius={isRadius} />
              <View style={styles.screenContainer}>
                {!isLoading ? children : <Loader />}
              </View>
            </ImageBackground>
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        <ImageBackground
          source={require('../assets/images/grey_stats_icon.png')}
          imageStyle={styles.backgroundStyle}
          style={styles.background}>
          <Header isRadius={isRadius} />
          <View style={styles.screenContainer}>
            {!isLoading ? children : <Loader />}
          </View>
        </ImageBackground>
      )}
    </View>
  );
};

export default Screen;
