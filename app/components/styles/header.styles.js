import {StyleSheet, Dimensions} from 'react-native';
const {width} = Dimensions.get('screen');

const IMAGE_WIDTH = (width - 24) / 3;

const styles = StyleSheet.create({
  headerContainer: {
    width: width,
    flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
    backgroundColor: '#168787',
    paddingVertical: 8,
    // paddingHorizontal: 18,
  },
  headerRadius: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  logoContainer: {
    paddingLeft: width * 0.2,
    // backgroundColor: 'cyan',
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.8,
    height: 78,
  },
  logo: {
    alignSelf: 'center',
    width: width * 0.45,
    // height: 80,
    resizeMode: 'contain',
  },
  menuIconContainer: {
    // backgroundCsolor: 'green',
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: width * 0.2,
    // backgroundColor: 'red',
  },
  menu: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 24,
  },
});
export default styles;
