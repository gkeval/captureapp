import {StyleSheet, Dimensions} from 'react-native';
import Colors from '@theme/colors';
import FONT_SIZES from '../../theme/fonts';
import colors from '../../theme/colors';
const {width} = Dimensions.get('window');

const IMAGE_WIDTH = (width - 36) / 3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flatListContainer: {
    flex: 1,
    paddingTop: 6,
    paddingHorizontal: 6,
    // flexDirection: 'row',
    // flexWrap: 'wrap',
  },
  imageView: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingVertical: 24,
  },
  imageViewWidth: {
    width: IMAGE_WIDTH,
  },
  media: {
    // marginLeft: 6,
    width: IMAGE_WIDTH,
    height: IMAGE_WIDTH,
    // marginBottom: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.2)',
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
  buttonDelete: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#ffffff92',
    borderRadius: 4,
  },
  titleDelete: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#000',
  },
  imageContainer: {
    marginLeft: 6,
    marginBottom: 6,
  },
  selectStatusContainer: {
    position: 'absolute',
    bottom: 8,
    right: 12,
    // width: IMAGE_WIDTH,
    // height: IMAGE_WIDTH,
    // backgroundColor: '#000',
    // opacity: 0.5,
    justifyContent: 'center',
  },
  roundStatusContainer: {
    // position: 'absolute',
    // bottom: 8,
    // right: 12,
    // transform: [{translateX: -50}, {translateY: -50}],
    backgroundColor: colors.Primary,
    borderRadius: 100,
    paddingHorizontal: 4,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
    height: 24,
    zIndex: 1,
  },
  playContainer: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    tintColor: colors.White,
    // transform: [{translateX: -50}, {translateY: -50}],
    // backgroundColor: colors.Primary,
    borderRadius: 100,
    paddingHorizontal: 4,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
    height: 24,
    zIndex: 1,
  },
  downloadTextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingRight: 24,
    paddingTop: 12,
    paddingBottom: 8,
  },
  downloadText: {
    // ...FONT_SIZES.h6,
    color: 'black',
  },
  noStoragePermissionContainer: {
    flex: 1,
    // marginTop: 32,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
});

export default styles;
