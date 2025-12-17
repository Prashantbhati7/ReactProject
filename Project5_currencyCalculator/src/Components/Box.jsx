import {useId} from 'react';
const Box = ({labelamt,type='usd',typeupdater,amt,updateamt,currencies=[]})=>{
    const changetype = (e)=>{
        console.log(e.target.value);
        typeupdater(e.target.value);
    }
    const handleamtchange = (e)=>{
        updateamt((prev)=>{
            return  Number(e.target.value);
        })
    }
    const amountInputId = useId();
    return (
        <>
        <div className= "border-2 bg-sky-950 border-b-white rounded-xl m-1 w-[40vw] h-[15vh] justify-evenly gap-10 flex">
            <div className="left flex flex-col justify-center gap-3">
            <label htmlFor={amountInputId}>{labelamt}</label>
            <input type="text" value={amt} onChange={handleamtchange} id={amountInputId} />
            </div>
            <div className="right  flex flex-col justify-center gap-3">
            <label htmlFor="currency">Currency Type</label>
            <select value={type} id="currency" onChange={changetype} name="currency">
            
            {currencies.map((currency,idx)=>{
                return <option value={currency} key={idx}>{currency.toUpperCase()}</option>
            })}
            </select>
            </div>
        </div>
        </>
    )
}

export default Box;