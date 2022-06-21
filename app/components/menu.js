import React, {useState} from 'react';
import {Image, View, Dimensions, Pressable, Modal, Text} from 'react-native';
import styles from './styles/menu.styles';

const Menu = props => {
  const {visible, hideMenu} = props;
  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <Pressable style={styles.menuContainer} onPress={hideMenu}>
        <View style={styles.menu}>
          <View style={styles.menuItem}>
            <Image
              style={styles.menuItemIcon}
              source={require('../assets/images/Language.png')}
              // width={400}
              // height={80}
            />
            <Text style={styles.menuItemText}>Language</Text>
          </View>
          <View style={styles.menuItem}>
            <Image
              style={styles.menuItemIcon}
              source={require('../assets/images/company.png')}
              // width={400}
              // height={80}
            />
            <Text style={styles.menuItemText}>Companies</Text>
          </View>
          <View style={styles.menuItem}>
            <Image
              style={styles.menuItemIcon}
              source={require('../assets/images/white_about.png')}
              // width={400}
              // height={80}
            />
            <Text style={styles.menuItemText}>About</Text>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};
export default Menu;
