import {useEffect,useState} from 'react';

const useCurrencyInfo = (currencyfrom , currencyto)=>{
    const [data,setdata] = useState({});
    if (currencyfrom == '' || currencyto=='') return data;
    let  currDate = new Date();
    currDate = currDate.toISOString().split('T')[0];
    const url = `https://${currDate}.currency-api.pages.dev/v1/currencies/${currencyfrom}.json`;
    
     useEffect(()=>{
        fetch(url).then((res)=>{
            return res.json();
        }).then((jsonres)=>{
            console.log("currency from is ",currencyfrom,'and currency to is ',currencyto);
            console.log("data is ",jsonres[currencyfrom][currencyto]);
            setdata(jsonres[currencyfrom][currencyto]);
        }).catch((error)=>{
            console.log(error);
        })

    },[currencyfrom,currencyto])
    return data;
}


export default useCurrencyInfo;