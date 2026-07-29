// local storage
export const setPokemonItem = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.log(err.message);
    return;
  }
};

export const getPokemonItem = key => {
  try {
    const cachedData = window.localStorage.getItem(key);
    return cachedData ? JSON.parse(cachedData) : undefined;
  } catch (err) {
    console.log(err.message);
    return;
  }
};
