<script lang="ts">
  let { data } = $props();
  const { spot, spotCatches } = data;
</script>

<svelte:head>
  <title>{spot.name} - 钓友圈 FishSpot</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <!-- Back -->
  <a href="/spots" class="inline-flex items-center text-sm text-gray-500 hover:text-primary-600 mb-6">
    ← 返回钓点列表
  </a>

  <!-- Hero -->
  <div class="bg-gradient-to-br {spot.color} rounded-2xl p-8 md:p-12 text-white mb-8">
    <div class="text-5xl mb-4">{spot.emoji}</div>
    <h1 class="text-3xl md:text-4xl font-bold mb-2">{spot.name}</h1>
    <p class="text-lg opacity-90 mb-4">{spot.location}</p>
    <div class="flex flex-wrap items-center gap-4 text-sm">
      <span class="flex items-center gap-1">⭐ {spot.rating} 分</span>
      <span>{spot.reviewCount} 条评价</span>
      <span class="px-3 py-1 bg-white/20 rounded-full">{spot.type}</span>
      <span class="px-3 py-1 bg-white/20 rounded-full">难度: {spot.difficulty}</span>
    </div>
  </div>

  <!-- Info Grid -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <!-- Description -->
    <div class="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 class="text-lg font-bold text-gray-800 mb-3">📝 钓点介绍</h2>
      <p class="text-gray-600 leading-relaxed">{spot.description}</p>
    </div>

    <!-- Sidebar -->
    <div class="space-y-6">
      <!-- Fish Species -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 class="text-lg font-bold text-gray-800 mb-3">🐟 鱼种</h3>
        <div class="flex flex-wrap gap-2">
          {#each spot.fishSpecies as fish}
            <span class="px-3 py-1 bg-water-50 text-water-700 rounded-full text-sm">{fish}</span>
          {/each}
        </div>
      </div>

      <!-- Best Seasons -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 class="text-lg font-bold text-gray-800 mb-3">🗓️ 最佳季节</h3>
        <div class="flex flex-wrap gap-2">
          {#each spot.bestSeasons as season}
            <span class="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm">{season}</span>
          {/each}
        </div>
      </div>
    </div>
  </div>

  <!-- Tips -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
    <h2 class="text-lg font-bold text-gray-800 mb-4">💡 钓鱼贴士</h2>
    <ul class="space-y-3">
      {#each spot.tips as tip}
        <li class="flex items-start gap-3">
          <span class="text-primary-500 mt-0.5">✓</span>
          <span class="text-gray-600">{tip}</span>
        </li>
      {/each}
    </ul>
  </div>

  <!-- Recent Catches -->
  {#if spotCatches.length > 0}
    <div class="mb-8">
      <h2 class="text-lg font-bold text-gray-800 mb-4">🎣 最近鱼获</h2>
      <div class="space-y-4">
        {#each spotCatches as post}
          <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="flex items-center gap-3 mb-3">
              <span class="text-2xl">{post.userAvatar}</span>
              <div>
                <div class="font-medium text-gray-800">{post.userName}</div>
                <div class="text-xs text-gray-400">{post.date}</div>
              </div>
              <div class="ml-auto flex items-center gap-2">
                <span class="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full text-sm">{post.fishSpecies}</span>
                <span class="font-semibold text-gray-700">{post.weight}</span>
              </div>
            </div>
            <p class="text-sm text-gray-600">{post.description}</p>
            <div class="flex gap-4 mt-3 text-sm text-gray-400">
              <span>❤️ {post.likes}</span>
              <span>💬 {post.comments}</span>
            </div>
          </div>
        {/each}
      </div>
    </div>
  {/if}
</div>
