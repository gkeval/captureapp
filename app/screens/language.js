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
} from 'react-native';
import Header from '@components/header';
import styles from './styles/language.styles';
import Screen from '@components/screen';
import DraggableFlatList, {
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import {navigate} from '../utils/navigationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import base64 from 'react-native-base64';

const Language = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <Text style={styles.languageTitle}>Choose Language</Text>
          <View style={styles.languageListContainer}>
            <Pressable
              style={styles.languageContainer}
              onPress={() => {
                setSelectedLanguage('dl');
              }}>
              <View style={styles.language}>
                <Image
                  source={require('../assets/images/dutch.png')}
                  style={styles.languageFlagImage}
                />
                <Text style={styles.languageText}>Dutch</Text>
              </View>
              <View style={styles.radioButtonOuter}>
                {selectedLanguage === 'dl' && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </Pressable>
            <Pressable
              style={styles.languageContainer}
              onPress={() => {
                setSelectedLanguage('en');
              }}>
              <View style={styles.language}>
                <Image
                  source={require('../assets/images/english.png')}
                  style={styles.languageFlagImage}
                />
                <Text style={styles.languageText}>English</Text>
              </View>
              <View style={styles.radioButtonOuter}>
                {selectedLanguage === 'en' && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </Pressable>
            <Pressable
              style={styles.languageContainer}
              onPress={() => {
                setSelectedLanguage('fr');
              }}>
              <View style={styles.language}>
                <Image
                  source={require('../assets/images/french.png')}
                  style={styles.languageFlagImage}
                />
                <Text style={styles.languageText}>French</Text>
              </View>
              <View style={styles.radioButtonOuter}>
                {selectedLanguage === 'fr' && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </Pressable>
          </View>
        </View>
      </View>
    </Screen>
  );
};
export default Language;
