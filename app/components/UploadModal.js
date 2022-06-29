import React, {useEffect, useState} from 'react';
import {
  View,
  Modal,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import {AppContext} from '../context/appContextProvider';
import colors from '../theme/colors';
import { goBack } from '../utils/navigationUtils';
import styles from './styles/modal.style';

const UploadModal = ({
  totalFileSize,
  visible = false,
  success = false,
  onClose,
  failed = false,
}) => {
  const {selectedImagesArray = []} = React.useContext(AppContext);
  const [completedFiles, setCompletedFiles] = useState(0);
  const [completedFilesSize, setCompletedFilesSize] = useState(0);

  useEffect(() => {
    if (selectedImagesArray.length) {
      setCompletedFiles(selectedImagesArray.filter(i => !!i.isUploaded).length);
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
                <Text style={styles.menuItemText}>Upload Failed</Text>
                <TouchableOpacity style={styles.bottomButton} onPress={goBack}>
                  <Text style={styles.buttonText}>
                    {'Clear selection and back to gallery'}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : success ? (
              <View style={styles.container}>
                <Image
                  style={styles.logo}
                  source={require('../assets/images/check.png')}
                />
                <Text style={styles.menuItemText}>Successfully Uploaded!</Text>
              </View>
            ) : (
              <View>
                <Text style={styles.menuItemText}>Uploading...</Text>
                <Text style={styles.subText}>1 min 22 sec remaining</Text>
                <View style={styles.flexBox}>
                  <Text
                    style={
                      styles.subText
                    }>{`(${completedFiles}/${selectedImagesArray.length}) Files`}</Text>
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
                {failed ? 'Try Again' : success ? 'Back' : 'Cancel'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
export default UploadModal;
