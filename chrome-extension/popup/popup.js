const API_BASE = 'http://comforting-blancmange-f522b1.netlify.app/'; // Change to your production URL

const views = {
  landing: document.getElementById('landing-view'),
  loading: document.getElementById('loading-view'),
  verdict: document.getElementById('verdict-view'),
  error: document.getElementById('error-view')
};

const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const streamingText = document.getElementById('streaming-text');
const verdictContainer = document.getElementById('verdict-container');
const resetButton = document.getElementById('reset-button');
const errorBtnSmall = document.querySelector('.reset-btn-small');
const errorMessage = document.getElementById('error-message');

// Switch between views
function showView(viewName) {
  Object.values(views).forEach(v => v.classList.remove('active'));
  views[viewName].classList.add('active');
}

async function handleSearch() {
  const title = searchInput.value.trim();
  if (!title) return;

  showView('loading');
  streamingText.textContent = "Establishing secure connection to Reddit nodes...";
  
  try {
    const response = await fetch(`${API_BASE}/api/verdict?title=${encodeURIComponent(title)}`);
    
    if (!response.ok) throw new Error("Fetch failed");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let accumulated = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      accumulated += chunk;
      streamingText.textContent = accumulated.slice(-50); // Show last 50 chars for "scrolling" effect
    }

    try {
      const cleaned = accumulated.replace(/```json\n?|\n?```/g, "").trim();
      const data = JSON.parse(cleaned);
      
      if (data.status === 'too_early') {
        errorMessage.textContent = "The Reddit hivemind is silent on this one. We need more metadata before the Lens can provide a high-confidence synthesis.";
        showView('error');
      } else {
        renderVerdict(data, title);
        showView('verdict');
      }
    } catch (e) {
      console.error("Failed to parse verdict JSON", accumulated);
      errorMessage.textContent = "Failed to parse the verdict. Try again later.";
      showView('error');
    }
    
  } catch (error) {
    console.error('Search failed', error);
    errorMessage.textContent = "Could not reach Worth It?. Ensure the backend is running.";
    showView('error');
  }
}

function renderVerdict(data, title) {
  const isWatch = data.verdict === 'WATCH';
  
  verdictContainer.innerHTML = `
    <div class="verdict-hero">
      <div class="verdict-label">Decision Engine Analysis</div>
      <h1 class="verdict-title ${data.verdict}">${data.verdict}</h1>
      <h2 class="movie-title">${title}</h2>
      <p class="vibe-check">${data.vibe_check}</p>
    </div>

    <div class="bento-grid">
      <div class="bento-card">
        <div class="card-label">Community Pulse</div>
        <div class="card-value">#${data.vibe_tag}</div>
      </div>
      <div class="bento-card">
        <div class="card-label">Engine Confidence</div>
        <div class="card-value large">${data.score}%</div>
      </div>
      <div class="dealbreaker-card">
        <div class="card-label">The Dealbreaker</div>
        <div class="dealbreaker-text">${data.dealbreaker}</div>
      </div>
    </div>
  `;
}

// Event Listeners
searchButton.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleSearch();
});

resetButton.addEventListener('click', () => {
  searchInput.value = "";
  showView('landing');
});

errorBtnSmall.addEventListener('click', () => {
  showView('landing');
});
