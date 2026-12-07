<template>
  <div class="">
    <AppMarquee />
    <AppHeader />

    <main
      class="overflow-hidden mt-29 relative px-4 md:px-10 lg:px-20 flex justify-center"
    >
      <div class="max-w-300 w-full">
        <slot />
      </div>
    </main>

    <AppFooter />
  </div>
</template>
