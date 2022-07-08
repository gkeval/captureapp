import React, {useState, createContext, useContext, useEffect} from 'react';
import stringJSON from '../json/string.json';

export const AppContext = createContext();

const AppContextProvider = ({children}) => {
  const [barcodeDetails, setBarcodeDetails] = useState(false);
  const [selectedImagesArray, setSelectedImagesArray] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [string, setString] = useState(stringJSON.en);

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
