<script setup lang="ts">
defineProps<{
  items: {
    title: string
    image: string
    link: string
    description: string
  }[]
}>()
</script>

<template>
  <div class="teaching-list">
    <div v-for="item in items" :key="item.title" class="teaching-item">
      <a :href="item.link" class="thumb">
        <img :src="item.image" :alt="item.title" />
      </a>
      <div class="text">
        <a :href="item.link" class="title">{{ item.title }}</a>
        <p>{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.teaching-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.teaching-item {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.thumb {
  flex: 0 0 240px;
  aspect-ratio: 16/9;
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}

.thumb:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.title {
  font-size: 1.15rem;
  font-weight: 500;
}

.text p {
  margin: 0.4rem 0 0;
  color: var(--vp-c-text-2);
}

@media (max-width: 600px) {
  .teaching-item {
    flex-direction: column;
  }
  .thumb {
    flex-basis: auto;
    width: 100%;
  }
}
</style>
