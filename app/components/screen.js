import * as React from 'react';
import {ImageBackground, View} from 'react-native';
import Header from '@components/header';
import styles from './styles/screen.styles';
import Loader from './loader';

const Screen = ({children, isLoading = false, isRadius = false}) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/images/grey_stats_icon.png')}
        imageStyle={styles.backgroundStyle}
        style={styles.background}>
        <Header isRadius={isRadius} />
        <View style={styles.screenContainer}>
          {!isLoading ? children : <Loader />}
        </View>
      </ImageBackground>
    </View>
  );
};

export default Screen;
