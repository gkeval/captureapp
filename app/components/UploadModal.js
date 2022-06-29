import React from 'react';
import {
  View,
  Modal,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import colors from '../theme/colors';
import styles from './styles/modal.style';

const UploadModal = ({
  visible = false,
  success = false,
  onClose,
  failed = false,
}) => {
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
                <TouchableOpacity style={styles.bottomButton} onPress={onClose}>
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
                  <Text style={styles.subText}>(2/8) Files</Text>
                  <Text style={styles.divider}>|</Text>
                  <Text style={styles.subText}>(30/100 MB)</Text>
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
