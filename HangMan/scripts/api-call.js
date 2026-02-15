const tags = ['city', 'thing', 'name', 'place', 'animal', 'object', 'person', 'food', 'color', 'emotion', 'sport', 'vehicle', 'country', 'music', 'movie', 'book', 'technology', 'nature', 'art', 'history'];

async function fetchAndStore() {
  try {
    const randomTag = tags[Math.floor(Math.random() * tags.length)];
    const randomNum = Math.floor(Math.random() * 100);
    const wordRes = await fetch(`https://api.datamuse.com/words?ml=${randomTag}`);
    const wordData = await wordRes.json();
    const word = wordData[randomNum].word;

    const dictRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const data = await dictRes.json();

    const firstDefinition = data[0].meanings[0].definitions[0].definition;
    return [{ word, definition: firstDefinition }];
  } catch (err) {
    console.error("Error:", err);
  }
}
