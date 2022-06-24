import React, {useState, createContext, useContext} from 'react';

export const AppContext = createContext();

const AppContextProvider = ({children}) => {
  const [barcodeDetails, setBarcodeDetails] = useState(false);
  const [selectedImagesArray, setSelectedImagesArray] = useState([]);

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
      }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
