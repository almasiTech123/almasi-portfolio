<template>
  <div>
    <h1>My Projects - Almasi Portfolio</h1>

    <div v-if="loading">Loading...</div>

    <div v-for="project in projects" :key="project.id">
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>
      <img :src="project.image" width="200" />
      <br />
      <a :href="project.link" target="_blank">View</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../services/api";
import type { Project } from "../types/Project";

const projects = ref<Project[]>([]);
const loading = ref(true);

const fetchProjects = async () => {
  try {
    const response = await api.get<Project[]>("projects/");
    projects.value = response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchProjects();
});
</script>