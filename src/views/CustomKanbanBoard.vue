<template>
  <div id="task-viewer">
    <div
      class="task-section"
      v-for="column in columns"
      :key="column.id"
      @dragover.prevent
      @drop="onDrop($event, column)"
    >
      <div :style="{ background: column.bg }">
        <h4 class="header-text">{{ column.name }}</h4>
      </div>
      <div class="task-body">
        <div
          v-for="task in column.tasks"
          :key="task.id"
          class="task-card"
          draggable="true"
          @dragstart="onDragStart($event, task)"
        >
          {{ task.taskname }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

//Internal States
const columns = ref([
  {
    id: 1,
    name: "To Do",
    bg: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    tasks: [{ id: 1, taskname: "Api integration" }],
  },
  {
    id: 2,
    name: "In Progress",
    bg: "linear-gradient(135deg, #2563eb, #06b6d4)",
    tasks: [],
  },
  {
    id: 3,
    name: "Review",
    bg: "linear-gradient(135deg, #facc15, #eab308)",
    tasks: [],
  },
  {
    id: 4,
    name: "Completed",
    bg: "linear-gradient(135deg, #22c55e, #16a34a)",
    tasks: [],
  },
]);

const draggedTask = ref(null);

// functions
function onDragStart(e, task) {
  draggedTask.value = task;
  e.dataTransfer.effectAllowed = "move";
}

function onDragEnd(e) {
  draggedTask.value = null;
}

function onDrop(e, targetColumn) {
  e.preventDefault();

  if (!draggedTask.value) return;

  // Remove task from source column
  columns.value.forEach((column) => {
    column.tasks = column.tasks.filter((t) => t.id !== draggedTask.value.id);
  });

  // Add task to target column
  if (!targetColumn.tasks) {
    targetColumn.tasks = [];
  }
  targetColumn.tasks.push(draggedTask.value);

  draggedTask.value = null;
}
</script>

<style scoped>
#task-viewer {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 1rem;
  padding: 0 1rem;
}

.task-section {
  min-height: 90vh;
  overflow: auto;
  box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
  border-radius: 1rem;
}

.header-text {
  text-align: center;
  padding: 0.3rem 0;
  color: #fff;
}

.task-card {
  min-height: 20vh;
  box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
  cursor: move;
  padding: 0.5rem;
  background: white;
  margin-bottom: 0.5rem;
  border-radius: 0.5rem;
  opacity: 1 !important;
}

.task-card:active {
  opacity: 1 !important;
}

.task-card.is-dragging {
  opacity: 0.3;
}

.task-body {
  color: #000;
  padding: 0.5rem;
}
</style>
