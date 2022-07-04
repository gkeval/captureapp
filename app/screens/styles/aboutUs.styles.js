import {StyleSheet, Dimensions} from 'react-native';
import Colors from '@theme/colors';
import FONT_SIZES from '@theme/fonts';
const {width} = Dimensions.get('screen');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  title: {
    marginTop: 28,
    ...FONT_SIZES.h2,
    fontWeight: 'bold',
  },
  description: {
    ...FONT_SIZES.body6,
    fontWeight: '100',
    marginTop: 34,
    marginBottom: 40,
  },
  version: {
    ...FONT_SIZES.h6,
    fontWeight: 'bold',
  },
});

export default styles;
