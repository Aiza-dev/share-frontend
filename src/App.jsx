import React from 'react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ShareZone from './components/ShareZone';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col justify-between">
        <Toaster position="top-right" />
        <div>
          <Navbar />
          <ShareZone />
          <About />
          <Contact />
        </div>
        <Footer />
      </div>
    </ThemeProvider>
  );
}