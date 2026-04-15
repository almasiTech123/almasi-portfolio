


<script setup lang="ts">
// no logic needed yet
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background: #0f172a;
  color: white;
  position: sticky;
  top: 0;
}

.logo {
  font-weight: bold;
  font-size: 20px;
}

.links {
  display: flex;
  gap: 20px;
  list-style: none;
}

.links a {
  color: white;
  text-decoration: none;
  transition: 0.3s;
}

.links a:hover {
  color: #38bdf8;
}
</style><template>
  <nav class="navbar">
    <div class="logo">Almasi Portfolio</div>

    <ul class="links">
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/projects">Projects</router-link></li>
      <li><router-link to="/#about">About</router-link></li>
      <li><router-link to="/#contact">Contact</router-link></li>
      <li><router-link to="/contact">Contact</router-link></li>
    </ul>
  </nav>
</template>