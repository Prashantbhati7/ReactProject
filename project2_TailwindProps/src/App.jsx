import { useState } from 'react'
import Card from './Card'

function App() {
  let cardsdetails = [{title:'prashant bhati',rank:1,time:'10min',img:'https://images.unsplash.com/photo-1670509162391-1c16e6d0bb83?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    {title:'player 2 ',time:'20min',img:'https://images.unsplash.com/photo-1700776708892-42fd7aaff85d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    {title:'player 3',rank:3,img:'https://images.unsplash.com/photo-1650501889694-a9a8bbf1c0fb?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3DD'}]
  return (
    <>
       <div className='h1 text-shadow-emerald-700 bg-[#212121]'>To link Tailwind CSS with React </div>
       <div  className='flex  gap-10'>
        

       {/* <Card title={'prashant bhati'} rank={1} time={'10min'} img='https://images.unsplash.com/photo-1670509162391-1c16e6d0bb83?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'></Card>
       <Card title={'playerUnknown'} rank={2} time={'20min'} img={'https://images.unsplash.com/photo-1700776708892-42fd7aaff85d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}></Card>
       <Card title={'player3'} rank={3} time={'25min'} img={'https://images.unsplash.com/photo-1650501889694-a9a8bbf1c0fb?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3DD'}></Card> */}
      
      {cardsdetails.map((detail,idx) =>{
          return <Card title={detail.title} rank={detail.rank} time={detail.time} img={detail.img} key={idx} ></Card>
      })}
      
       </div>
    </>
  )
}

export default App
