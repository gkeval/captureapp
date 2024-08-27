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
  Alert,
} from 'react-native';
import Header from '@components/header';
import styles from './styles/companies.styles';
import Screen from '@components/screen';
import DraggableFlatList, {
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import {navigate} from '../utils/navigationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import base64 from 'react-native-base64';
import {AppContext} from '../context/appContextProvider';

const CompaniesList = props => {
  // const [data, setData] = useState([
  //   'Company A',
  //   'Company B',
  //   'Company C',
  //   'Company D',
  //   'Company E',
  //   'Company F',
  //   'Company G',
  //   'Company H',
  //   'Company I',
  //   'Company J',
  // ]);

  const {data, setData, string, setMountNum} = props;

  const setCompaniesList = async newData => {
    try {
      await AsyncStorage.setItem('companyList', JSON.stringify(newData));
    } catch (error) {
      // console.log(error);
    }
  };
  const onDelete = newData => () => {
    console.log('🚀 ~ onDelete ~ newData:', newData);
    Alert.alert(string.Are_you_sure, string.Subtitle, [
      {
        text: string.No,
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {text: string.Yes, onPress: () => deleteCompany(newData)},
    ]);
  };
  const deleteCompany = async newData => {
    try {
      const updatedData = data.filter((i, index) => index !== newData);
      await AsyncStorage.setItem('companyList', JSON.stringify(updatedData));
      setMountNum(Math.random());
    } catch (error) {
      // console.log(error);
    }
  };

  const renderItem = ({item, drag, isActive, getIndex}) => {
    return (
      <ScaleDecorator>
        <TouchableOpacity
          onLongPress={drag}
          disabled={isActive}
          style={[
            styles.companyContainer,
            data?.length - 1 === getIndex() && styles.companyLastContainer,
          ]}>
          <Text style={styles.companyNameText}>{item.companyName}</Text>
          <View style={styles.arrowIconsContainer}>
            <TouchableOpacity onPress={onDelete(getIndex())}>
              <Image
                source={require('../assets/images/delete.png')}
                style={[styles.arrowIcons, styles.deleteIcon]}
              />
            </TouchableOpacity>
            <Image
              source={require('../assets/images/drag_indicator.png')}
              style={styles.arrowIcons}
            />
            {/* <Image
              source={require('../assets/images/down_arrow.png')}
              style={styles.arrowIcons}
            /> */}
          </View>
        </TouchableOpacity>
      </ScaleDecorator>
    );
  };

  const BottomComp = () => {
    return (
      <View style={styles.bottom}>
        <TouchableOpacity
          style={[
            styles.bottomButton,
            data?.length >= 10 && styles.disabledButton,
          ]}
          // disabled={data?.length >= 10 ? true : false}
          onPress={() => {
            if (data?.length < 10) {
              navigate('QRScanner');
            } else {
              Alert.alert(string.Max_10_companies_can_be_added);
            }
          }}>
          <Text style={styles.openText}>{string.ADD_COMPANY}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const keyExtractor = item => item.suffix;
  return (
    <View style={styles.companiesListContainer}>
      <Text style={styles.title}>{string.Companies}</Text>
      <Text style={styles.description}>
        {string.You_can_drag_and_drop_to_change_sequence}
      </Text>
      <DraggableFlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        overScrollMode="never"
        containerStyle={styles.draggableFlatListContainer}
        onDragEnd={({data}) => {
          setCompaniesList(data);
          setData(data);
        }}
      />
      <BottomComp />
    </View>
  );
};

const AddCompanies = props => {
  const {string} = props;

  return (
    <View style={styles.addCompaniesContainer}>
      <View>
        <Text style={styles.scanQRText}>
          {string.Scan_QR_code_to_add_a_company}
        </Text>
        <Pressable
          style={styles.redScanButton}
          onPress={() => navigate('QRScanner')}>
          <Text style={styles.scanButtonRedText}>{string.Scan}</Text>
          <Image
            source={require('../assets/images/red_scan_button.png')}
            style={styles.scanButton}
          />
        </Pressable>
      </View>
    </View>
  );
};

const Companies = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mountNum, setMountNum] = useState('');
  const {string} = React.useContext(AppContext);

  const getCompanyList = async () => {
    try {
      const companyList = await AsyncStorage.getItem('companyList');
      if (companyList) {
        const companyListArray = JSON.parse(companyList);
        setData(companyListArray);
      } else {
        const companyListArray = [];
        setData(companyListArray);
      }
      setIsLoading(false);
    } catch (e) {
      // console.log(e);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      setIsLoading(true);
      getCompanyList();
    }, [mountNum]),
  );

  return (
    <Screen isLoading={isLoading}>
      {data.length > 0 ? (
        <CompaniesList
          data={data}
          setData={setData}
          string={string}
          setMountNum={setMountNum}
        />
      ) : (
        <AddCompanies string={string} />
      )}
    </Screen>
  );
};

export default Companies;
