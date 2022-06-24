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
  Platform,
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
import {AppContext} from '../context/appContextProvider';

const Upload = () => {
  const [isScanBarcodeSelected, setIsScanBarcodeSelected] = useState(true);
  //   const [barcodeDetails, setBarcodeDetails] = useState(false);
  const {barcodeDetails, setBarcodeDetails} = React.useContext(AppContext);

  const DetailContainer = () => {
    const [totalFileSizeState, setTotalFileSizeState] = useState(true);
    const {selectedImagesArray} = React.useContext(AppContext);

    useEffect(() => {
      let totalFileSize = 0;
      selectedImagesArray.forEach(item => {
        console.log(item.node.image.fileSize);
        totalFileSize =
          parseInt(totalFileSize) + parseInt(item.node.image.fileSize);
      });
      const finalSize = parseFloat(totalFileSize / 1000 / 1000).toFixed(2);
      setTotalFileSizeState(finalSize);
    }, [selectedImagesArray]);

    return (
      <View style={styles.detailContainer}>
        <View style={styles.detailLeftContainer}>
          <Text style={styles.numOfFilesText}>
            {selectedImagesArray?.length}
          </Text>
          <Text style={styles.totalItemsText}>Total Items</Text>
        </View>
        <View style={styles.detailLine} />
        <View style={styles.detailRightContainer}>
          <View style={styles.sizeContainer}>
            <Text style={styles.numOfFilesText}>{totalFileSizeState}</Text>
            <Text style={styles.sizeTypeText}>MB</Text>
          </View>
          <Text style={styles.totalItemsText}>Size</Text>
        </View>
      </View>
    );
  };

  const ScanBarcodeContainer = ({barcodeDetails}) => {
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
        <TouchableOpacity
          onPress={() => isScanBarcodeSelected && navigate('BarcodeScanner')}
          disabled={!isScanBarcodeSelected}>
          <Image
            source={
              isScanBarcodeSelected
                ? !barcodeDetails
                  ? require('../assets/images/red_scan_button.png')
                  : require('../assets/images/scan_again_button.png')
                : require('../assets/images/disable_scan_button.png')
            }
            style={[
              styles.scanButton,
              barcodeDetails && styles.scanAgainButton,
            ]}
          />
        </TouchableOpacity>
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
                  {barcodeDetails.company.companyName}
                </Text>
                <Text style={styles.barcodeDetailTextDescription}>
                  {barcodeDetails.barcodeData}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  };

  const EnterBarcodeContainer = () => {
    const [companyList, setCompanyList] = useState();
    const [selectedCompany, setSelectedCompany] = useState({});
    const [barcodeTextInput, setBarcodeTextInput] = useState('');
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
      return () => {
        // setBarcodeDetails();
      };
    }, []);

    const setBarcodeTextInputFunc = text => {
      console.log(
        '🚀 ~ file: upload.js ~ line 143 ~ EnterBarcodeContainer ~ text',
        text,
      );
      //   const finalText = text.toUpperCase();
      const finalText = text.replace(/[^A-Za-z0-9]/g, '');
      setBarcodeTextInput(finalText);
    };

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
              Platform.OS === 'android' && {padding: 0},
            ]}
            maxLength={10}
            editable={!isScanBarcodeSelected}
            value={barcodeTextInput}
            onChangeText={setBarcodeTextInputFunc}
          />
        </View>
        {!isScanBarcodeSelected && (
          <View style={styles.companyDetailsContainer}>
            <View style={styles.barcodeTextDetailsLine} />
            <Text style={styles.selectCompanyText}>Select Company :</Text>
            <View style={styles.companyListContainer}>
              {companyList?.map((company, index) => {
                return (
                  <Pressable
                    key={index}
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

  const BottomComp = () => {
    return (
      <View style={styles.bottom}>
        <TouchableOpacity
          style={[
            styles.bottomButton,
            // companyList?.length >= 10 && styles.disabledButton,
          ]}
          //   disabled={data?.length >= 10 ? true : false}
          onPress={() => {}}>
          <Text style={styles.openText}>UPLOAD</Text>
        </TouchableOpacity>
      </View>
    );
  };

  useFocusEffect(
    React.useCallback(() => {
      console.log(barcodeDetails);
      console.log(
        '🚀 ~ file: upload.js ~ line 188 ~ useEffect ~ barcodeDetails',
        barcodeDetails,
      );
    }, [barcodeDetails]),
  );

  return (
    <Screen isLoading={false} isRadius={false} isScrollable={true}>
      <View style={styles.topComponent} />
      <DetailContainer />
      <View style={styles.barcodeContainer}>
        <ScanBarcodeContainer barcodeDetails={barcodeDetails} />
        <EnterBarcodeContainer />
      </View>
      <BottomComp />
    </Screen>
  );
};

export default Upload;
