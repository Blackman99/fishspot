<script lang="ts">
  import { gear } from '$lib/data/gear';

  let selectedCategory = $state('全部');
  const categories = ['全部', '鱼竿', '鱼线', '鱼饵', '配件'];

  const filteredGear = $derived(
    selectedCategory === '全部' ? gear : gear.filter(g => g.category === selectedCategory)
  );

  function renderStars(rating: number): string {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(5 - full - half);
  }
</script>

<svelte:head>
  <title>装备交流 - 钓友圈 FishSpot</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">🎣 装备交流</h1>
    <p class="text-gray-500">精选钓鱼装备评测，帮你挑选最合适的装备</p>
  </div>

  <!-- Categories -->
  <div class="flex flex-wrap gap-2 mb-8">
    {#each categories as cat}
      <button
        onclick={() => (selectedCategory = cat)}
        class="px-5 py-2.5 rounded-lg text-sm font-medium transition-colors {selectedCategory === cat
          ? 'bg-primary-600 text-white shadow-md'
          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}"
      >
        {cat}
      </button>
    {/each}
  </div>

  <!-- Gear Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each filteredGear as item}
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all hover:-translate-y-0.5">
        <div class="flex items-start justify-between mb-4">
          <div class="text-4xl">{item.emoji}</div>
          <span class="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">{item.category}</span>
        </div>
        <h3 class="text-lg font-bold text-gray-800 mb-1">{item.name}</h3>
        <p class="text-sm text-gray-500 mb-3">{item.brand}</p>

        <div class="flex items-center gap-2 mb-3">
          <span class="text-amber-400 text-sm tracking-wide">{renderStars(item.rating)}</span>
          <span class="text-sm text-gray-600 font-medium">{item.rating}</span>
        </div>

        <div class="text-lg font-bold text-primary-600 mb-3">{item.priceRange}</div>

        <p class="text-sm text-gray-600 leading-relaxed">{item.reviewExcerpt}</p>
      </div>
    {/each}
  </div>
</div>
