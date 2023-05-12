import {StyleSheet, Dimensions} from 'react-native';
import Colors from '@theme/colors';
import FONT_SIZES from '@theme/fonts';
const {width} = Dimensions.get('screen');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  descriptionWrapper: {
    marginTop: 34,
  },
  title: {
    marginTop: 28,
    ...FONT_SIZES.h2,
    fontWeight: 'bold',
  },
  description: {
    ...FONT_SIZES.body6,
    fontWeight: '100',
    marginTop: 12,
  },
  description2: {
    ...FONT_SIZES.body6,
    fontWeight: '100',
    marginTop: 12,
    marginBottom: 40,
  },
  descriptionLink: {
    ...FONT_SIZES.body6,
    fontWeight: '100',
    textDecorationLine: 'underline',
  },
  version: {
    ...FONT_SIZES.h6,
    fontWeight: 'bold',
  },
});

export default styles;
