export async function fetchRedditData(title: string) {
  try {
    const searchRes = await fetch(
      `https://www.reddit.com/r/movies+television/search.json?q=${encodeURIComponent(title)}&sort=relevance&t=all`,
      { headers: { 'User-Agent': 'WorthWatcher/1.0' } }
    );
    console.log("Reddit Search Status:", searchRes.status);
    const searchData = await searchRes.json();
    
    interface RedditPost {
        data: {
            permalink: string;
        };
    }

    const topPost = searchData.data?.children?.[0] as RedditPost | undefined;
    console.log("Top Post found:", !!topPost);

    if (!topPost) return { topComments: [] };

    const commentRes = await fetch(
      `https://www.reddit.com${topPost.data.permalink}.json?limit=100&sort=top`,
      { headers: { 'User-Agent': 'WorthWatcher/1.0' } }
    );
    console.log("Reddit Comment Status:", commentRes.status);
    const commentData = await commentRes.json();
    
    interface RedditComment {
        data: {
            body: string;
        };
    }

    const comments = (commentData[1].data.children as RedditComment[])
      .map((c) => c.data.body)
      .filter((body: string) => body && body.length > 20)
      .slice(0, 8);

    return { topComments: comments };
  } catch (e) {
    console.error("Reddit Fetch Failed:", e);
    return { topComments: [] };
  }
}
