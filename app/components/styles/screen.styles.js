import {StyleSheet, Dimensions} from 'react-native';
import Colors from '@theme/colors';
import FONT_SIZES from '@theme/fonts';
const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.White,
  },
  background: {
    flex: 1,
    // backgroundColor: 'red',
  },
  backgroundStyle: {
    resizeMode: 'contain',
    height: 200,
    top: undefined,
  },
  screenContainer: {
    flex: 1,
  },
});

export default styles;
