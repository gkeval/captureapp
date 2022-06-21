import * as React from 'react';
import {useState, useEffect, useMemo, useRef} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Pressable,
  Platform,
} from 'react-native';
import CameraRoll from '@react-native-community/cameraroll';
import {PermissionsAndroid} from 'react-native';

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
const {width} = Dimensions.get('window');

const IMAGE_WIDTH = (width - 24) / 3;

const Home = () => {
  const [images, setImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const selectedImagesShared = useSharedValue([]);
  const numOfSelectedImages = useRef(0);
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
        console.log('You can use the EXTERNAL_STORAGE');
      } else {
        console.log('EXTERNAL_STORAGE permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const getMedia = () => {
    CameraRoll.getPhotos({
      first: 1000,
      assetType: 'All',
      mimeTypes: ['image/jpeg', 'video/mp4'],
    })
      .then(r => {
        // console.log(r.edges);
        const images = r.edges.map(item => {
          return {
            node: {
              image: {
                uri: item.node.image.uri,
              },
            },
          };
        });
        setImages(images);
      })
      .catch(err => {
        console.log(err);
      });
  };

  useEffect(() => {
    console.log(images);
  }, [images]);

  useEffect(() => {
    Platform.OS === 'android' && requestStoragePermission();
    getMedia();
  }, []);

  const setSelectedImagesState = images => {
    setSelectedImages(images);
  };

  useDerivedValue(() => {
    runOnJS(setSelectedImagesState)(selectedImagesShared.value);
    console.log(selectedImagesShared.value.length);
    return selectedImagesShared.value.length;
  }, [selectedImagesShared]);

  const BottomComp = () => {
    return (
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.bottomButton} onPress={getMedia}>
          <Text style={styles.openText}>
            SEND {selectedImages.length} ITEMS
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const ImageComp = ({item}) => {
    // const [isSelected, setIsSelected] = useState(false);
    const opacity = useSharedValue(0);

    useDerivedValue(() => {
      if (selectedImagesShared.value.includes(item.node.image.uri)) {
        opacity.value = withTiming(1, {duration: 300});
      } else {
        opacity.value = withTiming(0, {duration: 300});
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
          if (selectedImagesShared.value.includes(item.node.image.uri)) {
            selectedImagesShared.value = selectedImagesShared.value.filter(
              i => i !== item.node.image.uri,
            );
            // opacity.value = withTiming(0, {duration: 300});
          } else {
            selectedImagesShared.value = [
              ...selectedImagesShared.value,
              item.node.image.uri,
            ];
            // opacity.value = withTiming(1, {duration: 300});
          }
        }}>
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
    // console.log(item?.node?.image?.uri);
    console.log(props);
    return (
      <ImageComp
        item={{
          node: {
            image: {
              uri: item.node.image.uri,
            },
          },
        }}
        // index={index}
      />
    );
  };

  const keyExtractor = (item, index) => item.node.image.uri + index;

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.downloadText}>
        <Text>Downloads/ Images</Text>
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
        // removeClippedSubviews={true}
        // getItemLayout={(data, index) => ({
        //   length: IMAGE_WIDTH + 6,
        //   offset: (IMAGE_WIDTH + 6) * index,
        //   index,
        // })}
      />
      <BottomComp />
    </View>
  );
};

export default Home;
