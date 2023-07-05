import * as React from 'react';
import {useState, useEffect} from 'react';
import {
  Image,
  ImageBackground,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  Linking,
} from 'react-native';
import Header from '@components/header';
import styles from './styles/aboutUs.styles';
import Screen from '@components/screen';
import DraggableFlatList, {
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import {navigate} from '../utils/navigationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import base64 from 'react-native-base64';
import {AppContext} from '../context/appContextProvider';

const AboutUs = () => {
  const {string} = React.useContext(AppContext);
  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>{string.AboutUs}</Text>
        <View style={styles.descriptionWrapper}>
          <Text style={[styles.description, {marginTop: 0}]}>
            {string.AboutUsDescription1}
          </Text>
          <Text style={styles.description}>{string.AboutUsDescription2}</Text>
          <Text style={styles.description}>{string.AboutUsDescription3}</Text>
          <Text style={styles.description2}>
            ProfitPlus Business Software -
            <Pressable
              onPress={() => Linking.openURL('https://www.profitplus.be')}>
              <Text style={styles.descriptionLink}> www.profitplus.be </Text>
            </Pressable>
            - Software never outdated
          </Text>
          <Text style={styles.version}>{string.Version} 0.9.2</Text>
        </View>
      </View>
    </Screen>
  );
};
export default AboutUs;
