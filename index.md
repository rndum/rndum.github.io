---
layout: page
---

<script setup>
import profile from './data/profile.json'
import timeline from './data/timeline.json'
import videos from './data/talks.json'
import teaching from './data/teaching.json'
</script>

<div class="container">
  <ProfileHeader :profile="profile" />

  <Timeline :items="timeline" />

  <div class="section-title">teaching</div>
  <TeachingGrid :items="teaching" />

  <div class="section-title">featured talks</div>
  <VideoGrid :videos="videos" />
</div>
