import {StyleSheet, Dimensions} from 'react-native';
import Colors from '@theme/colors';
import Fonts from '@theme/fonts';
const {width} = Dimensions.get('screen');

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  menu: {
    position: 'absolute',
    top: 110,
    right: 0,
    width: width / 2,
    backgroundColor: Colors.Primary,
    paddingTop: 32,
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
