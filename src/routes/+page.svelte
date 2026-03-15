<script lang="ts">
  import { catches } from '$lib/data/catches';
  import { spots } from '$lib/data/spots';

  const latestCatches = catches.slice(0, 6);
  const popularSpots = spots.slice(0, 4);

  const stats = [
    { label: '注册钓友', value: '12,580', emoji: '👥' },
    { label: '鱼获记录', value: '45,320', emoji: '🐟' },
    { label: '钓点收录', value: '2,156', emoji: '📍' },
    { label: '装备评测', value: '3,890', emoji: '🎣' }
  ];
</script>

<svelte:head>
  <title>钓友圈 FishSpot - 中国钓鱼爱好者社区</title>
</svelte:head>

<!-- Hero Section -->
<section class="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-800 to-water-900 text-white">
  <div class="absolute inset-0 opacity-10">
    <div class="absolute top-10 left-10 text-8xl">🐟</div>
    <div class="absolute top-20 right-20 text-6xl">🎣</div>
    <div class="absolute bottom-10 left-1/3 text-7xl">🌊</div>
    <div class="absolute bottom-20 right-10 text-5xl">⛵</div>
  </div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
    <div class="text-center max-w-3xl mx-auto">
      <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        钓友圈
        <span class="block text-primary-200 text-2xl md:text-3xl mt-2 font-normal">FishSpot</span>
      </h1>
      <p class="text-lg md:text-xl text-primary-100 mb-8 leading-relaxed">
        发现绝佳钓点 · 分享精彩鱼获 · 交流钓鱼心得
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/spots" class="px-8 py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-colors shadow-lg">
          📍 探索钓点
        </a>
        <a href="/catches" class="px-8 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-500 transition-colors border border-primary-400">
          🐟 看看鱼获
        </a>
      </div>
    </div>
  </div>
  <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
</section>

<!-- Stats -->
<section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
    {#each stats as stat}
      <div class="bg-white rounded-xl shadow-md p-5 text-center hover:shadow-lg transition-shadow">
        <div class="text-3xl mb-2">{stat.emoji}</div>
        <div class="text-2xl font-bold text-gray-800">{stat.value}</div>
        <div class="text-sm text-gray-500 mt-1">{stat.label}</div>
      </div>
    {/each}
  </div>
</section>

<!-- Latest Catches -->
<section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  <div class="flex items-center justify-between mb-8">
    <h2 class="text-2xl md:text-3xl font-bold text-gray-800">
      🐟 最新鱼获
    </h2>
    <a href="/catches" class="text-primary-600 hover:text-primary-700 font-medium text-sm">
      查看全部 →
    </a>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each latestCatches as post}
      <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden group">
        <!-- Photo placeholder -->
        <div class="h-48 {post.color} flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
          {post.emoji}
        </div>
        <div class="p-5">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-2xl">{post.userAvatar}</span>
            <div>
              <div class="font-medium text-gray-800">{post.userName}</div>
              <div class="text-xs text-gray-400">{post.date}</div>
            </div>
          </div>
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">{post.fishSpecies}</span>
            <span class="text-sm font-semibold text-gray-700">{post.weight}</span>
          </div>
          <p class="text-sm text-gray-600 line-clamp-2 mb-3">{post.description}</p>
          <div class="flex items-center gap-4 text-sm text-gray-400">
            <span>📍 {post.spotName}</span>
            <span>❤️ {post.likes}</span>
            <span>💬 {post.comments}</span>
          </div>
        </div>
      </div>
    {/each}
  </div>
</section>

<!-- Popular Spots -->
<section class="bg-white py-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between mb-8">
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800">
        📍 热门钓点
      </h2>
      <a href="/spots" class="text-primary-600 hover:text-primary-700 font-medium text-sm">
        查看全部 →
      </a>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each popularSpots as spot}
        <a href="/spots/{spot.id}" class="group block">
          <div class="bg-gradient-to-br {spot.color} rounded-xl p-6 text-white h-full hover:shadow-lg transition-all hover:-translate-y-1">
            <div class="text-4xl mb-3">{spot.emoji}</div>
            <h3 class="text-xl font-bold mb-1">{spot.name}</h3>
            <p class="text-sm opacity-90 mb-3">{spot.location}</p>
            <div class="flex items-center gap-2 text-sm">
              <span>⭐ {spot.rating}</span>
              <span>·</span>
              <span>{spot.reviewCount} 评价</span>
            </div>
            <div class="flex flex-wrap gap-1 mt-3">
              {#each spot.fishSpecies.slice(0, 3) as fish}
                <span class="px-2 py-0.5 bg-white/20 rounded-full text-xs">{fish}</span>
              {/each}
            </div>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<!-- CTA -->
<section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  <div class="bg-gradient-to-r from-water-600 to-primary-600 rounded-2xl p-8 md:p-12 text-white text-center">
    <h2 class="text-2xl md:text-3xl font-bold mb-4">准备好下一次出钓了吗？</h2>
    <p class="text-lg text-white/90 mb-6">加入钓友圈，和数万钓友一起分享钓鱼的快乐</p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <a href="/tips" class="px-8 py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors">
        📚 学习技巧
      </a>
      <a href="/gear" class="px-8 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/30">
        🎣 选购装备
      </a>
    </div>
  </div>
</section>
