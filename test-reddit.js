const { fetchRedditData } = require('./src/lib/scrapers/reddit');

async function testReddit() {
  const title = "Inception";
  console.log(`Testing Reddit fetch for: ${title}`);
  try {
    const data = await fetchRedditData(title);
    console.log("Result:", JSON.stringify(data, null, 2));
  } catch (e) {
    console.error("Test failed:", e);
  }
}

testReddit();
