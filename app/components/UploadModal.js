import React, {useEffect, useState} from 'react';
import {
  View,
  Modal,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  AppState,
  Platform,
} from 'react-native';
import PushNotification from 'react-native-push-notification';
import {AppContext} from '../context/appContextProvider';
import colors from '../theme/colors';
import {goBack} from '../utils/navigationUtils';
import styles from './styles/modal.style';

const UploadModal = ({
  totalFileSize,
  visible = false,
  success = false,
  onClose,
  failed = false,
  isUploading,
  networkSpeed,
  errorMessage,
}) => {
  const {selectedImagesArray, string} = React.useContext(AppContext);
  const [completedFiles, setCompletedFiles] = useState(0);
  const [completedFilesSize, setCompletedFilesSize] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [elapsedTimeInDetail, setElapsedTimeInDetail] = useState(
    `0 ${string.sec}`,
  );

  function secondsToTime(secs = 0) {
    if (secs === 0) return `0 ${string.sec}`;
    var hours = Math.floor(secs / (60 * 60));

    var divisor_for_minutes = secs % (60 * 60);
    var minutes = Math.floor(divisor_for_minutes / 60);

    var divisor_for_seconds = divisor_for_minutes % 60;
    var seconds = Math.ceil(divisor_for_seconds);

    let obj = '';
    if (hours) obj += hours + '' + string.hour + ' ';
    if (minutes) obj += minutes + ' ' + string.min + ' ';
    if (seconds) obj += seconds + ' ' + string.sec;
    return obj;
  }

  useEffect(() => {
    // console.log(selectedImagesArray);
    if (selectedImagesArray?.length) {
      // alert('going');
      const uploadImages = selectedImagesArray.filter(i => i.isUploaded).length;
      // alert(JSON.stringify(selectedImagesArray.map(item => item.isUploaded)));
      setCompletedFiles(uploadImages);
      let totalFileSize = 0;
      selectedImagesArray.forEach(item => {
        if (item.isUploaded) {
          totalFileSize =
            parseInt(totalFileSize) + parseInt(item.node.image.fileSize);
        }
      });
      const finalSize = parseFloat(totalFileSize / 1000 / 1000).toFixed(2);
      setCompletedFilesSize(finalSize);
    }
  }, [selectedImagesArray]);

  useEffect(() => {
    let interval = null;
    console.log(
      '🚀 ~ file: UploadModal.js ~ line 91 ~ useEffect ~ isUploading',
      isUploading,
    );
    if (isUploading) {
      setElapsedTime(0);
      setElapsedTimeInDetail(secondsToTime(0));
      interval = setInterval(() => {
        // if (networkSpeed > 0) {
        setElapsedTime(time => {
          setElapsedTimeInDetail(secondsToTime(time + 1));
          return time + 1;
        });
        // }
      }, 1000);
    } else {
      setElapsedTime(0);
      setElapsedTimeInDetail(secondsToTime(0));
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isUploading]);

  // useEffect(() => {
  //   if (AppState.currentState === 'background') {
  //     console.log('notification');
  //     Platform.OS === 'android' &&
  //       PushNotification.localNotification({
  //         id: '1',
  //         channelId: 'progress',
  //         title: string.Uploading,
  //         message: `${completedFiles}/${
  //           selectedImagesArray?.length || 0
  //         } | ${completedFilesSize}/${totalFileSize} MB`,
  //         smallIcon: 'ic_launcher',
  //         ongoing: true,
  //       });
  //   }
  // }, [
  //   completedFiles,
  //   selectedImagesArray,
  //   completedFilesSize,
  //   totalFileSize,
  //   string,
  // ]);

  // useEffect(() => {
  //   const appStateChangeEvent = AppState.addEventListener(
  //     'change',
  //     appState => {
  //       if (appState === 'background') {
  //         if (isUploading) {
  //           Platform.OS === 'android' &&
  //             PushNotification.localNotification({
  //               id: '1',
  //               channelId: 'progress',
  //               title: string.Uploading,
  //               message: `(${completedFiles}/${
  //                 selectedImagesArray?.length || 0
  //               }) | (${completedFilesSize}/${totalFileSize} MB)`,
  //               smallIcon: 'ic_launcher',
  //               ongoing: true,
  //             });
  //         }
  //       }
  //     },
  //   );
  //   return () => {
  //     appStateChangeEvent.remove();
  //   };
  // }, [string]);

  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <SafeAreaView style={{flex: 1}}>
        <View style={styles.menuContainer}>
          <View style={styles.menu}>
            {failed ? (
              <View style={styles.container}>
                <Image
                  style={[styles.logo, {tintColor: 'red'}]}
                  source={require('../assets/images/failed.png')}
                />
                <Text style={styles.menuItemText}>{string.Upload_Failed}</Text>
                {errorMessage !== '' && (
                  <Text style={styles.errorMessage}>
                    Error: {errorMessage?.toString()}
                  </Text>
                )}
                <TouchableOpacity style={styles.bottomButton} onPress={goBack}>
                  <Text style={styles.buttonText}>
                    {string.Clear_selection_and_back_to_the_gallery}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : success ? (
              <View style={styles.container}>
                <Image
                  style={styles.logo}
                  source={require('../assets/images/check.png')}
                />
                <Text style={styles.menuItemText}>
                  {string.Successfully_uploaded}!
                </Text>
              </View>
            ) : (
              <View>
                <Text style={styles.menuItemText}>{string.Uploading}</Text>
                <Text style={styles.subText}>{`${elapsedTimeInDetail}`}</Text>
                <View style={styles.flexBox}>
                  <Text style={styles.subText}>{`(${completedFiles}/${
                    selectedImagesArray?.length || 0
                  }) ${string.Files}`}</Text>
                  <Text style={styles.divider}>|</Text>
                  <Text
                    style={
                      styles.subText
                    }>{`(${completedFilesSize}/${totalFileSize} MB)`}</Text>
                </View>
              </View>
            )}
            <TouchableOpacity
              style={[
                styles.bottomButton,
                failed && {backgroundColor: '#8e1a20', borderWidth: 0},
              ]}
              onPress={onClose}>
              <Text
                style={[styles.buttonText, failed && {color: colors.White}]}>
                {failed
                  ? string.Try_Again
                  : success
                  ? string.Back
                  : string.Cancel}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
export default UploadModal;
