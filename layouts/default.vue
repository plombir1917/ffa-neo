<template>
  <div class="flex min-h-screen flex-col">
    <TheHeader />

    <main class="flex-1 bg-paper">
      <slot />
    </main>

    <TheFooter />
    <MobileCtaBar />
  </div>
</template>
