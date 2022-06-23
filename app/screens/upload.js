import * as React from 'react';
import {useState, useEffect} from 'react';
import {
  Image,
  ImageBackground,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import Header from '@components/header';
import styles from './styles/upload.styles';
import Screen from '@components/screen';
import DraggableFlatList, {
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import {navigate} from '../utils/navigationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';

const Upload = () => {
  const [isScanBarcodeSelected, setIsScanBarcodeSelected] = useState(true);
  const [barcodeDetails, setBarcodeDetails] = useState(true);

  const DetailContainer = () => {
    return (
      <View style={styles.detailContainer}>
        <View style={styles.detailLeftContainer}>
          <Text style={styles.numOfFilesText}>6</Text>
          <Text style={styles.totalItemsText}>Total Items</Text>
        </View>
        <View style={styles.detailLine} />
        <View style={styles.detailRightContainer}>
          <View style={styles.sizeContainer}>
            <Text style={styles.numOfFilesText}>200</Text>
            <Text style={styles.sizeTypeText}>MB</Text>
          </View>
          <Text style={styles.totalItemsText}>Size</Text>
        </View>
      </View>
    );
  };

  const ScanBarcodeContainer = () => {
    return (
      <View style={styles.scanBarcodeContainer}>
        <View style={styles.titleContainer}>
          <Pressable
            style={styles.radioButtonOuter}
            onPress={() => setIsScanBarcodeSelected(true)}>
            {isScanBarcodeSelected && <View style={styles.radioButtonInner} />}
          </Pressable>
          <Text
            style={
              isScanBarcodeSelected
                ? styles.titleTextSelected
                : styles.titleTextNotSelected
            }>
            Scan Barcode
          </Text>
        </View>
        <Image
          source={
            isScanBarcodeSelected
              ? !barcodeDetails
                ? require('../assets/images/red_scan_button.png')
                : require('../assets/images/scan_again_button.png')
              : require('../assets/images/disable_scan_button.png')
          }
          style={[styles.scanButton, barcodeDetails && styles.scanAgainButton]}
        />
        {isScanBarcodeSelected && barcodeDetails && (
          <View style={styles.barcodeDetailsContainer}>
            <View style={styles.barcodeDetailsLine} />
            <View style={styles.barcodeDetails}>
              <View style={styles.barcodeDetail}>
                <Text style={styles.barcodeDetailTextTitle}>Company :</Text>
                <Text style={styles.barcodeDetailTextTitle}>Code :</Text>
              </View>
              <View style={styles.barcodeDetailRight}>
                <Text style={styles.barcodeDetailTextDescription}>
                  CAT- Solutions
                </Text>
                <Text style={styles.barcodeDetailTextDescription}>
                  SQ22000028|CT
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  };

  const EnterBarcodeContainer = () => {
    const [companyList, setCompanyList] = useState([
      {companyName: 'Company Name', suffix: 'CT'},
      {companyName: 'Company Name', suffix: 'CT2'},
    ]);
    const [selectedCompany, setSelectedCompany] = useState({});
    const getCompanyList = async () => {
      const companyList = await AsyncStorage.getItem('companyList');
      console.log(companyList);
      if (companyList) {
        const companyListArray = JSON.parse(companyList);
        setCompanyList(companyListArray);
      }
    };

    useEffect(() => {
      getCompanyList();
    }, []);

    return (
      <View style={styles.scanBarcodeContainer}>
        <View style={styles.titleContainer}>
          <Pressable
            style={styles.radioButtonOuter}
            onPress={() => setIsScanBarcodeSelected(false)}>
            {!isScanBarcodeSelected && <View style={styles.radioButtonInner} />}
          </Pressable>
          <Text
            style={
              !isScanBarcodeSelected
                ? styles.titleTextSelected
                : styles.titleTextNotSelected
            }>
            Enter Code Manually
          </Text>
        </View>
        <View
          style={[
            styles.barcodeTextInputContainer,
            !isScanBarcodeSelected && styles.barcodeTextSelected,
          ]}>
          <TextInput
            style={[
              styles.barcodeTextInput,
              !isScanBarcodeSelected && styles.barcodeTextSelected,
            ]}
            editable={!isScanBarcodeSelected}
          />
        </View>
        {!isScanBarcodeSelected && (
          <View style={styles.companyDetailsContainer}>
            <View style={styles.barcodeTextDetailsLine} />
            <Text style={styles.selectCompanyText}>Select Company :</Text>
            <View style={styles.companyListContainer}>
              {companyList.map((company, index) => {
                return (
                  <Pressable
                    style={styles.companyContainer}
                    onPress={() => setSelectedCompany(company)}>
                    <View style={styles.companyRadioButtonOuter}>
                      {company.suffix === selectedCompany.suffix && (
                        <View style={styles.companyRadioButtonInner} />
                      )}
                    </View>
                    <Text style={styles.companyNameText}>
                      {company.companyName}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <Screen isLoading={false} isRadius={false}>
      <View style={styles.topComponent} />
      <DetailContainer />
      <View style={styles.barcodeContainer}>
        <ScanBarcodeContainer />
        <EnterBarcodeContainer />
      </View>
    </Screen>
  );
};

export default Upload;
