/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */
import { useEffect, useState } from 'react';
import { getFullPokedexNumber } from '../utils';
import { getPokemonItem, setPokemonItem } from '../utils/pokemonStorage';
import { Modal } from './Modal';
import { TypeCard } from './TypeCard';

export function PokeCard({ selectedPokemon }) {
  const [loading, setLoading] = useState(false);
  const [loadingSkill, setLoadingSkill] = useState(false);
  const [data, setData] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(false);

  const { stats, types, moves, sprites } = data || {};

  const imageList = Object.keys(sprites || {}).filter(list => {
    if (!sprites[list]) {
      return false;
    }
    if (['versions', 'other'].includes(list)) {
      return false;
    }
    return true;
  });

  const handleCloseModal = () => {
    setSelectedSkill(null);
  };

  const fetchPokemonMove = async ({ name, url }) => {
    // If loading is true return to prevent to much API calls to the server
    if (loadingSkill || !url) return;

    // If stored in localStorage, get value from storage
    const cachedValue = getPokemonItem('pokemon-move');
    if (cachedValue && name in cachedValue) {
      return setSelectedSkill(cachedValue[name]);
    }

    // If failed to catch value then fetch it
    try {
      setLoadingSkill(true);
      const req = new Request(url, {
        method: 'GET',
        mode: 'cors',
        cache: 'force-cache'
      });
      const fetchedData = await fetch(req);
      if (!fetchedData.ok) {
        throw new Error('fetch failed');
      }

      const fetchedMove = await fetchedData.json();
      const description = fetchedMove?.flavor_text_entries.find(val => {
        return val.version_group.name === 'firered-leafgreen';
      })?.flavor_text;

      const skillData = {
        name,
        description
      };
      setSelectedSkill(skillData);
      const pokemonMove = { ...cachedValue, [name]: skillData };
      setPokemonItem('pokemon-move', pokemonMove);
    } catch (err) {
      console.log(err.message);
    } finally {
      setLoadingSkill(false);
    }
  };

  useEffect(() => {
    // If loading is true return to prevent too much API calls
    if (loading) return;

    // If info is available in the localStorage use it
    const cachedValue = getPokemonItem('pokemon');
    if (cachedValue && selectedPokemon.name in cachedValue) {
      return setData(cachedValue[selectedPokemon.name]);
    }

    // It's time to fetch data since we don't have anything to cache
    const fetchPokemonData = async () => {
      setLoading(true);
      try {
        const endpoint = `https://pokeapi.co/api/v2/pokemon/${selectedPokemon.name}`;
        const req = new Request(endpoint, {
          method: 'GET',
          cache: 'force-cache',
          mode: 'cors'
        });
        const fetchedData = await fetch(req);
        if (!fetchedData.ok) {
          throw new Error('failed to get data from the server');
        }
        const fetchedPokemon = await fetchedData.json();
        setData(fetchedPokemon);
        const pokemonData = {
          ...cachedValue,
          [selectedPokemon.name]: fetchedPokemon
        };
        setPokemonItem('pokemon', pokemonData);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonData();
  }, [selectedPokemon]);

  if (loading || !data) {
    return (
      <div>
        <h4>Please wait...</h4>
      </div>
    );
  }

  return (
    <div className='poke-card'>
      {selectedSkill && (
        <Modal
          handleCloseModal={handleCloseModal}
          selectedSkill={selectedSkill}>
          <div>
            <h6>Name</h6>
            <h2 style={{ textTransform: 'capitalize' }}>
              {selectedSkill.name.replaceAll('-', ' ')}
            </h2>
          </div>
          <div>
            <h6>Description</h6>
            <p>{selectedSkill.description}</p>
          </div>
        </Modal>
      )}
      <div>
        <h4>#{getFullPokedexNumber(selectedPokemon.index)}</h4>
        <h2>{selectedPokemon.name}</h2>
      </div>
      <div className='type-container'>
        {types.map(typeObj => {
          return <TypeCard key={typeObj.slot} typeObj={typeObj?.type?.name} />;
        })}
      </div>
      <img
        className='default-img'
        src={`/pokemon-pic/${getFullPokedexNumber(selectedPokemon.index)}.png`}
        alt={`${selectedPokemon.name}-large-image`}
      />
      <div className='img-container'>
        {imageList.map(spriteUrl => {
          const imgUrl = sprites[spriteUrl];
          return (
            <img
              key={spriteUrl}
              src={imgUrl}
              alt={`${selectedPokemon.name}-img-${spriteUrl}`}
            />
          );
        })}
      </div>
      <h3>Stats</h3>
      <div className='stats-card'>
        {stats.map(({ stat, base_stat }) => {
          return (
            <div key={stat.name} className='stat-item'>
              <p>{stat?.name.replaceAll('-', ' ')}:</p>
              <h4>{base_stat}</h4>
            </div>
          );
        })}
      </div>
      <h3>Moves</h3>
      <div className='button-card pokemon-move-grid'>
        {moves.map(({ move }) => {
          return (
            <button
              type='button'
              key={move.name}
              className='pokemon-move'
              onClick={() => {
                fetchPokemonMove(move);
              }}>
              <p>{move?.name.replaceAll('-', ' ')}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
