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
import {goBack, navigateAndSimpleReset} from '../utils/navigationUtils';
import colors from '../theme/colors';
import base64 from 'react-native-base64';
import {AppContext} from '../context/appContextProvider';

const QRScanner = () => {
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const {string} = React.useContext(AppContext);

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
      s3Server: companyData[7],
      bucket: companyData[8],
      region: companyData[9],
    };

    for (let key in companyObject) {
      if (
        companyObject[key] === undefined ||
        !companyObject[key] ||
        companyObject[key] === ''
      ) {
        Snackbar.show({
          text: string.Invalid_QR_Code,
          duration: Snackbar.LENGTH_SHORT,
        });
        return;
      }
    }

    if (companyObject.startIdentifier !== 'PPCaptureApp') {
      Snackbar.show({
        text: string.Invalid_QR_Code,
        duration: Snackbar.LENGTH_SHORT,
      });
      return null;
    }

    try {
      const companyList = await AsyncStorage.getItem('companyList');

      if (companyList) {
        const companyListArray = JSON.parse(companyList);

        const companyAlreadyExists = companyListArray.some(
          company => company.suffix === companyObject.suffix,
        );
        if (!companyAlreadyExists) {
          if (companyListArray.length < 10) {
            companyListArray.push(companyObject);
            await AsyncStorage.setItem(
              'companyList',
              JSON.stringify(companyListArray),
            );
            // goBack();
            navigateAndSimpleReset('Home');
          } else {
            Snackbar.show({
              text: string.Max_10_companies_can_be_added,
              duration: Snackbar.LENGTH_SHORT,
            });
          }
        } else {
          const companyListToSet = companyListArray?.map(item => {
            if (item?.suffix === companyObject?.suffix) {
              return {
                ...companyObject,
              };
            } else {
              return item;
            }
          });
          await AsyncStorage.setItem(
            'companyList',
            JSON.stringify(companyListToSet),
          );
          navigateAndSimpleReset('Home');
          // Snackbar.show({
          //   text: string.Company_already_exists,
          //   duration: Snackbar.LENGTH_SHORT,
          // });
        }
      } else {
        const companyListArray = [];
        companyListArray.push(companyObject);

        await AsyncStorage.setItem(
          'companyList',
          JSON.stringify(companyListArray),
        );
        // goBack();
        navigateAndSimpleReset('Home');
      }
    } catch (error) {
      // console.log(error);
    }
  };

  const checkAndroidPermission = async () => {
    const status = await check(PERMISSIONS.ANDROID.CAMERA);
    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasCameraPermission(true);
    } else if (status === RESULTS.BLOCKED) {
      setHasCameraPermission(false);
    } else {
      const result = await request(PERMISSIONS.ANDROID.CAMERA);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasCameraPermission(true);
      } else {
        setHasCameraPermission(false);
      }
    }
  };

  const requestAndroidPermission = async () => {
    const status = await check(PERMISSIONS.ANDROID.CAMERA);
    if (status === RESULTS.BLOCKED) {
      Alert.alert(
        string.Camera_access_denied,
        string.Need_camera_access_to_scan_QR_code_Please_go_to_settings_and_allow_access,
        [
          {
            text: string.Cancel,
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {text: string.CONTINUE, onPress: () => openSettings()},
        ],
      );
      setHasCameraPermission(false);
    } else if (status === RESULTS.DENIED) {
      const result = await request(PERMISSIONS.ANDROID.CAMERA);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasCameraPermission(true);
      }
    } else if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasCameraPermission(true);
    }
  };

  const checkIosPermission = async () => {
    const status = await check(PERMISSIONS.IOS.CAMERA);
    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasCameraPermission(true);
    } else if (status === RESULTS.BLOCKED) {
      setHasCameraPermission(false);
    } else {
      Alert.alert(string.Need_camera_access_to_scan_QR_code, '', [
        {
          text: string.Cancel,
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: string.Continue,
          onPress: async () => {
            const result = await request(PERMISSIONS.IOS.CAMERA);
            if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
              setHasCameraPermission(true);
            } else {
              setHasCameraPermission(false);
            }
          },
        },
      ]);
    }
  };

  const requestIosPermission = async () => {
    const status = await check(PERMISSIONS.IOS.CAMERA);
    if (status === RESULTS.BLOCKED) {
      Alert.alert(
        string.Camera_access_denied,
        string.Need_camera_access_to_scan_QR_code_Please_go_to_settings_and_allow_access,
        [
          {
            text: string.Cancel,
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {text: string.CONTINUE, onPress: () => openSettings()},
        ],
      );
      setHasCameraPermission(false);
    } else if (status === RESULTS.DENIED) {
      const result = await request(PERMISSIONS.IOS.CAMERA);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasCameraPermission(true);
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
      checkAndroidPermission();
    } else {
      checkIosPermission();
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
            textAlign: 'center',
          }}
          onPress={requestPermission}>
          <Text style={{color: 'black'}}>
            {string.Need_camera_access_Click_Here_to_allow}
          </Text>
        </Pressable>
      </Screen>
    );
  };

  return hasCameraPermission ? (
    <View>
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          height: width * 0.11,
          width: width * 0.11,
          zIndex: 1,
          backgroundColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
        }}
        onPress={() => {
          goBack();
        }}>
        <Image
          style={{
            resizeMode: 'contain',
            width: width * 0.1,
            height: height * 0.1,
            tintColor: colors.Primary,
          }}
          source={require('../assets/images/arrow_back_FILL0_wght400_GRAD0_opsz48.png')}
        />
      </TouchableOpacity>
      <QRCodeScanner
        cameraStyle={{height: height, width: width}}
        reactivate={true}
        reactivateTimeout={4000}
        onRead={onSuccess}
        flashMode={RNCamera.Constants.FlashMode.auto}
        showMarker={true}
        markerStyle={{marginTop: -80, borderColor: colors.White}}
      />
    </View>
  ) : (
    <NoCameraPermission />
  );
};

export default QRScanner;
