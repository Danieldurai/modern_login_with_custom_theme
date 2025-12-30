<script setup>
import Login from "./views/Login.vue";
import { useTheme } from "./composables/useTheme";
import { MoonStar, Sun } from "lucide-vue-next";

const { theme, toggleTheme } = useTheme();
</script>

<template>
  <div id="app">
    <button
      class="theme-toggle flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200 transition-all duration-300"
      @click="toggleTheme"
    >
      <span v-if="theme === 'light'"><MoonStar></MoonStar></span>
      <span v-else><Sun></Sun></span>
    </button>
    <transition name="fade" mode="out-in" appear>
      <Login />
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.fade-enter-active {
  transition: all 0.4s ease;
}
.fade-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.theme-toggle {
  position: fixed;
  top: 1rem;
  right: 1rem;
  padding: 0.5rem 1rem;
  background: var(--bg-glass);
  border: 1px solid var(--border-primary);
  border-radius: 0.5rem;
  cursor: pointer;
  backdrop-filter: blur(8px);
  color: var(--text-primary);
  font-weight: 500;
  transition: all 0.2s;
  z-index: 1000;
}

.theme-toggle:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}
</style>
