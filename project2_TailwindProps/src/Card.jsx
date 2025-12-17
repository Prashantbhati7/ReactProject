/* eslint-disable @next/next/no-img-element */
export default function Card({title:name='to Be announced ',rank = 'evaluating.. ',time='calculating....',img}) {

  return (
    
    <div className="w-60 flex mt-10 flex-col rounded-xl bg-black min-h-[19rem]">
      <div>
        <img
          src={img}
          alt="test"
          className="object-cover object-center h-90% rounded-t-xl"
        />
      </div>
      <div className="flex flex-col py-3 px-3 pb-10">
        <div className="flex justify-between ">
          <h1 className="font-bold ">{name || "Anonymous "}</h1>
          <h1>Time</h1>
        </div>
        <div className="flex  justify-between">
          <p>#{rank }</p>
          <p>{time}</p>
        </div>
      </div>
    </div>
  )
}
