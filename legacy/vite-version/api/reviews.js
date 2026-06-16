export default async function handler(req, res) {
  try {
    const apiKey = process.env.PLACES_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'PLACES_API_KEY is not configured on the server.' });
    }

    const query = encodeURIComponent('Supplier Biji dan Produk Jadi Kopi Arabika Banjarnegara');
    const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&key=${apiKey}&language=id`;

    const searchRes = await fetch(searchUrl);
    const searchData = await searchRes.json();

    if (searchData.status !== 'OK' || !searchData.results || searchData.results.length === 0) {
      console.error('Google Places Search failed:', searchData);
      return res.status(404).json({ error: 'Place not found or search failed.', details: searchData });
    }

    const placeId = searchData.results[0].place_id;
    const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews&key=${apiKey}&language=id`;

    const detailsRes = await fetch(detailsUrl);
    const detailsData = await detailsRes.json();

    if (detailsData.status !== 'OK' || !detailsData.result || !detailsData.result.reviews) {
      console.error('Google Places Details failed:', detailsData);
      return res.status(404).json({ error: 'No reviews found or details failed.', details: detailsData });
    }

    // Return the reviews
    return res.status(200).json({ reviews: detailsData.result.reviews });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
}
