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
import {navigate, navigateAndSimpleReset} from '../utils/navigationUtils';
import styles from './styles/menu.styles';

const Menu = props => {
  const {visible, hideMenu, isLogoPressable = true} = props;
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
              <Text style={styles.menuItemText}>Home</Text>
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
              <Text style={styles.menuItemText}>Language</Text>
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
              <Text style={styles.menuItemText}>Companies</Text>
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
              <Text style={styles.menuItemText}>About</Text>
            </Pressable>
          </View>
        </Pressable>
      </SafeAreaView>
    </Modal>
  );
};
export default Menu;
