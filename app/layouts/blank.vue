<script setup lang="ts">
import { Moon } from 'lucide-vue-next';
import { logoBlack } from '~/lib/image';

</script>

<template>
  <AppMarquee />
  <header
    class="fixed w-full p-5 top-9 left-0 bg-background z-10 md:px-10 lg:px-20 flex justify-center"
  >
    <div class="w-full max-w-300">
      <div class="flex justify-between items-center">
        <NuxtLink to="/">
          <NuxtImg :src="logoBlack" alt="Swave" class="w-32.75" />
        </NuxtLink>
        <Moon />
      </div>
    </div>
  </header>

    <main
      class="overflow-hidden mt-29 relative px-4 md:px-10 lg:px-20 flex justify-center"
    >
      <div class="max-w-300 w-full">
        <slot />
      </div>
    </main>
</template>
