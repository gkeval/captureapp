import {StyleSheet, Dimensions, Platform} from 'react-native';
import Colors from '@theme/colors';
import Fonts from '@theme/fonts';
const {height, width} = Dimensions.get('screen');

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    // backgroundColor: 'red',
  },
  menu: {
    position: 'absolute',
    top: 58,
    right: 0,
    width: width / 2,
    backgroundColor: Colors.Primary,
    paddingTop: 38,
    paddingBottom: 18,
    borderRadius: 18,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 18,
    marginVertical: 12,
  },
  menuItemIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  menuItemText: {
    ...Fonts.h6,
    color: Colors.White,
    marginLeft: 18,
  },
});
export default styles;
