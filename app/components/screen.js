import * as React from 'react';
import {ImageBackground, Pressable, ScrollView, View} from 'react-native';
import Header from '@components/header';
import styles from './styles/screen.styles';
import Loader from './loader';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const Screen = ({
  children,
  isLoading = false,
  isRadius = true,
  isScrollable = false,
  isLogoPressable = true,
}) => {
  return (
    <View style={styles.container}>
      {isScrollable ? (
        <View style={styles.background}>
          {/* <ImageBackground
          source={require('../assets/images/grey_stats_icon.png')}
          imageStyle={styles.backgroundStyle}
          style={styles.background}> */}
          <KeyboardAwareScrollView
            overScrollMode="never"
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{flexGrow: 1}}>
            {/* <KeyboardAvoidingView style={{flex: 1}} behavior="margin"> */}
            <Header isRadius={isRadius} isLogoPressable={isLogoPressable} />
            <View style={styles.screenContainer}>
              {!isLoading ? children : <Loader />}
            </View>
            {/* </KeyboardAvoidingView> */}
          </KeyboardAwareScrollView>
          {/* </ImageBackground> */}
        </View>
      ) : (
        <View style={styles.background}>
          {/* <ImageBackground
          source={require('../assets/images/grey_stats_icon.png')}
          imageStyle={styles.backgroundStyle}
          style={styles.background}> */}
          <Header isRadius={isRadius} isLogoPressable={isLogoPressable} />
          <View style={styles.screenContainer}>
            {!isLoading ? children : <Loader />}
          </View>
          {/* </ImageBackground> */}
        </View>
      )}
    </View>
  );
};

export default Screen;
