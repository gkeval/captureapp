import React, {useState} from 'react';
import {Image, View, Dimensions, Pressable, Modal} from 'react-native';
import styles from './styles/header.styles';
const {width} = Dimensions.get('screen');
import colors from '../theme/colors';
import Menu from './menu';
import {navigateAndSimpleReset} from '../utils/navigationUtils';

const IMAGE_WIDTH = (width - 24) / 3;

const Header = ({isRadius = true, isLogoPressable = true}) => {
  const [visible, setVisible] = useState(false);

  const hideMenu = () => setVisible(false);

  const showMenu = () => setVisible(true);

  return (
    <>
      <Menu
        visible={visible}
        hideMenu={hideMenu}
        isLogoPressable={isLogoPressable}
      />
      <View style={[styles.headerContainer, isRadius && styles.headerRadius]}>
        <View style={styles.logoContainer}>
          <Pressable
            onPress={() => {
              if (isLogoPressable) navigateAndSimpleReset('Home');
            }}>
            <Image
              style={styles.logo}
              source={require('../assets/images/profit_plus_without_tagline_logo.png')}
            />
          </Pressable>
        </View>
        <Pressable style={styles.menuIconContainer} onPress={showMenu}>
          {/* <Pressable onPress={showMenu}> */}
          <Image
            style={styles.menu}
            source={
              visible
                ? require('../assets/images/cross_icon.png')
                : require('../assets/images/menu.png')
            }
            // width={400}
            // height={80}
          />
          {/* </Pressable> */}
        </Pressable>
      </View>
    </>
  );
};
export default Header;
