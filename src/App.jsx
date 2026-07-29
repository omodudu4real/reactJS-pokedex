import { useState } from 'react';
import { Header } from './components/Header';
import { PokeCard } from './components/PokeCard';
import { SideNav } from './components/SideNav';

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState({
    index: 0,
    id: crypto.randomUUID(),
    name: 'Bulbasaur'
  });
  const [showSideMenu, setShowSideMenu] = useState(true);

  const handleToggleMenu = () => {
    setShowSideMenu(!showSideMenu);
  };

  const handleCloseMenu = () => {
    setShowSideMenu(true);
  };

  return (
    <>
      <Header handleToggleMenu={handleToggleMenu} />
      <SideNav
        selectedPokemon={selectedPokemon}
        setSelectedPokemon={setSelectedPokemon}
        handleCloseMenu={handleCloseMenu}
        showSideMenu={showSideMenu}
      />
      <PokeCard selectedPokemon={selectedPokemon} />
    </>
  );
}

export default App;
