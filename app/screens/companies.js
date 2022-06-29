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

  const {data, setData} = props;

  const setCompaniesList = async newData => {
    try {
      // const encodedCompanyList = base64.encode(JSON.stringify(newData));
      await AsyncStorage.setItem('companyList', JSON.stringify(newData));
    } catch (error) {
      console.log(error);
    }
  };

  const renderItem = ({item, drag, isActive, index}) => {
    console.log(index);
    return (
      <ScaleDecorator>
        <TouchableOpacity
          onLongPress={drag}
          disabled={isActive}
          style={[
            styles.companyContainer,
            data?.length - 1 === index && styles.companyLastContainer,
          ]}>
          <Text style={styles.companyNameText}>{item.companyName}</Text>
          <View style={styles.arrowIconsContainer}>
            <Image
              source={require('../assets/images/up_arrow.png')}
              style={styles.arrowIcons}
            />
            <Image
              source={require('../assets/images/down_arrow.png')}
              style={styles.arrowIcons}
            />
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
          disabled={data?.length >= 10 ? true : false}
          onPress={() => navigate('QRScanner')}>
          <Text style={styles.openText}>ADD COMPANY</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const keyExtractor = item => item.suffix;
  return (
    <View style={styles.companiesListContainer}>
      <Text style={styles.title}>Companies</Text>
      <Text style={styles.description}>
        You can drag and drop companies to change sequence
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

const AddCompanies = () => {
  return (
    <View style={styles.addCompaniesContainer}>
      <View>
        <Text style={styles.scanQRText}>Scan QR code to add a company</Text>
        <Pressable onPress={() => navigate('QRScanner')}>
          <Image
            source={require('../assets/images/red_scan_button.png')}
            style={styles.scanQRButton}
          />
        </Pressable>
      </View>
    </View>
  );
};

const Companies = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getCompanyList = async () => {
    try {
      const companyList = await AsyncStorage.getItem('companyList');
      console.log(companyList);
      if (companyList) {
        // const decodedCompanyList = base64.decode(companyList);

        const companyListArray = JSON.parse(companyList);
        setData(companyListArray);
      } else {
        const companyListArray = [];
        setData(companyListArray);
      }
      setIsLoading(false);
    } catch (e) {
      console.log(e);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      setIsLoading(true);
      getCompanyList();
    }, []),
  );

  return (
    <Screen isLoading={isLoading}>
      {data.length > 0 ? (
        <CompaniesList data={data} setData={setData} />
      ) : (
        <AddCompanies />
      )}
    </Screen>
  );
};

export default Companies;
