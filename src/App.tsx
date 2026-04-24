import {  Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { SearchBar } from './components/SearchBar/SearchBar';
import { SearchResults } from './components/SearchResults/SearchResults';
import { SongDetail } from './components/SongDetail/SongDetail';
import Header from './components/Header';


function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
      <section>
        <Header appName = "Práctica 29"/> 
        <Routes>
          <Route path="/" element={
            <>
              <SearchBar onSearch={setSearchTerm} />
              <SearchResults artist={searchTerm} />
            </>
          } />
          <Route path="/song/:id" element={<SongDetail  />} />
        </Routes>
      </section>
  );
}

export default App;

