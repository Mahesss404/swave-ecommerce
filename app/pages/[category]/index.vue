<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
import {
  categoryContent,
  categoryHeroVideo,
  defaultCategoryContent,
} from "~/data/categoryContent";
import { useCategory } from "~/composables/category/useCategory";
import { useProducts } from "~/composables/product/useProducts";
import { isLocalImagePath, slugify } from "~/lib/utils";

definePageMeta({
  layout: "about",
});

const route = useRoute();
const API_URL = useRuntimeConfig().public.API_URL;

const categorySlug = computed(() => route.params.category as string);

const { data: categories, isPending: isCategoriesPending } = useCategory();
const { data: products, isPending: isProductsPending } = useProducts();

const isPending = computed(
  () => isCategoriesPending.value || isProductsPending.value,
);

const categoryProducts = computed(() =>
  (products.value || []).filter(
    (item) => slugify(item.category) === categorySlug.value,
  ),
);

const categoryExists = computed(() =>
  (categories.value || []).some((item) => item.slug === categorySlug.value),
);

const categoryLabel = computed(
  () => categoryProducts.value[0]?.category || categorySlug.value,
);

const content = computed(
  () => categoryContent[categorySlug.value] || defaultCategoryContent,
);

const heroImage = computed(() => categoryProducts.value[0]?.product_images);
const heroVideo = computed(() => categoryHeroVideo[categorySlug.value]);

const otherCategories = computed(() =>
  (categories.value || []).filter((item) => item.slug !== categorySlug.value),
);
</script>

<template>
  <div class="-mx-4 -mt-20 md:-mx-10 lg:-mx-20">
    <template v-if="isPending">
      <section class="flex min-h-170 items-center justify-center bg-[#181817]">
        <p class="font-mono text-xs uppercase tracking-[0.2em] text-[#d0cdc5]">
          Loading collection…
        </p>
      </section>
    </template>

    <template v-else-if="!categoryExists">
      <section
        class="flex min-h-130 flex-col items-center justify-center gap-6 bg-[#f2f1ed] px-6 text-center"
      >
        <p
          class="font-mono text-[10px] uppercase tracking-[0.28em] text-[#66635c]"
        >
          404 / Not found
        </p>
        <h1 class="text-4xl text-[#181817] md:text-6xl">
          Koleksi tidak ditemukan.
        </h1>
        <NuxtLink
          to="/product"
          class="inline-flex items-center gap-3 border-b border-[#181817] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#181817] transition-opacity hover:opacity-60"
        >
          Lihat semua produk
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
      </section>
    </template>

    <template v-else>
      <section class="relative h-[85vh] min-h-150 overflow-hidden bg-[#181817]">
        <video
          v-if="heroVideo"
          :src="heroVideo"
          class="absolute inset-0 h-full w-full object-cover object-center opacity-80"
          autoplay
          muted
          loop
          playsinline
        />
        <NuxtImg
          v-else-if="heroImage"
          :src="
            isLocalImagePath(heroImage) ? `${API_URL}/${heroImage}` : heroImage
          "
          :alt="categoryLabel"
          class="absolute inset-0 h-full w-full object-cover object-center opacity-80"
        />
        <div
          class="absolute inset-0 bg-gradient-to-t from-[#181817] via-[#181817]/30 to-transparent"
          aria-hidden="true"
        />
        <div
          class="relative z-1 flex h-full flex-col items-center justify-end px-6 pb-20 text-center md:pb-24"
        >
          <p
            class="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#d0cdc5]"
          >
            Nuesa / {{ content.tagline }}
          </p>
          <h1
            class="max-w-3xl text-[clamp(2.4rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em] text-[#f2f1ed]"
          >
            {{ categoryLabel }}
          </h1>
          <p class="mt-5 max-w-md text-sm leading-7 text-[#d0cdc5]">
            {{ content.heading }}
          </p>
          <a
            href="#catalog"
            class="mt-8 inline-flex min-h-12 items-center gap-3 bg-[#f2f1ed] px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#181817] transition-colors duration-300 hover:bg-[#d0cdc5]"
          >
            Shop Now
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section class="bg-[#f2f1ed] px-6 py-24 md:px-12 lg:px-20">
        <div
          class="mx-auto grid max-w-7xl gap-12 border-b border-[#c9c7c0] pb-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-end"
        >
          <div>
            <p
              class="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#66635c]"
            >
              01 / The story
            </p>
            <h2 class="max-w-lg text-4xl leading-[0.95] text-[#181817] md:text-6xl">
              {{ content.heading }}
            </h2>
          </div>
          <p class="max-w-xl text-lg leading-8 text-[#4b4945]">
            {{ content.description }}
          </p>
        </div>
      </section>

      <section
        class="border-y border-[#c9c7c0] bg-[#181817] px-6 py-24 text-[#f2f1ed] md:px-12 lg:px-20"
      >
        <div class="mx-auto max-w-7xl">
          <p
            class="mb-10 font-mono text-[10px] uppercase tracking-[0.28em] text-[#b9b6ae]"
          >
            02 / Why it's different
          </p>
          <div class="grid gap-x-12 gap-y-8 md:grid-cols-2">
            <div
              v-for="(feature, index) in content.features"
              :key="feature"
              class="flex items-start gap-4 border-t border-[#3a3935] pt-5"
            >
              <span class="font-mono text-xs text-[#8e8b83]"
                >0{{ index + 1 }}</span
              >
              <p class="text-lg leading-7 text-[#d0cdc5]">{{ feature }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" class="scroll-mt-20 bg-[#f2f1ed] px-6 py-24 md:px-12 lg:px-20">
        <div class="mx-auto max-w-7xl">
          <div
            class="mb-14 flex flex-col justify-between gap-5 border-b border-[#c9c7c0] pb-6 md:flex-row md:items-end"
          >
            <div>
              <p
                class="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#66635c]"
              >
                03 / The pieces
              </p>
              <h2 class="text-4xl leading-none text-[#181817] md:text-6xl">
                {{ categoryLabel }} collection
              </h2>
            </div>
            <p class="max-w-xs text-sm leading-6 text-[#5b5953]">
              {{ categoryProducts.length }} piece{{
                categoryProducts.length === 1 ? "" : "s"
              }}
              tersedia dalam koleksi ini.
            </p>
          </div>

          <div
            v-if="categoryProducts.length > 0"
            class="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-8"
          >
            <CardProduct
              v-for="product in categoryProducts"
              :key="product.id"
              :product="product"
            />
          </div>
          <p v-else class="text-center text-sm text-[#5b5953]">
            Belum ada produk di koleksi ini.
          </p>
        </div>
      </section>

      <section
        v-if="otherCategories.length > 0"
        class="bg-[#181817] px-6 py-20 text-[#f2f1ed] md:px-12 lg:px-20"
      >
        <div class="mx-auto max-w-7xl">
          <p
            class="mb-8 font-mono text-[10px] uppercase tracking-[0.28em] text-[#b9b6ae]"
          >
            04 / Explore more
          </p>
          <div class="flex flex-wrap gap-4">
            <span
              v-for="other in otherCategories"
              :key="other.slug"
              aria-disabled="true"
              title="Coming Soon"
              class="group inline-flex cursor-not-allowed select-none items-center gap-2 border border-[#f2f1ed]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f2f1ed]/50 transition-colors duration-300 hover:border-[#f2f1ed]/40 hover:text-[#f2f1ed]"
            >
              <span class="group-hover:hidden">{{ other.category }}</span>
              <span class="hidden group-hover:inline">Coming Soon</span>
            </span>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
