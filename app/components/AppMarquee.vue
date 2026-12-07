<script setup lang="ts">
const items = [
  "For any order help, please dm us on instagram @nuesatech.co.id <3",
  "🎄 Order by 20 December for delivery before Christmas!",
  "FREE SHIPPING for orders over Rp500.000",
  "DM us on Instagram @nuesatech.co.id for order help <3",
];
</script>

<template>
  <div
    class="fixed top-0 left-0 z-30 h-9 w-full overflow-hidden bg-[#181817] text-[#f2f1ed]"
  >
    <div class="animate-marquee flex h-9 w-max items-center whitespace-nowrap">
      <span
        v-for="n in 2"
        :key="n"
        class="flex items-center"
        :aria-hidden="n === 2"
      >
        <span
          v-for="(item, index) in items"
          :key="index"
          class="mx-6 font-mono text-[10px] uppercase tracking-[0.18em]"
        >
          {{ item }}
        </span>
      </span>
    </div>
  </div>
</template>

<style scoped>
@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 30s linear infinite;
}
</style>
