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
  AppState,
} from 'react-native';
import Header from '@components/header';
import styles from './styles/upload.styles';
import Screen from '@components/screen';
import DraggableFlatList, {
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import {goBack, navigate} from '../utils/navigationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import {AppContext} from '../context/appContextProvider';
import {RNS3} from 'react-native-aws3';
import {S3} from '@aws-sdk/client-s3';
import {CreateBucketCommand} from '@aws-sdk/client-s3';
import moment from 'moment';
import base64 from 'react-native-base64';
import config from '../config/config';
import UploadModal from '../components/UploadModal';
import Snackbar from 'react-native-snackbar';
import {TapGestureHandler} from 'react-native-gesture-handler';
import PushNotification from 'react-native-push-notification';

let isRunning = true;

const Upload = () => {
  //   const [barcodeDetails, setBarcodeDetails] = useState(false);
  const {barcodeDetails, setBarcodeDetails, string, selectedLanguage} =
    React.useContext(AppContext);
  // const [selectedCompany, setSelectedCompany] = useState({});
  const {selectedImagesArray, setSelectedImagesArray} =
    React.useContext(AppContext);
  let barcodeTextInputNonState = React.useRef(null);
  let selectedCompanyNonState = React.useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [totalFileSizeState, setTotalFileSizeState] = useState(0);
  const [isScanBarcodeSelected, setIsScanBarcodeSelected] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const isFailedRef = React.useRef(false);

  useEffect(() => {
    isFailedRef.current = isFailed;
  }, [isFailed]);

  const uploadImages = async uploadPath => {
    setIsUploading(true);
    isRunning = true;
    let breakNeeded = false;

    console.log(
      '🚀 ~ file: upload.js ~ line 257 ~ BottomComp ~ uploadPath',
      uploadPath,
    );
    setIsVisible(true);
    // try {
    //   const s3Client = new S3({
    //     endpoint: {hostname: 'sfo3.digitaloceanspaces.com'},
    //     region: 'us-east-1',
    //     credentials: {
    //       accessKeyId: 'HK27KQHF3OTEHARW4KSN',
    //       secretAccessKey: '5XoE2N+XZ+MPe5m+IbkeDYNh2U6/Z43Bz1WJuSW1EDI',
    //     },
    //   });

    //   const bucketParams = {Bucket: uploadPath?.companyAbbreviation};

    //   const data = await s3Client.send(new CreateBucketCommand(bucketParams));
    //   console.log('Success', data);
    // } catch (error) {
    //   console.log('BUCKET CREATION FAILED', error);
    // }

    const currentDateAndTime = moment().format('YYYYMMDD_HHMMSS');

    let optionalCharacter = '';
    if (uploadPath?.afterPipeData) {
      uploadPath?.afterPipeData.length === 3
        ? (optionalCharacter = `_WF_${uploadPath?.afterPipeData[2]}`)
        : (optionalCharacter = '');
    }

    // selectedImagesArray.forEach(async (element, index) => {
    for (const [index, element] of selectedImagesArray.entries()) {
      let numOfFailes = 0;
      console.log(
        '🚀 ~ file: upload.js ~ line 88 ~ selectedImagesArray.forEach ~ isRunning',
        isRunning,
        isFailed,
        element,
      );
      if (!isRunning) break;
      // console.log(
      //   '🚀 ~ file: upload.js ~ line 88 ~ selectedImagesArray.forEach ~ isRunning',
      //   isFailedRef.current,
      // );

      if (!element.isUploaded) {
        const fileNameOriginal = element.node.image.filename;
        // .replace('.jpg', '')
        // .replace('.jpeg', '')
        // .replace('.mp4', '');
        const fileName = `${currentDateAndTime}_${uploadPath.company.employeeInitials.toLowerCase()}_${fileNameOriginal}${optionalCharacter}`;
        const file = {
          // `uri` can also be a file system path (i.e. file://)
          uri: element.node.image.uri,
          name: fileName,
          type: element.node.type,
        };

        console.log(config);

        const options = {
          keyPrefix: uploadPath?.companyAbbreviation + '/' + uploadPath?.path,
          successActionStatus: 201,
          ...config,
          // bucket: 'captureapp',
          // region: 'fra1',
          // accessKey: '5OWQTEDH7POT5N2HF3DI',
          // secretKey: '97tl5cz4y8yX1mmgpBWZAEdeB6lH7jeMChwcIXnAlek',
          // awsUrl: 'fra1.digitaloceanspaces.com',
        };

        const upload = async () => {
          const result = await RNS3.put(file, options);
          // [isFailed && !isSuccess ? 'abort' : 'progress'](r => r)
          if (result.status === 201) {
            // const selectedImagesNew = selectedImagesArray;
            // selectedImagesNew[index].isUploaded = true;
            setSelectedImagesArray(selectedImagesArray =>
              selectedImagesArray.map(item => {
                if (item.node.image.uri === element.node.image.uri) {
                  return {...item, isUploaded: true};
                }
                return item;
              }),
            );
            if (selectedImagesArray.length - 1 === index) {
              setIsUploading(false);
              setIsSuccess(true);
            }
            return true;
            // throw new Error('Failed to upload image to S3');
          }
          if (result.status !== 201) {
            // return false;
            // setIsFailed(true);
            // setIsSuccess(false);
            // console.log(result.body, 'ewewewe');
            throw new Error('Failed to upload image to S3');
          }
        };

        try {
          await upload();
        } catch (e) {
          console.log(e);
          numOfFailes++;
          if (numOfFailes === 1) {
            const promise1 = await new Promise(function (resolve, reject) {
              setTimeout(async () => {
                // alert('1st try');
                try {
                  const result = await upload();
                } catch (error2) {
                  // if (numOfFailes === 2) {
                  const promise2 = await new Promise(function (
                    resolve,
                    reject,
                  ) {
                    setTimeout(async () => {
                      try {
                        // alert('2nd try');
                        const result = await upload();
                        resolve(result);
                      } catch (error) {
                        // if (numOfFailes > 2) {
                        isRunning = false;
                        setIsUploading(false);
                        setIsSuccess(false);
                        setTimeout(() => {
                          setIsFailed(true);
                        }, 500);
                        breakNeeded = true;
                        resolve('');
                        // break;
                        // }
                      }
                    }, 15000);
                  });
                  // }
                }
                resolve('');
              }, 5000);
            });
          }
        }
        if (breakNeeded) break;
        // .then(response => {
        //   if (response.status === 201) {
        //     const selectedImagesNew = selectedImagesArray;
        //     selectedImagesNew[index].isUploaded = true;
        //     setSelectedImagesArray([...selectedImagesNew]);
        //     if (selectedImagesArray.length - 1 === index) {
        //       setIsSuccess(true);
        //     }
        //   }
        // console.log(response, 'response==>');
        // if (response.status !== 201) {
        //   setIsFailed(true);
        //   setIsSuccess(false);
        //   console.log(response.body, 'ewewewe');
        //   throw new Error('Failed to upload image to S3');
        // }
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
        // })
        // .catch(e => {
        //   console.log(e);
        //   isRunning = false;
        //   setIsSuccess(false);
        //   setTimeout(() => {
        //     setIsFailed(true);
        //   }, 500);
        // });
      }
      setIsUploading(false);
      // });
    }
  };

  const DetailContainer = () => {
    const {selectedImagesArray, setSelectedImagesArray} =
      React.useContext(AppContext);

    useEffect(() => {
      let totalFileSize = 0;
      selectedImagesArray.forEach(item => {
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
          <Text style={styles.totalItemsText}>{string.Total_Items}</Text>
        </View>
        <View style={styles.detailLine} />
        <View style={styles.detailRightContainer}>
          <View style={styles.sizeContainer}>
            <Text style={styles.numOfFilesText}>{totalFileSizeState}</Text>
            <Text style={styles.sizeTypeText}>MB</Text>
          </View>
          <Text style={styles.totalItemsText}>{string.Size}</Text>
        </View>
      </View>
    );
  };

  const ScanBarcodeContainer = ({
    barcodeDetails,
    isScanBarcodeSelected,
    setIsScanBarcodeSelected,
  }) => {
    const isDlOrFr =
      selectedLanguage === 'nl' || selectedLanguage === 'fr' ? true : false;
    console.log(
      '🚀 ~ file: upload.js ~ line 297 ~ Upload ~ isDlOrFr',
      isDlOrFr,
      selectedLanguage,
    );
    return (
      <View style={styles.scanBarcodeContainer}>
        <Pressable
          style={styles.titleContainer}
          onPress={() => {
            // selectedCompanyNonState.current = null;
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
            {string.Scan_barcode}
          </Text>
        </Pressable>
        <View style={{width: '100%'}}>
          <TouchableOpacity
            style={[
              styles.redScanButton,
              isScanBarcodeSelected
                ? barcodeDetails && styles.redScanAgainButton
                : styles.greyScanButton,
              barcodeDetails &&
                selectedLanguage === 'nl' &&
                styles.redScanAgainButtonNl,
              barcodeDetails &&
                selectedLanguage === 'fr' &&
                styles.redScanAgainButtonFR,
            ]}
            onPress={() => isScanBarcodeSelected && navigate('BarcodeScanner')}
            disabled={!isScanBarcodeSelected}>
            <Text
              style={
                isScanBarcodeSelected
                  ? styles.scanButtonRedText
                  : styles.scanButtonGreyText
              }>
              {isScanBarcodeSelected
                ? !barcodeDetails
                  ? string.Scan
                  : string.Scan_again
                : string.Scan}
            </Text>
            <Image
              source={
                isScanBarcodeSelected
                  ? require('../assets/images/red_scan_button.png')
                  : require('../assets/images/disable_scan_button.png')
              }
              style={[
                styles.scanButton,
                barcodeDetails && styles.scanAgainButton,
              ]}
            />
          </TouchableOpacity>
        </View>
        {isScanBarcodeSelected && barcodeDetails && (
          <View style={styles.barcodeDetailsContainer}>
            <View style={styles.barcodeDetailsLine} />
            <View style={styles.barcodeDetails}>
              <View style={styles.barcodeDetail}>
                <Text style={styles.barcodeDetailTextTitle}>
                  {string.Company} :
                </Text>
                <Text style={styles.barcodeDetailTextTitle}>
                  {string.Code} :
                </Text>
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
    const [isEditable, setIsEditable] = useState(true);

    const getCompanyList = async () => {
      setIsCompanyListLoading(true);
      const companyListRaw = await AsyncStorage.getItem('companyList');
      console.log(companyListRaw);
      if (companyListRaw) {
        const companyListArray = JSON.parse(companyListRaw);
        console.log(
          '🚀 ~ file: upload.js ~ line 159 ~ getCompanyList ~ companyListArray',
          companyListArray,
        );
        setCompanyList(companyListArray);
        setSelectedCompany(companyListArray[0]);
        selectedCompanyNonState.current = companyListArray[0];
      } else {
        setSelectedCompany({});
        selectedCompanyNonState.current = null;
      }
      setIsCompanyListLoading(false);
    };

    useFocusEffect(
      React.useCallback(() => {
        // barcodeTextInputNonState.current = barcodeTextInput;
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
      const capitalizedText = text.toUpperCase();
      // console.log(
      //   '🚀 ~ file: upload.js ~ line 293 ~ Upload ~ capitalizedText',
      //   capitalizedText,
      // );
      const finalText = capitalizedText.replace(/[^A-Z0-9]/g, '');

      if (finalText[0] === 'D' && /^\d+$/.test(finalText[1])) {
        const beforePipeDataWithoutD = finalText.slice(1);
        const isAllNumeric = /^\d+$/.test(beforePipeDataWithoutD);
        if (isAllNumeric) {
          // if (finalText.length < 7) {
          barcodeTextInputNonState.current = finalText;
          setBarcodeTextInput(finalText);
          // } else {
          //   barcodeTextInputNonState.current = finalText.slice(0, -1);
          //   setBarcodeTextInput(finalText.slice(0, -1));
          // }
        } else {
          Snackbar.show({
            text: string.Invalid_barcode,
            duration: Snackbar.LENGTH_SHORT,
          });
          // barcodeTextInputNonState.current = finalText.slice(0, -1);
          // setBarcodeTextInput(finalText.slice(0, -1));
          const finalTextToSet =
            finalText.substring(0, 1) +
            beforePipeDataWithoutD.replace(/[^0-9]/g, '');
          barcodeTextInputNonState.current = finalTextToSet;
          setBarcodeTextInput(finalTextToSet);
        }
      } else if (
        finalText[0]?.match(/^[A-Z0-9_.]+$/) &&
        finalText[1]?.match(/^[A-Z0-9_.]+$/)
      ) {
        const beforePipeDataWithoutFirstTwoCharacter = finalText.slice(2);
        const isAllNumeric = /^\d+$/.test(
          beforePipeDataWithoutFirstTwoCharacter,
        );
        if (finalText.length > 2) {
          if (isAllNumeric) {
            barcodeTextInputNonState.current = finalText;
            setBarcodeTextInput(finalText);
          } else {
            Snackbar.show({
              text: string.Invalid_barcode,
              duration: Snackbar.LENGTH_SHORT,
            });
            // barcodeTextInputNonState.current = finalText.slice(0, -1);
            // setBarcodeTextInput(finalText.slice(0, -1));
            const finalTextToSet =
              finalText.substring(0, 2) +
              beforePipeDataWithoutFirstTwoCharacter.replace(/[^0-9]/g, '');
            barcodeTextInputNonState.current = finalTextToSet;
            setBarcodeTextInput(finalTextToSet);
          }
        } else {
          barcodeTextInputNonState.current = finalText;
          setBarcodeTextInput(finalText);
        }
      } else if (finalText[0]?.match(/^[A-Z0-9_.]+$/)) {
        barcodeTextInputNonState.current = finalText;
        setBarcodeTextInput(finalText);
      } else if (finalText.length === 0) {
        barcodeTextInputNonState.current = finalText;
        setBarcodeTextInput(finalText);
      } else {
        Snackbar.show({
          text: string.Invalid_barcode,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    };

    useEffect(() => {
      // const capitalizedText = barcodeTextInput.toUpperCase();
      // setBarcodeTextInput(capitalizedText);
    }, [barcodeTextInput]);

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
            {string.Enter_code_Manually}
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
            // autoCapitalize={'characters'}
            maxLength={10}
            editable={
              !isScanBarcodeSelected && isEditable && companyList.length > 0
            }
            value={barcodeTextInput}
            onChangeText={setBarcodeTextInputFunc}
            secureTextEntry={Platform.OS === 'ios' ? false : true}
            keyboardType={Platform.OS === 'ios' ? null : 'visible-password'}
          />
        </View>
        {!isCompanyListLoading && !isScanBarcodeSelected && (
          <View style={styles.companyDetailsContainer}>
            <View style={styles.barcodeTextDetailsLine} />
            <Text style={styles.selectCompanyText}>
              {companyList.length > 0
                ? string.Select_company
                : string.Please_create_company_first}
            </Text>
            <View style={styles.companyListContainer}>
              {companyList?.map((company, index) => {
                return (
                  <Pressable
                    key={index}
                    style={styles.companyContainer}
                    onPress={() => {
                      selectedCompanyNonState.current = company;
                      setSelectedCompany(company);
                    }}>
                    <View style={styles.companyRadioButtonOuter}>
                      {company?.suffix === selectedCompany?.suffix && (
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

  const prepareDocumentPath = (barcodeBeforePipe, company, afterPipeData) => {
    const companyAbbreviation = company?.companyAbbreviation;
    const firstTwoCharacters = barcodeBeforePipe.substring(0, 2);

    const year = 20 + barcodeBeforePipe.substring(2, 4);

    const remainingNumber = barcodeBeforePipe.slice(2);

    const path = `${firstTwoCharacters}/${year}/${remainingNumber}/`;

    if (afterPipeData) {
      return {
        companyAbbreviation,
        path,
        company,
        afterPipeData,
      };
    } else {
      return {
        companyAbbreviation,
        path,
        company,
      };
    }
  };

  const prepareDossierPath = (barcodeBeforePipe, company, afterPipeData) => {
    const companyAbbreviation = company?.companyAbbreviation;

    const firstCharacter = 'D';

    const path = `${firstCharacter}/${barcodeBeforePipe}/`;

    if (afterPipeData) {
      return {
        companyAbbreviation,
        path,
        company,
        afterPipeData,
      };
    } else {
      return {
        companyAbbreviation,
        path,
        company,
      };
    }
  };

  const checkIsDossier = beforePipeData => {
    if (beforePipeData[0] === 'D') {
      console.log('dossier');
      const beforePipeDataWithoutD = beforePipeData.slice(1);
      const isAllNumeric = /^\d+$/.test(beforePipeDataWithoutD);
      if (isAllNumeric) {
        if (beforePipeData.length <= 8) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    } else {
      return false;
    }
  };
  const barcodePath = () => {
    const beforePipeData = barcodeDetails?.barcodeData.split('|')[0];
    const afterPipeData = barcodeDetails?.barcodeData.split('|')[1];

    const uploadPath =
      barcodeDetails.type === 'document'
        ? prepareDocumentPath(
            beforePipeData,
            barcodeDetails?.company,
            afterPipeData,
          )
        : prepareDossierPath(
            beforePipeData,
            barcodeDetails?.company,
            afterPipeData,
          );
    return uploadPath;
  };
  const uploadPaths = () => {
    console.log(
      '🚀 ~ file: upload.js ~ line 453 ~ uploadPaths ~ barcodeTextInputNonState.current',
      barcodeTextInputNonState.current,
    );
    const isDossier = checkIsDossier(barcodeTextInputNonState.current);

    const uploadPath = !isDossier
      ? prepareDocumentPath(
          barcodeTextInputNonState.current,
          selectedCompanyNonState.current,
        )
      : prepareDossierPath(
          barcodeTextInputNonState.current,
          selectedCompanyNonState.current,
        );
    return uploadPath;
  };

  const checkBarcode = finalText => {
    let isNotDossier = true;
    if (finalText[0] === 'D' && /^\d+$/.test(finalText[1])) {
      const beforePipeDataWithoutD = finalText.slice(1);
      const isAllNumeric = /^\d+$/.test(beforePipeDataWithoutD);
      if (isAllNumeric) {
        if (finalText.length < 7) {
          return true;
        } else {
          isNotDossier = false;
        }
      } else {
        isNotDossier = false;
      }
    } else {
      isNotDossier = false;
    }
    if (
      finalText[0]?.match(/^[A-Z0-9_.]+$/) &&
      finalText[1]?.match(/^[A-Z0-9_.]+$/) &&
      !isNotDossier
    ) {
      const beforePipeDataWithoutFirstTwoCharacter = finalText.slice(2);
      const isAllNumeric = /^\d+$/.test(beforePipeDataWithoutFirstTwoCharacter);
      if (isAllNumeric) {
        if (beforePipeDataWithoutFirstTwoCharacter.length === 8) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    } else {
      return false;
    }
  };

  const BottomComp = ({isScanBarcodeSelected}) => {
    return (
      <View style={styles.bottom}>
        <TouchableOpacity
          style={[styles.bottomButton]}
          onPress={() => {
            // uploadImages(selectedImagesArray);
            if (isScanBarcodeSelected) {
              if (barcodeDetails) {
                console.log(
                  '🚀 ~ file: upload.js ~ line 334 ~ BottomComp ~ barcodeDetails',
                  barcodeDetails,
                );

                uploadImages(barcodePath());
              } else {
                Alert.alert(string.Please_scan_barcode);
              }
            } else {
              if (barcodeTextInputNonState.current) {
                if (selectedCompanyNonState.current?.suffix) {
                  const isAllNumber =
                    barcodeTextInputNonState.current.match(/^\d+$/);
                  console.log(
                    '🚀 ~ file: upload.js ~ line 247 ~ BottomComp ~ isAllNumber',
                    isAllNumber,
                  );
                  if (
                    !isAllNumber &&
                    checkBarcode(barcodeTextInputNonState.current)
                  ) {
                    uploadImages(uploadPaths());
                  } else {
                    Alert.alert(string.Please_enter_valid_barcode);
                  }
                } else {
                  Alert.alert(string.Please_select_company);
                }
              } else {
                Alert.alert(string.Please_enter_barcode);
              }
            }
          }}>
          <Text style={styles.openText}>{string.UPLOAD}</Text>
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
    // const [isScanBarcodeSelected, setIsScanBarcodeSelected] = useState(true);
    return (
      <>
        <View style={styles.barcodeContainer}>
          {/* <KeyboardAvoidingView style={{flex: 1}} behavior="margin"> */}
          {/* <ScrollView overScrollMode="never"> */}
          <ScanBarcodeContainer
            barcodeDetails={barcodeDetails}
            isScanBarcodeSelected={isScanBarcodeSelected}
            setIsScanBarcodeSelected={setIsScanBarcodeSelected}
          />
          <EnterBarcodeContainer
            isScanBarcodeSelected={isScanBarcodeSelected}
            setIsScanBarcodeSelected={setIsScanBarcodeSelected}
          />
          {/* </ScrollView> */}
          {/* </KeyboardAvoidingView> */}
        </View>
        <BottomComp isScanBarcodeSelected={isScanBarcodeSelected} />
      </>
    );
  };

  useEffect(() => {
    if (AppState.currentState === 'background') {
      if (isFailed && !isSuccess) {
        PushNotification.localNotification({
          id: '1',
          channelId: 'progress',
          title: string.Upload_Failed,
          message: string.Try_Again,
          smallIcon: 'ic_launcher',
        });
      }
    }
    if (AppState.currentState === 'background') {
      if (!isFailed && isSuccess) {
        PushNotification.localNotification({
          id: '1',
          channelId: 'progress',
          title: string.Successfully_uploaded,
          // message: 'Uploaded successfully',
          smallIcon: 'ic_launcher',
        });
      }
    }
  }, [isFailed, isSuccess, string]);

  const OnCloseHandler = () => {
    if (isSuccess) return goBack();
    if (isFailed && !isSuccess) {
      setIsSuccess(false);
      setIsFailed(false);
      // setTimeout(() => {
      //   console.log(
      //     '🚀 ~ file: upload.js ~ line 543 ~ OnCloseHandler',
      //     isFailed,
      //   );
      uploadImages(isScanBarcodeSelected ? barcodePath() : uploadPaths());
      // }, 1000);
      return;
    }
    if (!isFailed && !isSuccess) {
      isRunning = false;
      setIsFailed(true);
    } else {
      goBack();
    }
  };
  return (
    <Screen
      isLoading={isLoading}
      isRadius={isLoading ? true : false}
      isScrollable={true}>
      <UploadModal
        totalFileSize={totalFileSizeState}
        visible={isVisible}
        success={isSuccess}
        failed={isFailed}
        onClose={OnCloseHandler}
        selectedImagesArray={selectedImagesArray}
        isUploading={isUploading}
      />
      <View style={styles.topComponent} />
      <DetailContainer />
      <BarcodeContainer />
    </Screen>
  );
};

export default Upload;
