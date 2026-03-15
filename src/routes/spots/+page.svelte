<script lang="ts">
  import { spots } from '$lib/data/spots';

  let selectedType = $state('全部');
  const types = ['全部', '湖泊', '水库', '河流', '钓场'];

  const filteredSpots = $derived(
    selectedType === '全部' ? spots : spots.filter(s => s.type === selectedType)
  );
</script>

<svelte:head>
  <title>钓点地图 - 钓友圈 FishSpot</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <!-- Header -->
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">📍 钓点地图</h1>
    <p class="text-gray-500">发现全国各地的优质钓点，找到你的下一个目的地</p>
  </div>

  <!-- Filter -->
  <div class="flex flex-wrap gap-2 mb-8">
    {#each types as type}
      <button
        onclick={() => (selectedType = type)}
        class="px-4 py-2 rounded-lg text-sm font-medium transition-colors {selectedType === type
          ? 'bg-primary-600 text-white shadow-md'
          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}"
      >
        {type}
      </button>
    {/each}
  </div>

  <!-- Spots Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each filteredSpots as spot}
      <a href="/spots/{spot.id}" class="group block">
        <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden hover:-translate-y-1">
          <!-- Cover -->
          <div class="h-40 bg-gradient-to-br {spot.color} flex items-center justify-center text-5xl group-hover:scale-105 transition-transform">
            {spot.emoji}
          </div>
          <div class="p-5">
            <div class="flex items-start justify-between mb-2">
              <div>
                <h3 class="text-lg font-bold text-gray-800">{spot.name}</h3>
                <p class="text-sm text-gray-500">{spot.location}</p>
              </div>
              <span class="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">{spot.type}</span>
            </div>
            <div class="flex items-center gap-3 mb-3 text-sm">
              <span class="text-amber-500">⭐ {spot.rating}</span>
              <span class="text-gray-400">{spot.reviewCount} 评价</span>
              <span class="px-2 py-0.5 rounded-full text-xs {spot.difficulty === '简单'
                ? 'bg-green-50 text-green-700'
                : spot.difficulty === '中等'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-red-50 text-red-700'}">{spot.difficulty}</span>
            </div>
            <div class="flex flex-wrap gap-1.5 mb-3">
              {#each spot.fishSpecies.slice(0, 4) as fish}
                <span class="px-2 py-0.5 bg-water-50 text-water-700 rounded-full text-xs">{fish}</span>
              {/each}
              {#if spot.fishSpecies.length > 4}
                <span class="px-2 py-0.5 bg-gray-50 text-gray-500 rounded-full text-xs">+{spot.fishSpecies.length - 4}</span>
              {/if}
            </div>
            <div class="flex gap-1.5">
              {#each spot.bestSeasons as season}
                <span class="text-xs text-gray-400">🗓️ {season}</span>
              {/each}
            </div>
          </div>
        </div>
      </a>
    {/each}
  </div>
</div>
