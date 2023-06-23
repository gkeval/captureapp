import {StyleSheet, Dimensions} from 'react-native';
import Colors from '@theme/colors';
import FONT_SIZES from '@theme/fonts';
const {width} = Dimensions.get('screen');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  topContainer: {
    marginTop: 24,
  },
  languageListContainer: {
    marginTop: 24,
  },
  languageTitle: {
    ...FONT_SIZES.h2,
    fontWeight: '600',
  },
  languageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  language: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageText: {
    ...FONT_SIZES.h5,
    fontWeight: 'normal',
  },
  languageFlagImage: {
    width: 38,
    height: 38,
    marginRight: 18,
    resizeMode: 'contain',
  },
  radioButtonOuter: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: Colors.Black,
  },
  bottom: {
    // padding: 24,
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  openText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#fff',
    paddingVertical: 12,
  },
  bottomButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.Primary,
    borderRadius: 12,
  },
});

export default styles;
