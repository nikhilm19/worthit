export async function fetchGoogleData(title: string) {
  const response = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: {
      'X-API-KEY': process.env.SERPER_API_KEY!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: `${title} movie reviews rotten tomatoes audience score`,
    }),
  });

  const data = await response.json();
  
  const snippets = data.organic?.slice(0, 3).map((res: any) => res.snippet).join(' ');
  const rating = data.organic?.[0]?.rating || "3.5";

  return { rating, snippets };
}
