# Pokédex

A modern, responsive Pokédex built with **React** that lets users browse the original **151 Pokémon**, search by name or Pokédex number, and explore detailed information about each Pokémon. The application uses the PokéAPI and local caching to provide a fast and smooth user experience.

## ✨ Features

* Browse the original 151 Pokémon.
* Search Pokémon by:

  * Name (supports partial matches)
  * Pokédex number
* View detailed Pokémon information, including:

  * Official artwork
  * Types
  * Base stats
  * Height and weight
  * Abilities
  * Moves
* Click any move to view its in-game description.
* Loading states for asynchronous requests.
* Keyboard accessible modal that supports closing with the **Escape** key.
* Local storage caching to reduce unnecessary API requests.
* Responsive layout for desktop and mobile devices.

## 🚀 Technologies Used

* React
* JavaScript (ES6+)
* CSS3
* PokéAPI
* Local Storage API

## 📦 Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

## 🧠 How It Works

The application loads information for the original 151 Pokémon and provides an interactive interface for exploring them.

When a Pokémon is selected:

1. The application checks whether the requested data already exists in local storage.
2. If cached, the stored data is displayed immediately.
3. Otherwise, the application fetches the data from the PokéAPI.
4. The fetched data is cached for future use, reducing network requests and improving performance.

The same caching strategy is also used for move descriptions, allowing previously viewed moves to load instantly.

## 🔍 Search

The search bar supports:

* Partial Pokémon names
* Pokédex numbers
* Real-time filtering as the user types

Examples:

* `pik`
* `char`
* `25`
* `001`

## ♿ Accessibility

The project includes several accessibility improvements:

* Keyboard-accessible modal
* Focus management when the modal opens
* Escape key support for closing the modal
* Semantic HTML elements
* Proper button usage

## 📁 Project Structure

```
src/
├── components/
├── hooks/
├── utils/
├── assets/
└── App.jsx
```

> Folder names may differ depending on your project structure.

## 🎯 Future Improvements

* Pokémon evolution chain
* Favorite Pokémon
* Dark mode
* Filter by Pokémon type
* Sorting options
* Pagination or infinite scrolling
* Additional Pokémon generations

## 📸 Preview

*Add screenshots or a GIF here.*

## 🌐 API

This project uses the **PokéAPI** to retrieve Pokémon information.

https://pokeapi.co/

## 📄 License

This project is open source and available under the MIT License.
