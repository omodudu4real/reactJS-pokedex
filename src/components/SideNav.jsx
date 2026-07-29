import { useState } from 'react';
import { first151Pokemon, getFullPokedexNumber } from '../utils/index';

export function SideNav({
  selectedPokemon,
  setSelectedPokemon,
  handleCloseMenu,
  showSideMenu
}) {
  const [searchValue, setSearchValue] = useState('');

  // Filtered Pokémon result list by typing their name or index number
  const filteredPokemonList = first151Pokemon.filter(({ name }, index) => {
    // If the searched Pokémon is in the list then return true
    const checkString = name.toLowerCase().includes(searchValue.toLowerCase());
    const checkNumber = String(getFullPokedexNumber(index)).includes(
      searchValue
    );
    if (checkString || checkNumber) {
      return true;
    }

    return false;
  });

  return (
    <nav className={` ${!showSideMenu && 'open'}`}>
      <div className={`${'header'} ${!showSideMenu && 'open'}`}>
        <button
          type='button'
          className='open-nav-button'
          onClick={handleCloseMenu}>
          <svg
            className='open-pokemon-list'
            xmlns='http://www.w3.org/2000/svg'
            viewBox='96 128 448 384'
            width='18px'
            height='18px'>
            <title>close pokémon list</title>
            <path
              fill='currentColor'
              d='M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z'
            />
          </svg>
        </button>
        <h1 className='text-gradient'>Pokédex</h1>
      </div>
      <input
        type='text'
        placeholder='E.g. 001 or Bulba...'
        value={searchValue}
        onChange={e => {
          const typedLetter = e.target.value;

          const guard = /[^a-z0-9]/i.test(typedLetter);
          if (guard) return;

          setSearchValue(typedLetter);
        }}
      />
      {filteredPokemonList.map((pokemon, pokemonIndex) => {
        const { name, id } = pokemon;
        const truePokedexIndex = first151Pokemon.indexOf(pokemon);
        return (
          <button
            key={id}
            className={`${'nav-card'} ${pokemonIndex === selectedPokemon.index && 'nav-card-selected'}`}
            type='button'
            onClick={() => {
              setSelectedPokemon({ ...pokemon, index: truePokedexIndex });
              handleCloseMenu();
            }}>
            <p>{getFullPokedexNumber(truePokedexIndex)}</p>
            <p>{name}</p>
          </button>
        );
      })}
    </nav>
  );
}
