<script lang="ts">
  import { catches } from '$lib/data/catches';
</script>

<svelte:head>
  <title>鱼获广场 - 钓友圈 FishSpot</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">🐟 鱼获广场</h1>
    <p class="text-gray-500">看看钓友们最近都钓了什么好鱼</p>
  </div>

  <div class="space-y-6">
    {#each catches as post}
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        <!-- Photo placeholder -->
        <div class="h-56 {post.color} flex items-center justify-center text-7xl">
          {post.emoji}
        </div>
        <div class="p-6">
          <!-- User info -->
          <div class="flex items-center gap-3 mb-4">
            <span class="text-3xl">{post.userAvatar}</span>
            <div>
              <div class="font-semibold text-gray-800">{post.userName}</div>
              <div class="text-sm text-gray-400">{post.date} · 📍 <a href="/spots/{post.spotId}" class="text-primary-600 hover:underline">{post.spotName}</a></div>
            </div>
          </div>

          <!-- Fish info -->
          <div class="flex flex-wrap items-center gap-3 mb-3">
            <span class="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-semibold">{post.fishSpecies}</span>
            <span class="text-lg font-bold text-gray-800">{post.weight}</span>
          </div>

          <!-- Description -->
          <p class="text-gray-600 leading-relaxed mb-4">{post.description}</p>

          <!-- Gear -->
          <div class="text-sm text-gray-500 mb-4 flex items-start gap-2">
            <span class="shrink-0">🎣</span>
            <span>{post.gearUsed}</span>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-6 pt-4 border-t border-gray-100 text-sm">
            <button class="flex items-center gap-1.5 text-gray-500 hover:text-red-500 transition-colors">
              <span>❤️</span>
              <span>{post.likes}</span>
            </button>
            <button class="flex items-center gap-1.5 text-gray-500 hover:text-blue-500 transition-colors">
              <span>💬</span>
              <span>{post.comments} 评论</span>
            </button>
            <button class="flex items-center gap-1.5 text-gray-500 hover:text-green-500 transition-colors ml-auto">
              <span>🔗</span>
              <span>分享</span>
            </button>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>
