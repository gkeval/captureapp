import {StyleSheet, Dimensions, Platform} from 'react-native';
import Colors from '@theme/colors';
import Fonts from '@theme/fonts';
const {height, width} = Dimensions.get('screen');

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  menu: {
    backgroundColor: Colors.White,
    padding: 20,
    borderRadius: 18,
    width: '90%',
    marginHorizontal: 20,
    alignItems: 'center',
  },
  menuItemText: {
    ...Fonts.h6,
    color: Colors.Black,
    textAlign: 'center',
  },
  subText: {
    marginTop: 5,
    ...Fonts.h8,
    color: Colors.TextDarkGrey,
    textAlign: 'center',
  },
  flexBox: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    marginHorizontal: 20,
    color: Colors.TextDarkGrey,
  },
  bottomButton: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.Primary,
    padding: 10,
    paddingHorizontal: 25,
    marginTop: 20,
  },
  buttonText: {
    ...Fonts.h8,
    color: Colors.Primary,
  },
  logo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    tintColor: '#9ecc9b',
    marginBottom:10
  },
  errorMessage: {
    marginTop: 10,
    color: Colors.Black,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
export default styles;
