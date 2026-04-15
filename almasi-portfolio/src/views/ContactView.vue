<script setup lang="ts">
import { ref } from "vue";
import api from "../services/api";

const form = ref({
  name: "",
  email: "",
  message: "",
});

const success = ref(false);

const sendMessage = async () => {
  try {
    await api.post("contacts/", form.value);
    success.value = true;

    form.value = { name: "", email: "", message: "" };
  } catch (error) {
    console.error(error);
  }
};
</script>

<style scoped>
.contact {
  max-width: 500px;
}

input, textarea {
  width: 100%;
  margin: 10px 0;
  padding: 10px;
  border-radius: 8px;
  border: none;
}

button {
  padding: 10px 20px;
  background: #38bdf8;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
<template>
  <div class="contact">
    <h2>Contact Me</h2>

    <form @submit.prevent="sendMessage">
      <input v-model="form.name" placeholder="Your Name" required />
      <input v-model="form.email" placeholder="Your Email" required />
      <textarea v-model="form.message" placeholder="Message" required></textarea>

      <button type="submit">Send</button>
    </form>

    <p v-if="success">✅ Message sent successfully!</p>
  </div>
</template>