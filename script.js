// Select elements from the DOM
const form = document.getElementById('searchForm');
const input = document.getElementById('wordInput');
const result = document.getElementById('result');

// Event listener for form submission

form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const word = input.value.trim().toLowerCase();

    // The UI Fallback: empty input

    if (word === '') {
        result.innerHTML = '<p>Please enter a word.</p>';
        return;
    }

    result.innerHTML = '<p>Loading...</p>';

    try {

    // Fetch data from API
    const data = await fetchWord(word);

    // Display data on the page
    displayData(data);

    } catch (error) {
        result.innerHTML = `<p>${error.message}</p>`;
    }
});

// Function to fetch data from API

async function fetchWord(word) {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

    // Handle API error

    if (!response.ok) {
        throw new Error("Word not found. Please try another word");
    }

    // Convert response to JSON
    const data = await response.json();

    return data;

}

// Function to display data on the page

function displayData(data) {
    result.innerHTML = "";

    const wordData = data[0];

    const word = wordData.word;
    const phonetic = wordData.phonetic || "N/A";

    let html = `<div class="card">
                    <h2>${word}</h2>
                    <p><strong>Pronunciation:</strong> ${phonetic}</p>`;

// Handle audio (If UI fallback is missing audio, display "No audio available")

const audio = wordData.phonetics?.find(p => p.audio);

if (audio?.audio) {
    html += `<audio controls src="${audio.audio}"></audio>`;
} else {
    html += `<p>No audio available</p>`;
}

// Loop through meanings

wordData.meanings.forEach(meaning => {
    html += `<p><strong>${meaning.partOfSpeech}</strong></p>`;

    meaning.definitions.forEach(def => {
        html += `<p>- ${def.definition}</p>`;
    });

// Handle synonyms (If UI fallback is missing synonyms)

    if (meaning.synonyms?.length > 0) {
        html += `<p><strong>Synonyms:</strong> ${meaning.synonyms.join(', ')}</p>`;
    }
});

html += '</div>';

// Update DOM
result.innerHTML = html;

}

