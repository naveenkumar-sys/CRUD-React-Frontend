import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './pages/Home';
import Create from './pages/Create';
import PageNotFound from './pages/PageNotFound';
import Edit from './pages/Edit';

const App = () => {
  const[id,setId]=useState(0);
  return (
    <div className="min-h-screen flex flex-col">
    <BrowserRouter >
    <div>
      <Navbar/>
    </div>
    <main className='flex justify-center items-center grow'>
       <Routes>
      <Route path='/'element={<Home setId={setId}/>}/>
      <Route path='/createUser' element={<Create/>}/>
      <Route path='/edit/:id' element={<Edit id={id}/>}/>
      <Route path='*' element={<PageNotFound/>}/>
    </Routes>

    </main>
   

    <div>
      <Footer/>
    </div>
    </BrowserRouter>

      
    </div>
  );
};

export default App;