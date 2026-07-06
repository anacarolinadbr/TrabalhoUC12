import { useState } from 'react'
import Header from "./components/Header";
import Hero from "./components/Hero";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Catalogo from "./components/Catalogo";
import SessaoEscuta from "./components/SessaoEscuta";
import Footer from "./components/Footer";
import heroImg from './assets/hero.png'
import Sobre from "./components/Sobre";
import './App.css'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Sobre />
       <Catalogo />
      <SessaoEscuta />
      <Footer />

    </>
  );
}


export default App;