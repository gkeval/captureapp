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
  Alert,
  KeyboardAvoidingView,
  ScrollView,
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
import {RNS3} from 'react-native-aws3';

const Upload = () => {
  //   const [barcodeDetails, setBarcodeDetails] = useState(false);
  const {barcodeDetails, setBarcodeDetails} = React.useContext(AppContext);
  //   const [selectedCompany, setSelectedCompany] = useState({});
  //   const {selectedImagesArray} = React.useContext(AppContext);
  let barcodeTextInputNonState = null;
  let selectedCompanyNonState = null;
  const [isLoading, setIsLoading] = useState(false);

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

  const ScanBarcodeContainer = ({
    barcodeDetails,
    isScanBarcodeSelected,
    setIsScanBarcodeSelected,
  }) => {
    return (
      <View style={styles.scanBarcodeContainer}>
        <Pressable
          style={styles.titleContainer}
          onPress={() => {
            // selectedCompanyNonState = null;
            setIsScanBarcodeSelected(true);
          }}>
          <View style={styles.radioButtonOuter}>
            {isScanBarcodeSelected && <View style={styles.radioButtonInner} />}
          </View>
          <Text
            style={
              isScanBarcodeSelected
                ? styles.titleTextSelected
                : styles.titleTextNotSelected
            }>
            Scan Barcode
          </Text>
        </Pressable>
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

  const EnterBarcodeContainer = ({
    isScanBarcodeSelected,
    setIsScanBarcodeSelected,
  }) => {
    const [companyList, setCompanyList] = useState([]);
    const [barcodeTextInput, setBarcodeTextInput] = useState('');
    const [isCompanyListLoading, setIsCompanyListLoading] = useState(true);
    const [selectedCompany, setSelectedCompany] = useState({});
    // const [selectedCompany, setSelectedCompany] = useState({});
    // const [barcodeTextInput, setBarcodeTextInput] = useState('');
    const getCompanyList = async () => {
      setIsCompanyListLoading(true);
      const companyList = await AsyncStorage.getItem('companyList');
      console.log(companyList);
      if (companyList) {
        const companyListArray = JSON.parse(companyList);
        setCompanyList(companyListArray);
      }
      setSelectedCompany({});
      selectedCompanyNonState = null;
      setIsCompanyListLoading(false);
    };

    useFocusEffect(
      React.useCallback(() => {
        getCompanyList();
        return () => {
          // setBarcodeDetails();
        };
      }, []),
    );

    const setBarcodeTextInputFunc = text => {
      console.log(
        '🚀 ~ file: upload.js ~ line 143 ~ EnterBarcodeContainer ~ text',
        text,
      );
      //   const finalText = text.toUpperCase();
      const finalText = text.replace(/[^A-Z0-9]/g, '');
      barcodeTextInputNonState = finalText;
      setBarcodeTextInput(finalText);
    };

    return (
      <View style={styles.scanBarcodeContainer}>
        <Pressable
          style={styles.titleContainer}
          onPress={() => setIsScanBarcodeSelected(false)}>
          <View style={styles.radioButtonOuter}>
            {!isScanBarcodeSelected && <View style={styles.radioButtonInner} />}
          </View>
          <Text
            style={
              !isScanBarcodeSelected
                ? styles.titleTextSelected
                : styles.titleTextNotSelected
            }>
            Enter Code Manually
          </Text>
        </Pressable>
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
            autoCapitalize={'characters'}
            maxLength={10}
            editable={!isScanBarcodeSelected}
            value={barcodeTextInput}
            onChangeText={setBarcodeTextInputFunc}
          />
        </View>
        {!isCompanyListLoading && !isScanBarcodeSelected && (
          <View style={styles.companyDetailsContainer}>
            <View style={styles.barcodeTextDetailsLine} />
            <Text style={styles.selectCompanyText}>
              {companyList.length > 0
                ? 'Select Company :'
                : 'Please Insert Company first'}
            </Text>
            <View style={styles.companyListContainer}>
              {companyList?.map((company, index) => {
                return (
                  <Pressable
                    key={index}
                    style={styles.companyContainer}
                    onPress={() => {
                      selectedCompanyNonState = company;
                      setSelectedCompany(company);
                    }}>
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

  const BottomComp = ({isScanBarcodeSelected}) => {
    const {selectedImagesArray} = React.useContext(AppContext);
    const uploadImages = () => {
      setIsLoading(true);
      selectedImagesArray.forEach((element, index) => {
        const file = {
          // `uri` can also be a file system path (i.e. file://)
          uri: element.node.image.uri,
          name: element.node.image.filename,
          type: element.node.type,
        };

        const options = {
          keyPrefix: 'uploads/',
          bucket: 'keval',
          region: 'sfo3',
          accessKey: 'HK27KQHF3OTEHARW4KSN',
          secretKey: '5XoE2N+XZ+MPe5m+IbkeDYNh2U6/Z43Bz1WJuSW1EDI',
          successActionStatus: 201,
          awsUrl: 'sfo3.digitaloceanspaces.com',
        };

        RNS3.put(file, options)
          .then(response => {
            if (selectedImagesArray.length - 1 === index) {
              setIsLoading(false);
              if (response.status === 201) Alert.alert('Upload sucessful');
            }
            console.log(response, 'response==>');
            if (response.status !== 201)
              throw new Error('Failed to upload image to S3');
            console.log(response.body, 'ewewewe');
            /**
             * {
             *   postResponse: {
             *     bucket: "your-bucket",
             *     etag : "9f620878e06d28774406017480a59fd4",
             *     key: "uploads/image.png",
             *     location: "https://your-bucket.s3.amazonaws.com/uploads%2Fimage.png"
             *   }
             * }
             */
          })
          .catch(e => alert(e));
      });
    };

    return (
      <View style={styles.bottom}>
        <TouchableOpacity
          style={[
            styles.bottomButton,
            // companyList?.length >= 10 && styles.disabledButton,
          ]}
          //   disabled={data?.length >= 10 ? true : false}
          onPress={() => {
            // uploadImages(selectedImagesArray);
            if (isScanBarcodeSelected) {
              if (barcodeDetails) {
                // if (selectedCompany.suffix) {
                uploadImages(selectedImagesArray);
                // } else {
                //   Alert.alert('Please select company');
                // }
              } else {
                Alert.alert('Please scan barcode');
              }
            } else {
              if (barcodeTextInputNonState) {
                if (selectedCompanyNonState?.suffix) {
                  const isAllNumber = barcodeTextInputNonState.match(/^\d+$/);
                  console.log(
                    '🚀 ~ file: upload.js ~ line 247 ~ BottomComp ~ isAllNumber',
                    isAllNumber,
                  );
                  if (!isAllNumber) {
                  } else {
                    Alert.alert('Please enter valid barcode');
                  }
                  uploadImages(selectedImagesArray);
                } else {
                  Alert.alert('Please select company');
                }
              } else {
                Alert.alert('Please enter barcode');
              }
            }
          }}>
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

  const BarcodeContainer = () => {
    const [isScanBarcodeSelected, setIsScanBarcodeSelected] = useState(true);
    return (
      <>
        <View style={styles.barcodeContainer}>
          <KeyboardAvoidingView style={{flex: 1}} behavior="margin">
            <ScrollView overScrollMode="never">
              <ScanBarcodeContainer
                barcodeDetails={barcodeDetails}
                isScanBarcodeSelected={isScanBarcodeSelected}
                setIsScanBarcodeSelected={setIsScanBarcodeSelected}
              />
              <EnterBarcodeContainer
                isScanBarcodeSelected={isScanBarcodeSelected}
                setIsScanBarcodeSelected={setIsScanBarcodeSelected}
              />
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
        <BottomComp isScanBarcodeSelected={isScanBarcodeSelected} />
      </>
    );
  };

  const DetailContainerMemo = React.memo(DetailContainer);

  return (
    <Screen
      isLoading={isLoading}
      isRadius={isLoading ? true : false}
      isScrollable={false}>
      <View style={styles.topComponent} />
      <DetailContainerMemo />
      <BarcodeContainer />
    </Screen>
  );
};

export default Upload;
