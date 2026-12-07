<script setup lang="ts">
import { ArrowUpRight, Mail, Menu, X } from "lucide-vue-next";

definePageMeta({
  layout: "about",
});

const isMenuOpen = ref(false);
const email = ref("");
const subscriptionMessage = ref("");

const products = [
  {
    name: "Keychain",
    detail: "JDM-inspired mega keychain",
    image: "/images/mock_black_2.jpg",
    category: "keychain",
    disabled: false,
  },
  {
    name: "Coming Soon",
    detail: "Something new is on the way",
    image: "",
    category: "necklace",
    disabled: true,
  },
  {
    name: "Coming Soon",
    detail: "Something new is on the way",
    image: "",
    category: "bracelet",
    disabled: true,
  },
  {
    name: "Coming Soon",
    detail: "Something new is on the way",
    image: "",
    category: "earring",
    disabled: true,
  },
];

const subscribe = () => {
  if (!email.value || !email.value.includes("@")) {
    subscriptionMessage.value = "Masukkan alamat email yang valid.";
    return;
  }

  subscriptionMessage.value =
    "Terima kasih. Kami akan segera menghubungi Anda.";
  email.value = "";
};
</script>

<template>
  <div class="-mx-4 -mt-20 md:-mx-10 lg:-mx-20">
    <section class="relative h-[92vh] min-h-170 overflow-hidden bg-[#181817]">
      <NuxtImg
        src="/images/mock_black_1.jpg"
        alt="Koleksi aksesori dan keychain Nuesa"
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
          Nuesa / Personal Technology
        </p>
        <h1
          class="max-w-2xl text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] tracking-[-0.02em] text-[#f2f1ed]"
        >
          Object made to stay.
        </h1>
        <p class="mt-5 max-w-md text-sm leading-7 text-[#d0cdc5]">
          Small interactive companions and everyday tech objects — designed to
          bring character, creativity, and a little curiosity into the things we
          carry.
        </p>
        <NuxtLink
          to="/product"
          class="mt-8 inline-flex min-h-12 items-center gap-3 bg-[#f2f1ed] px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#181817] transition-colors duration-300 hover:bg-[#d0cdc5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f1ed]"
        >
          Shop Now
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
      </div>
    </section>

    <section id="collection" class="bg-[#f2f1ed] px-6 py-24 md:px-12 lg:px-20">
      <div class="mx-auto max-w-7xl">
        <div
          class="mb-14 flex flex-col justify-between gap-5 border-b border-[#c9c7c0] pb-6 md:flex-row md:items-end"
        >
          <div>
            <p
              class="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#66635c]"
            >
              01 / The collection
            </p>
            <h2 class="text-5xl leading-none text-[#181817] md:text-7xl">
              Small things.<br /><em>Big personality.</em>
            </h2>
          </div>
          <p class="max-w-xs text-sm leading-6 text-[#5b5953]">
            Technology doesn't have to be ordinary. We create little objects that
            combine thoughtful engineering, expressive design, and playful
            experiences.
          </p>
        </div>

        <div
          class="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-8"
        >
          <template
            v-for="(product, index) in products"
            :key="`${product.category}-${index}`"
          >
            <NuxtLink
              v-if="!product.disabled"
              :to="`/${product.category}`"
              class="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181817]"
              :class="index === 1 ? 'md:mt-16' : index === 3 ? 'md:mt-8' : ''"
            >
              <div class="relative aspect-4/5 overflow-hidden bg-[#e6e4df]">
                <NuxtImg
                  :src="product.image"
                  :alt="product.name"
                  class="h-full w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
                <span
                  class="absolute bottom-3 right-3 bg-[#f2f1ed] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#4b4945]"
                  >0{{ index + 1 }}</span
                >
              </div>
              <div
                class="mt-4 flex items-start justify-between gap-3 border-t border-[#c9c7c0] pt-3"
              >
                <div>
                  <h3 class="text-lg text-[#181817]">{{ product.name }}</h3>
                  <p class="mt-1 text-xs text-[#67645d]">{{ product.detail }}</p>
                </div>
                <ArrowUpRight
                  class="mt-1 size-4 shrink-0 text-[#67645d] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </NuxtLink>

            <div
              v-else
              aria-disabled="true"
              class="block cursor-not-allowed select-none opacity-70"
              :class="index === 1 ? 'md:mt-16' : index === 3 ? 'md:mt-8' : ''"
            >
              <div class="relative aspect-4/5 overflow-hidden bg-[#e6e4df]">
                <div
                  class="flex h-full w-full items-center justify-center bg-[#e6e4df] px-4 text-center"
                >
                  <span
                    class="font-mono text-xs uppercase tracking-[0.2em] text-[#67645d]"
                    >Coming Soon</span
                  >
                </div>
                <span
                  class="absolute bottom-3 right-3 bg-[#f2f1ed] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#4b4945]"
                  >0{{ index + 1 }}</span
                >
              </div>
              <div
                class="mt-4 flex items-start justify-between gap-3 border-t border-[#c9c7c0] pt-3"
              >
                <div>
                  <h3 class="text-lg text-[#181817]">{{ product.name }}</h3>
                  <p class="mt-1 text-xs text-[#67645d]">{{ product.detail }}</p>
                </div>
              </div>
            </div>
          </template>
        </div>

        <div class="mt-16 text-center">
          <NuxtLink
            to="/product"
            class="inline-block border-b border-[#181817] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#181817] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181817]"
            >View all pieces</NuxtLink
          >
        </div>
      </div>
    </section>


    <section
      class="border-y border-[#c9c7c0] bg-[#181817] px-6 py-24 text-[#f2f1ed] md:px-12 lg:px-20"
    >
      <div
        class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end"
      >
        <div>
          <p
            class="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#b9b6ae]"
          >
            02 / The point of view
          </p>
          <h2 class="max-w-lg text-5xl leading-[0.9] md:text-7xl">
            More than tech.<br /><em>Something personal.</em>
          </h2>
        </div>
        <div class="max-w-xl lg:justify-self-end space-y-4">
          <p class="text-lg leading-8 text-[#d0cdc5]">
            At Nuesa, we believe technology should feel more human. Not just
            circuits, code, and specifications, but products that make you
            smile, spark curiosity, and become part of your everyday life.
          </p>
          <p class="text-lg leading-8 text-[#d0cdc5]">
            We bring together engineering and creativity to turn simple ideas
            into something worth keeping.
          </p>
          <NuxtLink
            to="/about"
            class="mt-8 inline-flex items-center gap-3 border-b border-[#f2f1ed] pb-2 text-xs font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f1ed]"
            >Read our story <ArrowUpRight class="size-4" aria-hidden="true"
          /></NuxtLink>
        </div>
      </div>
    </section>

    <section class="bg-[#f2f1ed] px-6 py-24 md:px-12 lg:px-20">
      <div class="mx-auto max-w-5xl">
        <p
          class="mb-4 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-[#66635c]"
        >
          Nuesa in motion
        </p>
        <h2
          class="mb-10 text-center text-4xl leading-none text-[#181817] md:text-6xl"
        >
          See it move.
        </h2>
        <!-- <div class="aspect-video w-full overflow-hidden bg-[#181817]">
          <iframe
            class="h-full w-full"
            src="https://www.youtube.com/embed/joOLhsOJ0FY"
            title="Nuesa in motion"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          />
        </div> -->
        <div class="aspect-video w-full overflow-hidden bg-[#181817]">
          <video
            class="h-full w-full object-cover object-center"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
          >
            <source src="/videos/keychain-hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>

    <section class="bg-[#f2f1ed] px-6 py-24 md:px-12 lg:px-20">
      <div
        class="mx-auto grid max-w-7xl gap-12 border-b border-[#c9c7c0] pb-24 lg:grid-cols-[1fr_0.8fr] lg:items-end"
      >
        <div>
          <p
            class="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#66635c]"
          >
            03 / Stay curious
          </p>
          <h2
            class="max-w-xl text-5xl leading-[0.9] text-[#181817] md:text-7xl"
          >
            A little note<br /><em>from Nuesa.</em>
          </h2>
        </div>
        <form class="max-w-md lg:justify-self-end" @submit.prevent="subscribe">
          <label for="email" class="text-sm leading-6 text-[#5b5953]"
            >Stay close to what we're building. Get updates on new creations,
            upcoming releases, and the little ideas we're turning into
            reality.</label
          >
          <div class="mt-6 flex border-b border-[#181817] pb-2">
            <Mail class="mr-3 mt-1 size-4 text-[#55534e]" aria-hidden="true" />
            <input
              id="email"
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="Email address"
              class="min-w-0 flex-1 bg-transparent text-sm text-[#181817] placeholder:text-[#77736c] focus:outline-none"
            />
            <button
              type="submit"
              class="ml-3 min-h-11 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#181817] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181817]"
            >
              Join our newsletter
            </button>
          </div>
          <p
            v-if="subscriptionMessage"
            class="mt-3 text-xs text-[#55534e]"
            role="status"
          >
            {{ subscriptionMessage }}
          </p>
        </form>
      </div>
    </section>

    <section class="relative h-115 overflow-hidden bg-[#181817] md:h-130">
      <video
        class="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/keychain-hero.mp4" type="video/mp4" />
      </video>
      <div
        class="absolute inset-0 bg-gradient-to-t from-[#181817] via-[#181817]/40 to-transparent"
        aria-hidden="true"
      />
      <div
        class="relative z-1 flex h-full flex-col items-center justify-end px-6 pb-16 text-center md:pb-20"
      >
        <h2
          class="max-w-xl text-4xl leading-[0.95] text-[#f2f1ed] md:text-6xl"
        >
          Nuesa devil robot
        </h2>
        <p class="mt-4 max-w-sm text-sm leading-7 text-[#d0cdc5]">
          Discover which of Nuesa devil robot matches your style!
        </p>
        <NuxtLink
          to="/product"
          class="mt-8 inline-flex min-h-12 items-center gap-3 bg-[#f2f1ed] px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#181817] transition-colors duration-300 hover:bg-[#d0cdc5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f1ed]"
        >
          Shop now
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
      </div>
    </section>

    <button
      v-if="isMenuOpen"
      type="button"
      class="fixed inset-0 z-30 bg-[#181817]/40 lg:hidden"
      aria-label="Close navigation menu"
      @click="isMenuOpen = false"
    />
    <div
      v-if="isMenuOpen"
      class="fixed right-4 top-4 z-40 w-[min(320px,calc(100vw-2rem))] border border-[#c9c7c0] bg-[#f2f1ed] p-6 lg:hidden"
    >
      <div
        class="flex items-center justify-between border-b border-[#c9c7c0] pb-4"
      >
        <span class="font-mono text-[10px] uppercase tracking-[0.2em]"
          >Navigate</span
        >
        <button
          type="button"
          class="grid size-11 place-items-center"
          aria-label="Close navigation menu"
          @click="isMenuOpen = false"
        >
          <X class="size-5" />
        </button>
      </div>
      <nav class="grid gap-5 pt-6 text-2xl" aria-label="Mobile navigation">
        <NuxtLink to="/" @click="isMenuOpen = false">Home</NuxtLink>
        <NuxtLink to="/product" @click="isMenuOpen = false"
          >Collection</NuxtLink
        >
        <NuxtLink to="/about" @click="isMenuOpen = false">Our story</NuxtLink>
        <NuxtLink to="/contact" @click="isMenuOpen = false">Contact</NuxtLink>
      </nav>
    </div>

    <button
      type="button"
      class="fixed bottom-6 right-6 z-20 grid size-12 place-items-center border border-[#181817] bg-[#f2f1ed] lg:hidden"
      aria-label="Open navigation menu"
      @click="isMenuOpen = true"
    >
      <Menu class="size-5" />
    </button>
  </div>
</template>
