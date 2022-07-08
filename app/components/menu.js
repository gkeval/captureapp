import React, {useState} from 'react';
import {
  Image,
  View,
  Dimensions,
  Pressable,
  Modal,
  Text,
  SafeAreaView,
} from 'react-native';
import {AppContext} from '../context/appContextProvider';
import {navigate, navigateAndSimpleReset} from '../utils/navigationUtils';
import styles from './styles/menu.styles';

const Menu = props => {
  const {visible, hideMenu, isLogoPressable = true} = props;
  const {string} = React.useContext(AppContext);
  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <SafeAreaView style={{flex: 1}}>
        <Pressable style={styles.menuContainer} onPress={hideMenu}>
          <View style={styles.menu}>
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                hideMenu();
                isLogoPressable && navigateAndSimpleReset('Home');
              }}>
              <Image
                style={styles.menuItemIcon}
                source={require('../assets/images/home.png')}
              />
              <Text style={styles.menuItemText}>{string.Home}</Text>
            </Pressable>
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                hideMenu();
                navigate('Language');
              }}>
              <Image
                style={styles.menuItemIcon}
                source={require('../assets/images/Language.png')}
              />
              <Text style={styles.menuItemText}>{string.Language}</Text>
            </Pressable>
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                hideMenu();
                navigate('Companies');
              }}>
              <Image
                style={styles.menuItemIcon}
                source={require('../assets/images/company.png')}
              />
              <Text style={styles.menuItemText}>{string.Companies}</Text>
            </Pressable>
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                hideMenu();
                navigate('AboutUs');
              }}>
              <Image
                style={styles.menuItemIcon}
                source={require('../assets/images/white_about.png')}
              />
              <Text style={styles.menuItemText}>{string.About}</Text>
            </Pressable>
          </View>
        </Pressable>
      </SafeAreaView>
    </Modal>
  );
};
export default Menu;
