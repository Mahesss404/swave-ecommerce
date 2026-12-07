<script setup lang="ts">
import { ourValues, theTeam } from "~/lib/constanta";
import { Cherish } from "~/lib/image";
import { mockBlack1, mockRed1 } from "~/lib/image";

definePageMeta({
  layout: "about",
});
const currentCard = ref(0);
const emblaApi = ref<any>(null);

const onInitApi = (api: any) => {
  emblaApi.value = api;

  api.on("select", () => {
    currentCard.value = api.selectedScrollSnap();
  });
};

const goTo = (i: number) => {
  if (!emblaApi.value) return;
  emblaApi.value.scrollTo(i);
};
</script>

<template>
  <section class="px-4 md:px-10 lg:px-20 flex justify-center">
    <div class="max-w-300 w-full">
      <section
        class="py-10 flex flex-col gap-6 md:py-20 md:flex-row-reverse md:justify-center md:items-center md:gap-16 lg:gap-24"
      >
        <div
          class="rounded-lg overflow-hidden aspect-square size-full md:size-96 md:flex-none lg:size-136"
        >
          <NuxtImg
            :src="mockRed1"
            class="size-full object-center object-contain"
          />
        </div>

        <div class="space-y-4 md:space-y-8">
          <div class="space-y-2">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              The Beginning of Nuesa
            </p>
            <h2 class="text-3xl text-start md:text-5xl">
              A Different Way to Experience Technology
            </h2>
          </div>
          <div class="space-y-3 md:space-y-4">
            <p class="text-muted-foreground">
              Nuesa began with a simple curiosity: what if technology could be
              more than just something we use?
            </p>
            <p class="text-muted-foreground">
              Inspired by the possibilities of everyday electronics and
              interactive experiences, we started exploring ways to turn our
              ideas into something tangible. What began as a small experiment
              between two technology enthusiasts gradually evolved into a
              journey of designing and building products of our own.
            </p>
            <p class="text-muted-foreground">
              From the first circuit prototypes to the development of our own
              interactive devices, every step has been driven by the same
              belief: technology should not only be functional, but also
              expressive, approachable, and personal.
            </p>
            <p class="text-muted-foreground">
              Today, Nuesa is building a new kind of everyday technology — where
              engineering meets creativity, and even the smallest devices can
              have their own personality.
            </p>
          </div>
        </div>
      </section>

      <!-- <section class="py-10 space-y-6 md:space-y-12 md:py-20">
        <h1
          class="text-3xl text-center after:content-[''] after:block after:w-1/5 after:mx-auto after:h-px after:bg-foreground md:text-6xl"
        >
          Meet Our Founders
        </h1>

        <div
          class="flex flex-col gap-6 justify-center md:flex-row md:items-center md:gap-16 lg:gap-24"
        >
          <div class="mx-auto space-y-4 md:space-y-8">
            <div
              class="rounded-lg overflow-hidden aspect-square size-60 md:size-80 lg:size-96"
            >
              <NuxtImg
                :src="Cherish"
                class="size-full object-center object-contain"
              />
            </div>
            <div class="text-center space-y-2">
              <h2 class="text-2xl md:text-3xl">The People Behind Nuesa</h2>
              <p class="text-muted-foreground">
                Co-Founder &amp; Product Development
              </p>
            </div>
          </div>

          <div class="space-y-4 md:space-y-8">
            <div class="space-y-3 text-muted-foreground md:space-y-4">
              <p>
                Nuesa was founded by two young technology enthusiasts with
                different strengths and a shared ambition to create something
                meaningful.
              </p>
              <p>
                With a background in software development, product design, and
                digital experiences, our journey began by exploring how
                technology could become part of everyday life in a more personal
                way.
              </p>
              <p>
                Combining software engineering with hardware development, we
                bring different perspectives into every product we create. From
                the first lines of code to the smallest details of a physical
                design, we approach each challenge as an opportunity to
                experiment, learn, and build something better.
              </p>
              <p>
                For us, Nuesa is more than a technology brand. It is a
                continuous journey of turning curiosity into real products.
              </p>
            </div>
          </div>
        </div>
      </section> -->
    </div>
  </section>

  <section class="px-4 md:px-10 lg:px-20 flex bg-foreground text-background justify-center">
    <div class="max-w-300 w-full">
      <section class="py-10 space-y-8 md:space-y-12 md:py-20">
        <div class="text-center space-y-2 md:space-y-4">
          <h1 class="text-3xl md:text-6xl ">Our Values</h1>
          <p class="">
            The principles that guide how we think, build, and create.
          </p>
        </div>

        <div
          class="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10"
        >
          <div v-for="value in ourValues" :key="value.title" class="space-y-2">
            <div class="w-fit p-4 rounded-full bg-primary/10 mx-auto">
              <component :is="value.icon" class="size-6 text-primary" />
            </div>
            <h3 class="text-xl font-bold text-center md:text-2xl">
              {{ value.title }}
            </h3>
            <p class="text-center">{{ value.description }}</p>
          </div>
        </div>
      </section>
    </div>
  </section>

  <section
    class="px-4 md:px-10 lg:px-20 flex justify-center text-muted-foreground"
  >
    <div class="max-w-300 w-full">
      <section
        class="py-10 flex flex-col gap-6 md:py-20 md:flex-row-reverse md:justify-center md:items-center md:gap-16 lg:gap-24"
      >
        <div class="space-y-4 md:space-y-8">
          <h2 class="text-3xl text-start md:text-5xl text-muted-foreground">Our Philosophy</h2>
          <div class="text-muted-foreground space-y-3 md:space-y-4">
            <p>At Nuesa, we believe technology should feel personal.</p>
            <p>
              We see technology not simply as circuits, code, or
              specifications, but as an opportunity to create experiences that
              connect with people. A product should be useful, but it can also
              be playful, expressive, and enjoyable to interact with.
            </p>
            <p>
              Our approach brings together three essential elements: thoughtful
              engineering, purposeful design, and meaningful experiences.
            </p>
            <p>
              We experiment with ideas, explore new possibilities, and pay
              attention to the details that make a product feel different. From
              the way it works to the way it looks and feels, every decision is
              part of creating technology with personality.
            </p>
            <p>
              Our goal is simple: to make everyday technology a little more
              human.
            </p>
          </div>
        </div>
        <div
          class="rounded-lg overflow-hidden aspect-square size-full md:size-96 md:flex-none lg:size-136"
        >
          <NuxtImg
            :src="mockBlack1"
            class="size-full object-center object-contain"
          />
        </div>
      </section>
    </div>
  </section>

  <section class="px-4 md:px-10 lg:px-20 flex justify-center">
    <div class="max-w-300 w-full">
      <!-- <section class="py-10 space-y-8 md:space-y-12 md:py-20">
        <div class="text-center space-y-2 md:space-y-4">
          <h1 class="text-3xl md:text-6xl">The Artisans</h1>
          <p class="">
            Behind every Swave piece is a team of master craftspeople, each
            bringing <br class="max-md:hidden" />
            decades of expertise and an unwavering commitment to excellence.
          </p>
        </div>

        <div class="grid justify-center">
          <UiCarousel
            class="relative w-full max-w-78 md:max-w-200 lg:max-w-300 mx-auto"
            :opts="{
              align: 'start',
              loop: true,
            }"
            @init-api="onInitApi"
          >
            <UiCarouselContent>
              <UiCarouselItem
                v-for="(team, index) in theTeam"
                :key="index"
                class="md:basis-1/2 lg:basis-1/3"
              >
                <div class="space-y-4 flex flex-col justify-center items-center">
                  <div
                    class="rounded-lg overflow-hidden aspect-square size-60 md:size-80 lg:size-80"
                  >
                    <NuxtImg
                      :src="team.image"
                      class="size-full object-center object-contain"
                    />
                  </div>

                  <div>
                    <h3 class="text-xl font-bold text-center md:text-2xl">
                      {{ team.name }}
                    </h3>
                    <p class="text-center text-muted-foreground">
                      {{ team.title }}
                    </p>
                    <p class="text-center">
                      {{ team.description }}
                    </p>
                  </div>
                </div>
              </UiCarouselItem>
            </UiCarouselContent>
          </UiCarousel>
          <div class="flex gap-3 items-center justify-center mt-3">
            <button
              v-for="(img, i) in theTeam"
              :key="i"
              @click="goTo(i)"
              class="w-3 h-3 rounded-full transition-all mt-4"
              :class="i === currentCard ? 'bg-foreground' : 'bg-secondary'"
            />
          </div>
        </div>
      </section> -->
    </div>
  </section>
</template>
