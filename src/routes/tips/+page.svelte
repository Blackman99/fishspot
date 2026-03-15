<script lang="ts">
  import { articles, articleCategories } from '$lib/data/articles';

  let selectedCategory = $state('全部');

  const filteredArticles = $derived(
    selectedCategory === '全部' ? articles : articles.filter(a => a.category === selectedCategory)
  );

  const categoryEmojis: Record<string, string> = {
    '新手入门': '🌱',
    '台钓技巧': '🎯',
    '路亚技巧': '🎣',
    '海钓攻略': '🌊',
    '夜钓技巧': '🌙'
  };
</script>

<svelte:head>
  <title>钓鱼技巧 - 钓友圈 FishSpot</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">📚 钓鱼技巧</h1>
    <p class="text-gray-500">从入门到精通，系统学习钓鱼知识和技巧</p>
  </div>

  <!-- Categories -->
  <div class="flex flex-wrap gap-2 mb-8">
    <button
      onclick={() => (selectedCategory = '全部')}
      class="px-4 py-2 rounded-lg text-sm font-medium transition-colors {selectedCategory === '全部'
        ? 'bg-primary-600 text-white shadow-md'
        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}"
    >
      全部
    </button>
    {#each articleCategories as cat}
      <button
        onclick={() => (selectedCategory = cat)}
        class="px-4 py-2 rounded-lg text-sm font-medium transition-colors {selectedCategory === cat
          ? 'bg-primary-600 text-white shadow-md'
          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}"
      >
        {categoryEmojis[cat]} {cat}
      </button>
    {/each}
  </div>

  <!-- Articles -->
  <div class="space-y-4">
    {#each filteredArticles as article}
      <article class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
        <div class="flex items-start gap-4">
          <div class="text-4xl shrink-0 mt-1">{article.emoji}</div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-2">
              <span class="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                {categoryEmojis[article.category]} {article.category}
              </span>
              <span class="text-xs text-gray-400">⏱️ {article.readTime}</span>
            </div>
            <h2 class="text-lg font-bold text-gray-800 mb-2 hover:text-primary-600 transition-colors">
              {article.title}
            </h2>
            <p class="text-sm text-gray-600 leading-relaxed mb-3">{article.excerpt}</p>
            <div class="flex items-center gap-3 text-xs text-gray-400">
              <span>✍️ {article.author}</span>
              <span>{article.date}</span>
            </div>
          </div>
        </div>
      </article>
    {/each}
  </div>
</div>
