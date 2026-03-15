import { spots } from '$lib/data/spots';
import { catches } from '$lib/data/catches';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const spot = spots.find(s => s.id === params.id);
  if (!spot) throw error(404, '钓点不存在');

  const spotCatches = catches.filter(c => c.spotId === params.id).slice(0, 5);

  return { spot, spotCatches };
};
