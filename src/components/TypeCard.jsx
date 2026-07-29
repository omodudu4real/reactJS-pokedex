import { pokemonTypeColors } from '../utils';

export function TypeCard({ typeObj }) {
  return (
    <div
      className='type-tile'
      style={{
        color: pokemonTypeColors?.[typeObj]?.color,
        background: pokemonTypeColors?.[typeObj]?.background
      }}>
      <p>{typeObj}</p>
    </div>
  );
}
