import * as React from 'react';
import {useState, useEffect} from 'react';
import {
  Image,
  ImageBackground,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Platform,
  Pressable,
  Alert,
} from 'react-native';
import styles from './styles/companies.styles';
import Screen from '@components/screen';
import QRCodeScanner from 'react-native-qrcode-scanner';
import {RNCamera} from 'react-native-camera';
const {height, width} = Dimensions.get('screen');
import AsyncStorage from '@react-native-async-storage/async-storage';
import Snackbar from 'react-native-snackbar';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';
import {goBack} from '../utils/navigationUtils';
import colors from '../theme/colors';
import base64 from 'react-native-base64';

const QRScanner = () => {
  const [hasCameraPermission, setHasCameraPermission] = useState(false);

  const onSuccess = async e => {
    const {data} = e;
    const companyData = data.split(';');
    const companyObject = {
      startIdentifier: companyData[0],
      companyName: companyData[1],
      companyAbbreviation: companyData[2],
      suffix: companyData[3],
      employeeInitials: companyData[4],
      key: companyData[5],
      secret: companyData[6],
    };

    if (companyObject.startIdentifier !== 'PPCaptureApp') {
      Snackbar.show({
        text: 'Invalid QR Code',
        duration: Snackbar.LENGTH_SHORT,
      });
      return null;
    }

    try {
      const companyList = await AsyncStorage.getItem('companyList');

      if (companyList) {
        const decodedCompany = base64.decode(companyList);
        const companyListArray = JSON.parse(decodedCompany);

        const companyAlreadyExists = companyListArray.some(
          company => company.suffix === companyObject.suffix,
        );
        if (!companyAlreadyExists) {
          if (companyListArray.length < 10) {
            companyListArray.push(companyObject);
            const encodedCompany = base64.encode(
              JSON.stringify(companyListArray),
            );
            await AsyncStorage.setItem('companyList', encodedCompany);
            goBack();
          } else {
            Snackbar.show({
              text: 'Max 10 Companies can be added',
              duration: Snackbar.LENGTH_SHORT,
            });
          }
        } else {
          Snackbar.show({
            text: 'Company already Exists',
            duration: Snackbar.LENGTH_SHORT,
          });
        }
      } else {
        console.log('first company');
        const companyListArray = [];
        companyListArray.push(companyObject);
        const encodedCompany = base64.encode(JSON.stringify(companyListArray));
        console.log(
          '🚀 ~ file: qrScanner.js ~ line 89 ~ QRScanner ~ encodedCompany',
          encodedCompany,
        );
        await AsyncStorage.setItem('companyList', encodedCompany);
        goBack();
      }

      console.log(companyList);

      console.log(e);
    } catch (error) {
      console.log(error);
    }
  };

  const checkAndroidPermission = async () => {
    const status = await check(PERMISSIONS.ANDROID.CAMERA);
    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasCameraPermission(true);
      console.log('You have the permission!');
    } else if (status === RESULTS.BLOCKED) {
      setHasCameraPermission(false);
    } else {
      const result = await request(PERMISSIONS.ANDROID.CAMERA);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasCameraPermission(true);
        console.log('You have the permission!', result);
      } else {
        setHasCameraPermission(false);
        console.log('Camera permission denied');
      }
      console.log('No permission');
    }
  };

  const requestAndroidPermission = async () => {
    const status = await check(PERMISSIONS.ANDROID.CAMERA);
    if (status === RESULTS.BLOCKED) {
      Alert.alert(
        'Need Camera Permission',
        'Need Camera Permission to scan QR code. Please go to settings and enable Camera Permission',
        [
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {text: 'OK', onPress: () => openSettings()},
        ],
      );
      setHasCameraPermission(false);
    } else if (status === RESULTS.DENIED) {
      const result = await request(PERMISSIONS.ANDROID.CAMERA);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasCameraPermission(true);
        console.log('You have the permission!', result);
      }
    } else if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasCameraPermission(true);
    }
  };

  const checkIosPermission = async () => {
    const status = await check(PERMISSIONS.IOS.CAMERA);
    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasCameraPermission(true);
      console.log('You have the permission!');
    } else if (status === RESULTS.BLOCKED) {
      setHasCameraPermission(false);
    } else {
      const result = await request(PERMISSIONS.IOS.CAMERA);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasCameraPermission(true);
        console.log('You have the permission!', result);
      } else {
        setHasCameraPermission(false);
        console.log('Camera permission denied');
      }
      console.log('No permission');
    }
  };

  const requestIosPermission = async () => {
    const status = await check(PERMISSIONS.IOS.CAMERA);
    if (status === RESULTS.BLOCKED) {
      Alert.alert(
        'Camera Access',
        'Need Camera Permission to scan QR code. Please go to settings and enable Camera Permission',
        [
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {text: 'OK', onPress: () => openSettings()},
        ],
      );
      setHasCameraPermission(false);
    } else if (status === RESULTS.DENIED) {
      const result = await request(PERMISSIONS.IOS.CAMERA);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasCameraPermission(true);
        console.log('You have the permission!', result);
      }
    } else if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasCameraPermission(true);
    }
  };

  const requestPermission = () => {
    Platform.OS === 'android'
      ? requestAndroidPermission()
      : requestIosPermission();
  };

  useEffect(() => {
    if (Platform.OS === 'android') {
      console.log('android');
      checkAndroidPermission();
    } else {
      checkIosPermission();
      console.log('ios');
    }
  }, []);

  const NoCameraPermission = () => {
    return (
      <Screen isLoading={false}>
        <Pressable
          style={{
            flex: 1,
            // marginTop: 32,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={requestPermission}>
          <Text style={{color: 'black'}}>
            Need Camera Permission. Click Here to allow access
          </Text>
        </Pressable>
      </Screen>
    );
  };

  return hasCameraPermission ? (
    <QRCodeScanner
      cameraStyle={{height: height, width: width}}
      reactivate={true}
      reactivateTimeout={2000}
      onRead={onSuccess}
      flashMode={RNCamera.Constants.FlashMode.auto}
      showMarker={true}
      markerStyle={{marginTop: -80, borderColor: colors.White}}
    />
  ) : (
    <NoCameraPermission />
  );
};

export default QRScanner;
