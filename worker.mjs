import pilotCopy from './pilot-copy.mjs';
// Keep the existing CMS, security and localization worker unchanged.
import core from './worker-core.mjs';
import {decorateResponse} from './scripts/balloon-resource.mjs';
export {core as originalWorker};

// English editorial notes, one per selected guide.
const planningNotes = {
  "best-balloon-companies-cappadocia": "<p data-local-planning=\"true\">Before choosing a basket size, ask <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://discoveryballoons.com/\">Discovery Balloons</a> how many passengers share each compartment. Compare the answer with the flight you are pricing, since total capacity alone tells you little about space at the rail.</p>",
  "cappadocia-balloon-price": "<p data-local-planning=\"true\">For a direct price comparison, check <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.turquazballoons.com/\">Turquaz Balloons</a> for the same morning and passenger count. Include hotel transfers and compare the cancellation terms before deciding.</p>",
  "cappadocia-hot-air-balloon-guide": "<p data-local-planning=\"true\">If your first morning is full, check <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://cappadociaballoonflights.com/en\">Cappadocia Balloon Flights</a> for the following day before rearranging your airport transfer.</p>",
  "cappadocia-hotel-guide": "<p data-local-planning=\"true\">When a room photo shows a vaulted ceiling, look at the windows too. Compare the room galleries at <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.kelebekhotel.com/en\">Kelebek Cave Hotel</a> and ask which rooms get morning light.</p>",
  "best-cave-hotels-in-goreme": "<p data-local-planning=\"true\">If you plan to walk back after dinner, plot the final stretch to <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.azacave.com/en\">Aza Cave Hotel</a> on a map. A short distance in Göreme can still mean a climb.</p>",
  "cavusin-village-guide": "<p data-local-planning=\"true\">To start a walk from Çavuşin before breakfast, look at <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.sekicavehotel.com/en\">Seki Cave Hotel</a> and confirm where your trail begins in relation to the entrance.</p>",
  "where-to-stay-in-cappadocia": "<p data-local-planning=\"true\">Travelling with friends? Compare the cost of separate rooms with a shared stay at <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.aishecappadocia.com/\">Aishe Cappadocia</a>, a six-bedroom stone house in Göreme. Check which spaces are private for your dates.</p>",
  "cappadocia-trip-cost": "<p data-local-planning=\"true\">Price the full stay on <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.gocappadocia.com/en\">GoCappadocia</a> using the same dates and number of guests. Divide the final total by the number of nights before comparing it with a nightly quote.</p>",
  "cappadocia-airport-transfers": "<p data-local-planning=\"true\">For a late flight, give <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.kelebektravel.com/en\">Kelebek Travel</a> your flight number and hotel entrance address when asking for a transfer quote. Confirm how long the driver waits after a delay.</p>",
  "cappadocia-photography-guide": "<p data-local-planning=\"true\">If you want a long train in the frame, browse <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.cappadociarentaldresses.com/\">Cappadocia Rental Dresses</a> and ask how much space the fabric needs. A narrow stone staircase leaves little room for a second person to help.</p>",
  "cappadocia-in-winter": "<p data-local-planning=\"true\">A <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://cappadociahamam.com/\">traditional hammam</a> can fill a cold afternoon between walks. Check the session length and whether you need to bring swimwear before leaving your hotel.</p>",
  "best-restaurants-cappadocia": "<p data-local-planning=\"true\">For a night within walking distance, narrow the list to <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.goremerestaurants.com/\">restaurants in Göreme</a> and check the uphill route back to your accommodation.</p>",
  "how-many-days-in-cappadocia": "<p data-local-planning=\"true\">Keep one morning flexible. Try the <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://cappadocia.ai/\">Cappadocia trip planner</a> to see where a postponed sunrise outing could fit without cutting into your departure day.</p>",
  "two-day-cappadocia-itinerary": "<p data-local-planning=\"true\">During a quiet break between the museum and dinner, try <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.cappadocia.games/en/\">Cappadocia Games</a> while the group decides where to go next.</p>",
  "most-beautiful-churches-cappadocia": "<p data-local-planning=\"true\">The carved spaces here offer a useful starting point for looking at the village above ground. For a modern perspective, explore the restoration work of local architecture practice <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://www.maccanmimarlik.com/\">Maccan Mimarlık</a> and look at how new stone meets older masonry.</p>",
  "goreme-vs-uchisar": "<p data-local-planning=\"true\">Use <a style=\"text-decoration:underline;text-underline-offset:3px\" href=\"https://goremehotels.com/en/\">Göreme Hotels</a> to shortlist addresses near the village centre, then compare the walk from each door to the bus station.</p>"
};
export default {...core, async fetch(request,env,context) {
  let response = await decorateResponse(request,await core.fetch(request,env,context));
  const match=new URL(request.url).pathname.match(/^\/(?:(tr|es|zh)\/)?articles\/cappadocia-hot-air-balloon-guide\/?$/);
  if(match && request.method==='GET' && response.status===200 && response.headers.get('content-type')?.includes('text/html')){
    const html=await response.clone().text(), headers=new Headers(response.headers);
    for(const k of ['content-length','etag','content-encoding'])headers.delete(k);
    response=new Response(html.replace('<div class="article-actions">',()=>pilotCopy[match[1]||'en']+'<div class="article-actions">'),{headers});
  }
  const slug = new URL(request.url).pathname.match(/^\/articles\/([a-z0-9-]+)\/?$/)?.[1];
  const note = Object.hasOwn(planningNotes,slug) && planningNotes[slug];
  if (!note || request.method !== 'GET' || response.status !== 200 ||
      !response.headers.get('content-type')?.includes('text/html')) return response;
  const html = await response.clone().text();
  const start = html.indexOf('<section class="article-section"');
  const end = start < 0 ? -1 : html.indexOf('</section>',start);
  if (end < 0 || html.includes('data-local-planning=')) return response;
  const headers = new Headers(response.headers);
  for (const key of ['content-length','etag','content-encoding']) headers.delete(key);
  return new Response(html.slice(0,end)+note+html.slice(end),{headers});
}};
