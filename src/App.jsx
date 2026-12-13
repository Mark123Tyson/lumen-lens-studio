import React from 'react';
import OnAirBar from './components/OnAirBar';
import Header from './components/Header';
import Hero from './components/Hero';
import RoomPhoto from './components/RoomPhoto';
import RoomDesign from './components/RoomDesign';
import RoomRadio from './components/RoomRadio';
import RoomClasses from './components/RoomClasses';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles.css';

export default function App() {
  return (
    <>
      <OnAirBar />
      <Header />
      <main>
        <Hero />
        <RoomPhoto />
        <RoomDesign />
        <RoomRadio />
        <RoomClasses />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
