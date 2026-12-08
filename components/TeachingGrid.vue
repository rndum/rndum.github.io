<script setup lang="ts">
defineProps<{
  items: {
    title: string
    image: string
    link: string
  }[]
}>()
</script>

<template>
  <div class="teaching-list">
    <a
      v-for="item in items"
      :key="item.title"
      :href="item.link"
      target="_self"
      class="teaching-item"
    >
      <img :src="item.image" :alt="item.title" />
      <span class="title">{{ item.title }}</span>
    </a>
  </div>
</template>

<style scoped>
.teaching-list {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
}

.teaching-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 370px;
  max-width: 100%;
  text-decoration: none;
  color: inherit;
}

.teaching-item img {
  height: 340px;
  width: auto;
  display: block;
  transition: transform 0.2s;
}

.teaching-item:hover img {
  transform: translateY(-4px);
}

.title {
  margin-top: 0.9rem;
  font-size: 1.05rem;
  font-weight: 500;
  text-align: center;
  color: var(--vp-c-text-1);
}

.teaching-item:hover .title {
  color: var(--vp-c-brand);
}
</style>
