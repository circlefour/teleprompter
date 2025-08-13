const scrollDiv = document.querySelector('.scroll');

// Create inner container for jitter + flicker effects
const effectsDiv = document.createElement('div');
effectsDiv.classList.add('effects');

//fetch('script.txt')
fetch('perf_scrpt.txt')
  .then(response => {
    if (!response.ok) throw new Error('Failed to load script.txt');
    return response.text();
  })
  .then(text => {
    const cleanText = text.replace(/\n/g, ' ').trim();
    effectsDiv.innerHTML = `<p>${cleanText}</p>`;
    scrollDiv.innerHTML = '';          // Clear scroll container
    scrollDiv.appendChild(effectsDiv); // Put effects container inside scroll

    const wordCount = cleanText.split(/\s+/).length;
    const baseDuration = 20; // seconds for ~50 words
    const duration = Math.max(baseDuration, (wordCount / 50) * baseDuration);

    scrollDiv.style.animation = `crawl ${duration}s linear forwards`;
  })
  .catch(err => {
    scrollDiv.innerHTML = `<p style="color:red;">Error loading script.txt</p>`;
    console.error(err);
  });

