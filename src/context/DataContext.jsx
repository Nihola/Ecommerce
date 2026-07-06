import {createContext, useState} from "react";

export const DataContext = createContext(null);

export const DataProvider =  (children) => {
    // fetching all products from api
    const fetchAllProducts = async () => {
        try{
          const res = await get("https://fakestoreapi.com/products");
          setData(res);
          console.log(res);
        }catch(error){
          console.error("Error fetching products:", error);
        }
    }
  const [data, setData] = useState(null);
  return <DataContext.Provider value={{data, setData, fetchAllProducts}}>
    {children}
    </DataContext.Provider>               
}