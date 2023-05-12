import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useState, createContext, useContext, useEffect} from 'react';
import stringJSON from '../json/string.json';

export const AppContext = createContext();

const AppContextProvider = ({children}) => {
  const [barcodeDetails, setBarcodeDetails] = useState(false);
  const [selectedImagesArray, setSelectedImagesArray] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('nl');
  const [string, setString] = useState(stringJSON[selectedLanguage]);

  const getAndSetLanguage = async () => {
    const language = await AsyncStorage.getItem('language');
    if (language) {
      setSelectedLanguage(language);
    }
  };

  useEffect(() => {
    getAndSetLanguage();
  }, []);

  useEffect(() => {
    setString(stringJSON[selectedLanguage]);
  }, [selectedLanguage]);

  const values = {
    barcodeDetails,
    setBarcodeDetails,
  };

  return (
    <AppContext.Provider
      value={{
        barcodeDetails,
        setBarcodeDetails,
        selectedImagesArray,
        setSelectedImagesArray,
        selectedLanguage,
        setSelectedLanguage,
        string,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
