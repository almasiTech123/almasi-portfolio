

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";
import type { Project } from "../types/Project";

const router = useRouter();
const projects = ref<Project[]>([]);

const fetchProjects = async () => {
  const res = await api.get<Project[]>("projects/");
  projects.value = res.data;
};

const goToProjects = () => {
  router.push("/projects");
};

onMounted(fetchProjects);
</script>

<style scoped>
.container {
  padding: 40px;
}

/* HERO */
.hero {
  text-align: center;
  padding: 100px 20px;
}

.hero h1 {
  font-size: 40px;
}

.hero p {
  color: #94a3b8;
}

.hero button {
  margin-top: 20px;
  padding: 12px 25px;
  background: #38bdf8;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: black;
  font-weight: bold;
}

/* ABOUT */
.about {
  max-width: 700px;
}

/* PROJECTS */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

/* GLASS CARD */
.card {
  padding: 20px;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-10px);
}

.skills {
  margin-top: 60px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 20px;
}

.skill {
  padding: 20px;
  text-align: center;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  transition: 0.3s;
  cursor: pointer;
}

.skill span {
  font-size: 30px;
  display: block;
  margin-bottom: 10px;
}

.skill p {
  margin: 0;
  font-weight: bold;
}

.skill:hover {
  transform: translateY(-8px) scale(1.05);
  background: rgba(56, 189, 248, 0.2);
}
</style>
<template>
  <div class="container">

    <!-- HERO -->
<section class="hero" data-aos="fade-up">
      <h1>Valentine Alumasa</h1>
      <p>Full-Stack Developer (Vue + Django)</p>

      <button @click="goToProjects">View My Work</button>
    </section>

    <!-- ABOUT -->
    <section class="about" id="about" data-aos="fade-right">
      <h2>About Me</h2>
      <p>
        I build modern, scalable web applications using Vue, TypeScript, Django, and Laravel.
        I focus on clean UI, performance, and real-world solutions.
      </p>
    </section>
    <!-- SKILLS -->
<!-- SKILLS -->
<!-- SKILLS -->
<section class="skills" data-aos="fade-left">
  <h2>My Skills</h2>

  <div class="skills-grid">
    <div class="skill">
      <span>⚡</span>
      <p>Vue.js</p>
    </div>

    <div class="skill">
      <span>🟦</span>
      <p>TypeScript</p>
    </div>

    <div class="skill">
      <span>🐍</span>
      <p>Python</p>
    </div>

    <div class="skill">
      <span>🌿</span>
      <p>Django</p>
    </div>

    <div class="skill">
      <span>🔥</span>
      <p>Laravel</p>
    </div>

    <div class="skill">
      <span>🗄️</span>
      <p>MySQL</p>
    </div>
  </div>
</section>

    <!-- PROJECTS -->
<section class="projects" data-aos="zoom-in">
      <h2>Projects</h2>

      <div class="grid">
        <div v-for="project in projects" :key="project.id" class="card">
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>

          <a :href="project.link" target="_blank">View Project →</a>
        </div>
      </div>
    </section>

  </div>
</template>