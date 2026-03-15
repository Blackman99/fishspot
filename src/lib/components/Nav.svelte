<script lang="ts">
  import { page } from '$app/state';

  let mobileMenuOpen = $state(false);

  const links = [
    { href: '/', label: '首页', emoji: '🏠' },
    { href: '/spots', label: '钓点地图', emoji: '📍' },
    { href: '/catches', label: '鱼获广场', emoji: '🐟' },
    { href: '/gear', label: '装备交流', emoji: '🎣' },
    { href: '/tips', label: '钓鱼技巧', emoji: '📚' }
  ];

  function isActive(href: string): boolean {
    if (href === '/') return page.url.pathname === '/';
    return page.url.pathname.startsWith(href);
  }
</script>

<nav class="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between h-16">
      <div class="flex items-center">
        <a href="/" class="flex items-center gap-2 text-xl font-bold">
          <span class="text-2xl">🐟</span>
          <span class="bg-gradient-to-r from-primary-600 to-water-600 bg-clip-text text-transparent">钓友圈</span>
          <span class="text-sm font-normal text-gray-400 hidden sm:inline">FishSpot</span>
        </a>
      </div>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center gap-1">
        {#each links as link}
          <a
            href={link.href}
            class="px-3 py-2 rounded-lg text-sm font-medium transition-colors {isActive(link.href)
              ? 'bg-primary-50 text-primary-700'
              : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'}"
          >
            <span class="mr-1">{link.emoji}</span>
            {link.label}
          </a>
        {/each}
      </div>

      <!-- Mobile hamburger -->
      <div class="md:hidden flex items-center">
        <button
          onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
          class="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          aria-label="菜单"
        >
          {#if mobileMenuOpen}
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          {:else}
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          {/if}
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile menu -->
  {#if mobileMenuOpen}
    <div class="md:hidden border-t border-gray-100 bg-white">
      <div class="px-4 py-2 space-y-1">
        {#each links as link}
          <a
            href={link.href}
            onclick={() => (mobileMenuOpen = false)}
            class="block px-3 py-2 rounded-lg text-base font-medium transition-colors {isActive(link.href)
              ? 'bg-primary-50 text-primary-700'
              : 'text-gray-600 hover:bg-gray-50'}"
          >
            <span class="mr-2">{link.emoji}</span>
            {link.label}
          </a>
        {/each}
      </div>
    </div>
  {/if}
</nav>
