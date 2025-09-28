import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const APP_URL = "https://yourappdomain.com"; // Replace with your deployed app URL

const JokeMemeApp = () => {
  const [joke, setJoke] = useState(null);
  const [meme, setMeme] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [jokeCategory, setJokeCategory] = useState("Any");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(savedFavs);
    const savedTheme = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedTheme);
  }, []);

  const saveFavorites = (item) => {
    const updated = [...favorites, item];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const removeFavorite = (item) => {
    const updated = favorites.filter((f) => f !== item);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const getJoke = async () => {
    const res = await fetch(`https://v2.jokeapi.dev/joke/${jokeCategory}`);
    const data = await res.json();
    if (data.type === "single") {
      setJoke(data.joke);
    } else {
      setJoke(`${data.setup} ... ${data.delivery}`);
    }
    setMeme(null);
  };

  const getMeme = async () => {
    const res = await fetch("https://meme-api.com/gimme");
    const data = await res.json();
    setMeme(data);
    setJoke(null);
  };

  const filteredFavs = favorites.filter((fav) =>
    fav.type === "joke"
      ? fav.content.toLowerCase().includes(searchTerm.toLowerCase())
      : true
  );

  // Facebook share function
  const facebookShare = (text, imageUrl = null) => {
    let shareUrl = APP_URL;
    if (imageUrl) {
      // Append image URL as query param to your hosted page
      shareUrl += `?image=${encodeURIComponent(imageUrl)}`;
    }
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      shareUrl
    )}&quote=${encodeURIComponent(text)}`;
    window.open(fbUrl, "_blank");
  };

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-wide">
          😂 Random Joke & Meme App 🤣
        </h1>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          <button
            onClick={getJoke}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg transition"
          >
            Tell me a Joke
          </button>
          <button
            onClick={getMeme}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-2xl shadow-lg transition"
          >
            Show me a Meme
          </button>
          <button
            onClick={() => {
              setDarkMode(!darkMode);
              localStorage.setItem("darkMode", !darkMode);
            }}
            className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-2xl shadow-lg transition"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Joke Category */}
        <div className="mb-6">
          <label className="mr-2 font-semibold">Joke Category:</label>
          <select
            value={jokeCategory}
            onChange={(e) => setJokeCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Any">Any</option>
            <option value="Programming">Programming</option>
            <option value="Misc">Misc</option>
            <option value="Pun">Pun</option>
            <option value="Spooky">Spooky</option>
            <option value="Christmas">Christmas</option>
          </select>
        </div>

        {/* Joke / Meme Display */}
        <AnimatePresence>
          {joke && (
            <motion.div
              key="joke"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="bg-white text-black dark:bg-gray-800 dark:text-white p-6 rounded-2xl shadow-xl max-w-lg mb-6"
            >
              <p className="text-lg mb-4">{joke}</p>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => saveFavorites({ type: "joke", content: joke })}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow"
                >
                  ⭐ Save
                </button>
                <button
                  onClick={() => copyToClipboard(joke)}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg shadow"
                >
                  📋 Copy
                </button>
                <button
                  onClick={() => facebookShare(joke)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow"
                >
                  👍 Share
                </button>
              </div>
            </motion.div>
          )}

          {meme && (
            <motion.div
              key="meme"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-white text-black dark:bg-gray-800 dark:text-white p-6 rounded-2xl shadow-xl max-w-lg mb-6"
            >
              <h2 className="font-semibold mb-3">{meme.title}</h2>
              <img
                src={meme.url}
                alt={meme.title}
                className="rounded-lg mb-4 max-h-96 object-contain mx-auto"
              />
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() =>
                    saveFavorites({ type: "meme", content: meme.url })
                  }
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow"
                >
                  ⭐ Save
                </button>
                <button
                  onClick={() => copyToClipboard(meme.url)}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg shadow"
                >
                  📋 Copy
                </button>
                <button
                  onClick={() => facebookShare("Check this meme!", meme.url)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow"
                >
                  👍 Share
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search & Favorites */}
        {favorites.length > 0 && (
          <div className="mt-10 w-full max-w-2xl">
            <h2 className="text-2xl font-bold mb-4">⭐ Favorites</h2>
            <input
              type="text"
              placeholder="Search jokes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mb-4 px-3 py-2 w-full rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredFavs.map((fav, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-3 bg-gray-200 dark:bg-gray-700 rounded-lg shadow break-words flex flex-col"
                >
                  {fav.type === "joke" ? (
                    <p className="mb-2">{fav.content}</p>
                  ) : (
                    <img
                      src={fav.content}
                      alt="Favorite Meme"
                      className="rounded-lg mb-2"
                    />
                  )}

                  <div className="flex gap-2 mt-auto">
                    <button
                      onClick={() => removeFavorite(fav)}
                      className="px-3 py-1 bg-red-500 text-white rounded-lg shadow"
                    >
                      ❌ Remove
                    </button>
                    <button
                      onClick={() => copyToClipboard(fav.content)}
                      className="px-3 py-1 bg-indigo-500 text-white rounded-lg shadow"
                    >
                      📋 Copy
                    </button>
                    <button
                      onClick={() =>
                        facebookShare(
                          fav.type === "joke" ? fav.content : "Check this meme!",
                          fav.type === "meme" ? fav.content : null
                        )
                      }
                      className="px-3 py-1 bg-blue-600 text-white rounded-lg shadow"
                    >
                      👍 Share
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JokeMemeApp;
