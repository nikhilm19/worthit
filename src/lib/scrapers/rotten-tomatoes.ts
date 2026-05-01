export async function fetchRTData(title: string) {
  const response = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: {
      'X-API-KEY': process.env.SERPER_API_KEY!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: `site:rottentomatoes.com ${title}`,
    }),
  });

  const data = await response.json();
  const firstResult = data.organic?.[0]?.snippet || "";

  const scores = firstResult.match(/\d+%/g) || ["60%", "60%"];
  
  return {
    criticScore: parseInt(scores[0]),
    audienceScore: parseInt(scores[1] || scores[0]),
  };
}
