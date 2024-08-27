import * as React from 'react';
import {useState, useEffect, useMemo, useRef, useContext} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Pressable,
  Platform,
  Alert,
  AppState,
} from 'react-native';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import {PermissionsAndroid} from 'react-native';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
  requestMultiple,
} from 'react-native-permissions';

import styles from './styles/home.styles';
import Header from '../components/header';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  useDerivedValue,
  runOnJS,
} from 'react-native-reanimated';
import {PanGestureHandler} from 'react-native-gesture-handler';
import {useFocusEffect} from '@react-navigation/native';
import Screen from '../components/screen';
import {navigate} from '../utils/navigationUtils';
import {AppContext} from '../context/appContextProvider';
import Snackbar from 'react-native-snackbar';
import SplashScreen from 'react-native-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PushNotification from 'react-native-push-notification';
const {width} = Dimensions.get('window');

const IMAGE_WIDTH = (width - 24) / 3;

const Home = () => {
  const [images, setImages] = useState([]);

  const selectedImagesShared = useSharedValue([]);
  const numOfSelectedImages = useRef(0);
  const [temp, setTemp] = useState();
  const [hasStoragePermission, setHasStoragePermission] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const {setSelectedImagesArray, setBarcodeDetails, string} =
    useContext(AppContext);
  const [endCursor, setEndCursor] = useState(null);
  // const memoizedValue = useMemo(() => renderItem, [selectedImages, images]);

  const requestStoragePermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        {
          title: 'Permission title',
          message: 'Permission message',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      } else {
      }
    } catch (err) {
      // console.warn(err);
    }
  };

  const getMedia = () => {
    setIsLoading(true);
    CameraRoll.getPhotos({
      first: 10000,
      assetType: 'All',
      include: ['filename', 'fileSize'],
      mimeTypes: ['image/jpeg', 'video/mp4', 'video/quicktime'],
    })
      .then(r => {
        // console.log(r.edges);
        // const images = r.edges.map(item => {
        //   return {
        //     node: {
        //       image: {
        //         uri: item.node.image.uri,
        //       },
        //     },
        //   };
        // });
        const imagesToAdd = r.edges.filter(
          item =>
            item?.node?.image?.filename?.split('.')[
              item?.node?.image?.filename?.split('.')?.length - 1
            ] !== 'qt',
        );
        setImages(imagesToAdd);
        setEndCursor(r?.page_info?.end_cursor);
        setIsLoading(false);
      })
      .catch(err => {
        Alert.alert(err?.message);
        setIsLoading(false);
      });
  };

  const getNextPage = () => {
    CameraRoll.getPhotos({
      first: 10000,
      after: endCursor,
      assetType: 'All',
      include: ['filename', 'fileSize'],
      mimeTypes: ['image/jpeg', 'video/mp4', 'video/quicktime'],
    })
      .then(r => {
        const imagesToAdd = r.edges.filter(
          item =>
            item?.node?.image?.filename?.split('.')[
              item?.node?.image?.filename?.split('.')?.length - 1
            ] !== 'qt',
        );
        setImages(images => [...images, ...imagesToAdd]);
        setEndCursor(r?.page_info?.end_cursor);
        setIsLoading(false);
      })
      .catch(err => {
        Alert.alert(err?.message);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    // const obj = {
    //   startIdentifier: 'PPCaptureApp',
    //   companyName: 'ProfitPlus',
    //   companyAbbreviation: 'PP+',
    //   suffix: 'PP',
    //   employeeInitials: 'FDG',
    //   key: '5OWQTEDH7POT5N2HF3D',
    //   secret: 'MDk3dGw1Y3o0eTh5WDFtbWdwQldaQUVkZUI2bEg3amVNQ2h3Y0lYbkFsZWta',
    //   s3Server: 'fra1.digitaloceanspaces.com',
    //   bucket: 'profitplus',
    //   region: 'fra1',
    // };
    // const obj2 = {
    //   startIdentifier: 'PPCaptureApp',
    //   companyName: 'CAT-Solutions',
    //   companyAbbreviation: 'CAT',
    //   suffix: 'CT',
    //   employeeInitials: 'FDG',
    //   key: '5OWQTEDH7POT5N2HF3DI',
    //   secret: 'Acme',
    //   s3Server: 'ACME',
    //   bucket: 'AC',
    //   region: 'FDG',
    // };
    // const array = [obj, obj2];
    // AsyncStorage.setItem('companyList', JSON.stringify(array));
  }, [images]);

  const blockedPermissionForAboveAPI33 = () => {
    Alert.alert(
      string.Storage_access_denied,
      string.Need_storage_permission_to_display_and_upload_Images_Please_go_to_settings_and_allow_access,
      [
        {
          text: string.Cancel,
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {text: string.CONTINUE, onPress: () => openSettings()},
      ],
    );
  };

  const requestAndroidPermissionForAboveAPI33 = async () => {
    return requestMultiple([
      PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
      PERMISSIONS.ANDROID.READ_MEDIA_VIDEO,
    ])
      .then(statuses => {
        const mediaImagesPermissionStatus =
          statuses[PERMISSIONS.ANDROID.READ_MEDIA_IMAGES];
        const mediaVideoPermissionStatus =
          statuses[PERMISSIONS.ANDROID.READ_MEDIA_VIDEO];
        if (
          mediaImagesPermissionStatus === RESULTS?.BLOCKED ||
          mediaVideoPermissionStatus === RESULTS?.BLOCKED
        ) {
          blockedPermissionForAboveAPI33();
          return false;
        }
        return (
          mediaImagesPermissionStatus === RESULTS?.GRANTED &&
          mediaVideoPermissionStatus === RESULTS?.GRANTED
        );
      })
      .catch(error => {
        console.log(
          '🚀 ~ requestAndroidPermissionForAboveAPI33 ~ error:',
          error,
        );
        return false;
      });
  };

  const checkAndroidPermission = async () => {
    if (Platform.Version < 33) {
      const status = await check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
      if (status === RESULTS.GRANTED) {
        setHasStoragePermission(true);
        getMedia();
      } else if (status === RESULTS.LIMITED) {
        setHasStoragePermission(true);
        getMedia();
      } else if (status === RESULTS.BLOCKED) {
        setHasStoragePermission(false);
        setIsLoading(false);
      } else {
        const result = await request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
        if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
          setHasStoragePermission(true);
          getMedia();
        } else {
          setHasStoragePermission(false);
          setIsLoading(false);
        }
      }
    } else {
      const status = await check(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES);
      console.log('🚀 ~ checkAndroidPermission ~ status:', status);
      const status2 = await check(PERMISSIONS.ANDROID.READ_MEDIA_VIDEO);
      console.log('🚀 ~ checkAndroidPermission ~ status2:', status2);
      if (status === RESULTS.BLOCKED || status2 === RESULTS.BLOCKED) {
        setHasStoragePermission(false);
        setIsLoading(false);
      } else if (status === RESULTS.GRANTED && status2 === RESULTS.GRANTED) {
        setHasStoragePermission(true);
        getMedia();
      } else if (status === RESULTS.LIMITED && status2 === RESULTS.LIMITED) {
        setHasStoragePermission(true);
        getMedia();
      } else {
        const result = await requestAndroidPermissionForAboveAPI33();
        console.log('🚀 ~ checkAndroidPermission ~ result:', result);
        if (result) {
          // console.log('🚀 ~ checkAndroidPermission ~ result:', result);
          setHasStoragePermission(true);
          getMedia();
        } else {
          setHasStoragePermission(false);
          setIsLoading(false);
        }
      }
    }
  };

  const requestAndroidPermission = async () => {
    if (Platform.Version < 33) {
      const status = await check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
      if (status === RESULTS.BLOCKED) {
        blockedPermissionForAboveAPI33();
        setHasStoragePermission(false);
      } else if (status === RESULTS.DENIED) {
        const result = await request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
        if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
          setHasStoragePermission(true);

          getMedia();
        }
      } else if (status === RESULTS.GRANTED) {
        setHasStoragePermission(true);
      }
    } else {
      const status = await check(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES);
      const status2 = await check(PERMISSIONS.ANDROID.READ_MEDIA_VIDEO);
      console.log('🚀 ~ requestAndroidPermission ~ status:', status, status2);
      if (status === RESULTS.BLOCKED || status2 === RESULTS.BLOCKED) {
        Alert.alert(
          string.Storage_access_denied,
          string.Need_storage_permission_to_display_and_upload_Images_Please_go_to_settings_and_allow_access,
          [
            {
              text: string.Cancel,
              onPress: () => console.log('Cancel Pressed'),
              style: 'cancel',
            },
            {text: string.CONTINUE, onPress: () => openSettings()},
          ],
        );
        setHasStoragePermission(false);
      } else if (status === RESULTS.DENIED || status2 === RESULTS.DENIED) {
        const result = await requestAndroidPermissionForAboveAPI33();
        if (result) {
          setHasStoragePermission(true);

          getMedia();
        }
      } else if (status === RESULTS.GRANTED || status2 === RESULTS.GRANTED) {
        setHasStoragePermission(true);
      }
    }
  };

  const checkIosPermission = async () => {
    const status = await check(PERMISSIONS.IOS.PHOTO_LIBRARY);
    // Alert.alert(status);
    if (status === RESULTS.GRANTED) {
      setHasStoragePermission(true);

      getMedia();
    } else if (status === RESULTS.LIMITED) {
      setHasStoragePermission(true);

      getMedia();
    } else if (status === RESULTS.BLOCKED) {
      setHasStoragePermission(false);
      setIsLoading(false);
    } else {
      const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasStoragePermission(true);

        getMedia();
      } else {
        setHasStoragePermission(false);

        setIsLoading(false);
      }
    }
    // setHasStoragePermission(true);
    // getMedia();
  };

  const requestIosPermission = async () => {
    const status = await check(PERMISSIONS.IOS.PHOTO_LIBRARY);

    if (status === RESULTS.BLOCKED) {
      Alert.alert(
        string.Photolibrary_access_denied,
        string.Need_storage_permission_to_display_and_upload_Images_Please_go_to_settings_and_allow_access,
        [
          {
            text: string.Cancel,
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {text: string.CONTINUE, onPress: () => openSettings()},
        ],
      );
      setHasStoragePermission(false);
    } else if (status === RESULTS.DENIED) {
      const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        setHasStoragePermission(true);

        getMedia();
      }
    } else if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      setHasStoragePermission(true);
      getMedia();
    }
  };

  const requestPermission = () => {
    Platform.OS === 'android'
      ? requestAndroidPermission()
      : requestIosPermission();
  };

  useFocusEffect(
    React.useCallback(() => {
      if (Platform.OS === 'android') {
        checkAndroidPermission();
      } else {
        checkIosPermission();
      }
    }, []),
  );

  const NoStoragePermission = () => {
    return (
      // <Screen>
      <Pressable
        style={styles.noStoragePermissionContainer}
        onPress={requestPermission}>
        <Text style={{color: 'black'}}>
          {Platform.OS === 'android'
            ? string.Need_storage_permission_to_display_and_upload_Images_Click_here_to_allow
            : string.Need_photo_library_access_to_display_and_upload_Images_Click_here_to_allow}
        </Text>
      </Pressable>
      // </Screen>
    );
  };

  const NoImageFound = () => {
    return (
      // <Screen>
      <View style={styles.noStoragePermissionContainer}>
        <Text style={{color: 'black'}}>{string.NO_Images_found}</Text>
      </View>
      // </Screen>
    );
  };

  useEffect(() => {
    SplashScreen.hide();
    // Platform.OS === 'android' && requestStoragePermission();
    // getMedia();

    const appStateChangeEvent = AppState.addEventListener(
      'change',
      appState => {
        if (appState === 'active') {
          if (Platform.OS === 'android') {
            // checkAndroidPermission();
          } else {
            checkIosPermission();
          }
        }
      },
    );
    return () => {
      appStateChangeEvent.remove();
    };
  }, []);

  const BottomComp = () => {
    const [selectedImages, setSelectedImages] = useState([]);

    const setSelectedImagesState = images => {
      setSelectedImages(images);
    };

    useDerivedValue(() => {
      runOnJS(setSelectedImagesState)(selectedImagesShared.value);

      // return selectedImagesShared.value.length;
    }, [selectedImagesShared]);

    const getCompanyList = async () => {
      const companyListRaw = await AsyncStorage.getItem('companyList');
      return companyListRaw ? true : false;
    };

    return (
      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={async () => {
            const isCompanyExists = await getCompanyList();
            if (isCompanyExists) {
              if (selectedImagesShared.value.length > 0) {
                setIsLoading(true);
                setSelectedImagesArray(selectedImagesShared.value);
                setBarcodeDetails(false);
                selectedImagesShared.value = [];
                setSelectedImages([]);
                navigate('Upload');
              } else {
                Alert.alert(string.Please_select_image);
              }
            } else {
              Alert.alert(string.No_companies_found_Please_add_a_company_first);
            }
          }}>
          <Text style={styles.openText}>
            {string.SEND} {selectedImages.length} {string.ITEMS}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const ImageComp = ({item}) => {
    // const [isSelected, setIsSelected] = useState(false);
    const opacity = useSharedValue(0);

    useDerivedValue(() => {
      if (
        selectedImagesShared.value.some(
          image => image.node.image.uri === item.node.image.uri,
        )
      ) {
        opacity.value = 1;
      } else {
        opacity.value = 0;
      }
    }, [selectedImagesShared]);

    const reanimatedStyles = useAnimatedStyle(() => {
      return {
        opacity: opacity.value,
      };
    });

    return (
      <Pressable
        style={styles.imageContainer}
        onPress={() => {
          if (
            selectedImagesShared.value.some(
              image => image.node.image.uri === item.node.image.uri,
            )
          ) {
            selectedImagesShared.value = selectedImagesShared.value.filter(
              i => i.node.image.uri !== item.node.image.uri,
            );
            // opacity.value = withTiming(0, {duration: 300});
          } else {
            selectedImagesShared.value = [
              ...selectedImagesShared.value,
              {
                ...item,
                isUploaded: false,
              },
            ];
            // opacity.value = withTiming(1, {duration: 300});
          }
        }}>
        {item.node.type?.split('/')[0] === 'video' && (
          <Image
            style={[styles.playContainer]}
            source={require('../assets/images/video.png')}
          />
        )}
        <Image
          height={IMAGE_WIDTH}
          width={IMAGE_WIDTH}
          source={{
            uri: item?.node?.image?.uri,
            isStatic: true,
          }}
          style={styles.media}
        />
        <Animated.View style={[styles.selectStatusContainer, reanimatedStyles]}>
          <Image
            style={[styles.roundStatusContainer]}
            source={require('../assets/images/green_selected_round_icon.png')}
          />
        </Animated.View>
      </Pressable>
    );
  };

  // const ImageCompMemo = React.memo(ImageComp, () => true);

  const renderItem = props => {
    const {item} = props;

    return (
      <ImageComp
        item={item}
        // index={index}
      />
    );
  };

  const keyExtractor = (item, index) => item.node.image.uri + index;

  return (
    <Screen isLoading={isLoading} isLogoPressable={false}>
      {hasStoragePermission ? (
        images.length > 0 ? (
          <>
            <View style={styles.downloadTextContainer}>
              <Text style={styles.downloadText}>{string.Images}</Text>
            </View>
            <FlatList
              style={styles.flatListContainer}
              // initialNumToRender={30}
              data={images}
              // maxToRenderPerBatch={30}
              // windowSize={50}
              // extraData={selectedImages}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              numColumns={3}
              overScrollMode="never"
              onEndReachedThreshold={0.94}
              onEndReached={() => {
                if (endCursor) {
                  getNextPage();
                }
              }}
              // removeClippedSubviews={true}
              // getItemLayout={(data, index) => ({
              //   length: IMAGE_WIDTH + 6,
              //   offset: (IMAGE_WIDTH + 6) * index,
              //   index,
              // })}
            />
            <BottomComp />
          </>
        ) : (
          <NoImageFound />
        )
      ) : (
        <NoStoragePermission />
      )}
    </Screen>
  );
};

export default Home;
