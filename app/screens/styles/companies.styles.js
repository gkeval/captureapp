import {StyleSheet, Dimensions} from 'react-native';
import Colors from '@theme/colors';
import FONT_SIZES from '@theme/fonts';
const {width} = Dimensions.get('screen');

const styles = StyleSheet.create({
  addCompaniesContainer: {
    flex: 1,
    marginTop: 32,
    marginLeft: 32,
    // alignItems: 'center',
  },
  scanQRText: {
    ...FONT_SIZES.h6,
    fontWeight: '500',
    paddingRight: 18,
  },
  scanQRButton: {
    marginTop: 12,
    height: 40,
    width: 120,
    resizeMode: 'contain',
  },
  companiesListContainer: {
    flex: 1,
    paddingTop: 18,
    // paddingHorizontal: 24,
  },
  title: {
    ...FONT_SIZES.h2,
    fontWeight: '600',
    paddingHorizontal: 24,
  },
  description: {
    marginTop: 8,
    width: (width - 24) * 0.9,
    ...FONT_SIZES.body6,
    color: Colors.TextDarkGrey,
    // backgroundColor: 'red',
    fontWeight: '500',
    paddingHorizontal: 24,
  },
  companyContainer: {
    width: width - 48,
    // height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.LightGrey,
    marginBottom: 12,
    marginHorizontal: 24,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
  },
  companyNameText: {
    ...FONT_SIZES.h5,
    fontWeight: '600',
  },
  arrowIcons: {
    resizeMode: 'contain',
    width: 24,
    height: 24,
    marginHorizontal: 4,
  },
  deleteIcon:{tintColor: Colors.ButtonRed,},
  arrowIconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  draggableFlatListContainer: {
    flex: 1,
    paddingTop: 12,
  },
  bottom: {
    // padding: 24,
    paddingBottom: 12,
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
  companyLastContainer: {
    // marginBottom: 12,
  },
  disabledButton: {
    opacity: 0.9,
  },
  redScanButton: {
    marginTop: 12,
    // marginLeft: 40,
    backgroundColor: Colors.ButtonRed,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 120,
    flexDirection: 'row',
  },
  scanButtonRedText: {
    ...FONT_SIZES.h6,
    color: Colors.White,
    fontWeight: 'bold',
  },
  scanButton: {
    // backgroundColor: 'red',
    // marginTop: 12,
    marginLeft: 12,
    height: 24,
    width: 24,
    // width: 120,
    resizeMode: 'contain',
  },
});

export default styles;
