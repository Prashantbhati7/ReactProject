import { useState } from 'react'
import {Box} from './Components/index.js';
import useCurrencyInfo from './Hooks/useCurrencyInfo.js'
function App() {
  
  const [currencyfrom,setcurrencyfrom] = useState('usd');
  const [currencyto,setcurrencyto] = useState('inr');
  const [fromamount,setfromamount] = useState(0);
  const [toamount,settoamount] = useState(0);
 // useCurrencyInfo('usd','inr');

 const curData = useCurrencyInfo(currencyfrom,currencyto);
  const convercurrency = (e)=>{
      console.log("from amount is ",fromamount);
      console.log("currdata is ",curData);
      settoamount((prev)=> fromamount*curData);
  }
  const swapfunction = ()=>{
    settoamount(fromamount);
    setfromamount(toamount);
    setcurrencyfrom(currencyto);
    setcurrencyto(currencyfrom);
  }
  const domain = [
  "linch","aave","ada","aed","afn","agix","akt","algo","all","amd","amp","ang","aoa","ape","apt","ar",
  "arb","ars","atom","ats","aud","avax","awg","axs","azm","azn","bake","bam","bat","bbd","bch","bdt",
  "bef","bgn","bhd","bif","bmd","bnb","bnd","bob","brl","bsd","bsv","bsw","btc","btg","btn","btt",
  "busd","bwp","byn","byr","bzd","cad","cake","cdf","celo","cfx","chf","chz","clp","cnh","cny","comp",
  "cop","crc","cro","crv","cspr","cuc","cup","cve","cvx","cyp","czk","dai","dash","dcr","dem","dfi",
  "djf","dkk","doge","dop","dot","dydx","dzd","eek","egld","egp","enj","eos","ern","esp","etb","etc",
  "eth","eur","eurc","fei","fil","fim","fjd","fkp","flow","flr","frax","frf","ftt","gala","gbp","gel",
  "ggp","ghc","ghs","gip","gmd","gmx","gnf","gno","grd","grt","gt","gtq","gusd","gyd","hbar","hkd",
  "hnl","hnt","hot","hrk","ht","htg","huf","icp","idr","iep","ils","imp","imx","inj","inr","iqd",
  "irr","isk","itl","jep","jmd","jod","jpy","kas","kava","kcs","kda","kes","kgs","khr","klay","kmf",
  "knc","kpw","krw","ksm","kwd","kyd","kzt","lak","lbp","ldo","leo","link","lkr","lrc","lrd","lsl",
  "ltc","ltl","luf","luna","lunc","lvl","lyd","mad","mana","mbx","mdl","mga","mgf","mina","mkd","mkr",
  "mmk","mnt","mop","mro","mru","mtl","mur","mvr","mwk","mxn","mxv","myr","mzm","mzn","nad","near",
  "neo","nexo","nft","ngn","nio","nlg","nok","npr","nzd","okb","omr","one","op","ordi","pab","paxg",
  "pen","pepe","pgk","php","pkr","pln","pol","pte","pyg","qar","qnt","qtum","rol","ron","rpl","rsd",
  "rub","rune","rvn","rwf","sand","sar","sbd","scr","sdd","sdg","sek","sgd","shib","shp","sit","skk",
  "sle","sll","snx","sol","sos","spl","srd","srg","std","stn","stx","sui","svc","syp","szl","thb",
  "theta","tjs","tmm","tmt","tnd","ton","top","trl","trx","try","ttd","tusd","tvd","twd","twt","tzs",
  "uah","ugx","uni","usd","usdc","usdd","usdp","usdt","uyu","uzs","val","veb","ved","vef","ves","vet",
  "vnd","vuv","waves","wemix","woo","wst","xaf","xag","xau","xaut","xbt","xcd","xcg","xch","xdc",
  "xdr","xec","xem","xlm","xmr","xof","xpd","xpf","xpt","xrp","xtz","yer","zar","zec","zil","zmk",
  "zmw","zwd","zwg","zwl"
];
  return (
    <>
     <h1 className='text-center text-5xl'>Currency Convertor</h1>
     <div className="container flex flex-col gap-5 justify-center items-center  fixed ml-20 mt-50">
      
      <Box labelamt={'From'} type={currencyfrom} typeupdater ={setcurrencyfrom} amt = {fromamount} updateamt ={setfromamount} currencies={domain}></Box>
      <Box labelamt={'To'} type={currencyto} typeupdater={setcurrencyto} amt={toamount} updateamt={settoamount} currencies={domain}  ></Box>
      <button className='fixed bg-pink-500 transition delay-100 duration-200 ease-in-out shadow-lg hover:shadow-pink-500/80  py-4 border-2 rounded-xl px-7 -translate-y-5  border-amber-100 ' onClick={swapfunction}>Swap</button>
      <button className='bg-blue-700 border-2 rounded-xl px-5 transition delay-100 duration-250 ease-in-out active:scale-50 active:transform-3d shadow-lg hover:shadow-blue-500/80' onClick={convercurrency}>Convert</button>
     </div>
    </> 
  )
}

export default App
