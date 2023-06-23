import {StyleSheet, Dimensions} from 'react-native';
import Colors from '../../theme/colors';
import FONT_SIZES from '../../theme/fonts';
const {width} = Dimensions.get('screen');

const IMAGE_WIDTH = (width - 24) / 3;

const styles = StyleSheet.create({
  topComponent: {
    position: 'absolute',
    top: 0,
    width: width,
    height: 60,
    backgroundColor: Colors.Primary,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  detailContainer: {
    marginHorizontal: 24,
    borderRadius: 18,
    flexDirection: 'row',
    paddingTop: 28,
    paddingBottom: 28,
    height: 120,
    width: width - 48,
    backgroundColor: Colors.White,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    shadowColor: '#171717',
    shadowOffset: {width: -2, height: 8},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 8,
    elevationColor: '#171717',
    elevationOffset: {width: -2, height: 8},
  },
  detailLeftContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numOfFilesText: {
    ...FONT_SIZES.h1,
    fontWeight: 'bold',
  },
  totalItemsText: {
    marginTop: 6,
    ...FONT_SIZES.h6,
    color: Colors.TextDarkGrey,
  },
  detailLine: {
    width: 1,
    height: '110%',
    backgroundColor: Colors.Black,
  },
  detailRightContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    // backgroundColor: 'red',
  },
  sizeTypeText: {
    marginBottom: 4,
    ...FONT_SIZES.h8,
  },
  barcodeContainer: {
    flex: 1,
    // paddingHorizontal: 38,
    marginTop: 10,
  },
  scanBarcodeContainer: {
    // marginTop: 6,
    paddingTop: 24,
    paddingHorizontal: 38,
    // backgroundColor: 'red',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonOuter: {
    height: 22,
    width: 22,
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
  titleTextSelected: {
    marginLeft: 18,
    ...FONT_SIZES.h5,
    fontWeight: '600',
  },
  titleTextNotSelected: {
    marginLeft: 18,
    ...FONT_SIZES.h5,
    fontWeight: '600',
    color: Colors.Grey,
  },
  redScanButton: {
    alignItems: 'center',
    justifyContent: 'center',
    // height: 38,
    width: 130,
    flexDirection: 'row',
    marginTop: 12,
    marginLeft: 40,
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: Colors.ButtonRed,
    borderRadius: 12,
  },
  redScanAgainButton: {
    width: 140,
  },
  redScanAgainButtonNl: {
    width: 170,
  },
  redScanAgainButtonFR: {
    width: 200,
  },
  scanButtonRedText: {
    ...FONT_SIZES.h6,
    color: Colors.White,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  scanButtonGreyText: {
    ...FONT_SIZES.h6,
    color: Colors.Grey,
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
  greyScanButton: {
    backgroundColor: Colors.GreyMedium,
  },
  scanAgainButton: {
    // height: 40,
    // width: 140,
  },
  barcodeTextInputContainer: {
    marginTop: 12,
    marginLeft: 41,
    backgroundColor: Colors.LightGrey,
    // height: 40,
    width: 140,
    justifyContent: 'center',
    padding: 8,
  },
  barcodeTextInput: {
    // padding: 0,
    ...FONT_SIZES.body6,
    backgroundColor: Colors.LightGrey,
  },
  barcodeTextSelected: {
    backgroundColor: Colors.GreyMedium,
  },
  barcodeDetailsContainer: {
    marginTop: 24,
    marginLeft: 41,
    width: (width - 62) * 0.7,
  },
  barcodeDetailsLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.Black,
  },
  barcodeDetails: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  barcodeDetailRight: {
    marginLeft: 12,
  },
  barcodeDetailTextTitle: {
    marginTop: 12,
    ...FONT_SIZES.h5,
    fontWeight: '600',
  },
  barcodeDetailTextDescription: {
    marginTop: 12,
    ...FONT_SIZES.body6,
    fontWeight: '400',
  },
  barcodeTextDetailsLine: {
    width: 140,
    borderWidth: 1,
    marginLeft: 29,
  },
  companyDetailsContainer: {
    marginTop: 24,
    marginLeft: 14,
  },
  selectCompanyText: {
    marginTop: 12,
    ...FONT_SIZES.h6,
    fontWeight: '600',
    marginLeft: 28,
  },
  companyListContainer: {
    marginTop: 12,
  },
  companyRadioButtonOuter: {
    height: 18,
    width: 18,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyRadioButtonInner: {
    height: 10,
    width: 10,
    borderRadius: 6,
    backgroundColor: Colors.Black,
  },
  companyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    // marginLeft: 22,
  },
  companyNameText: {
    marginLeft: 8,
    ...FONT_SIZES.body6,
    fontWeight: '400',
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
  barcodeTextInputNotSelected: {
    // marginTop: 12,
    // marginLeft: 41,
    // backgroundColor: Colors.LightGrey,
    height: 40,
    width: 140,
    // justifyContent: 'center',
    // padding: 8,
  },
});
export default styles;
