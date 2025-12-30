<template>
  <div id="dashboard">
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div class="max-w-7xl mx-auto">
        <!-- Loading State -->
        <div v-if="isLoading" class="flex items-center justify-center h-screen">
          <div class="text-center">
            <div
              class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
            ></div>
            <p class="text-slate-600">Loading your task board...</p>
          </div>
        </div>

        <template v-else>
          <!-- Header -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div class="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 class="text-3xl font-bold text-slate-800 mb-2">
                  Project Task Board
                </h1>
                <p class="text-slate-600">
                  Collaborative workspace with AI assistance
                </p>
              </div>

              <div class="flex items-center gap-4">
                <button
                  @click="getAISuggestions"
                  class="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"
                    />
                  </svg>
                  AI Insights
                </button>

                <div
                  class="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="text-green-600"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span class="text-sm font-medium text-green-700"
                    >{{ activeUsers.length }} online</span
                  >
                </div>
              </div>
            </div>

            <!-- Active Users -->
            <div class="flex items-center gap-2 mt-4 flex-wrap">
              <div
                v-for="(user, i) in activeUsers"
                :key="i"
                class="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full text-sm"
              >
                <div
                  :class="[
                    'w-2 h-2 rounded-full animate-pulse',
                    i === 0 ? 'bg-green-500' : 'bg-blue-500',
                  ]"
                ></div>
                <span class="text-slate-700">{{ user }}</span>
              </div>
            </div>
          </div>

          <!-- AI Suggestions Panel -->
          <div
            v-if="showAiPanel"
            class="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg shadow-sm p-6 mb-6 border border-purple-200"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="text-purple-600"
                >
                  <path
                    d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"
                  />
                </svg>
                <h2 class="text-xl font-bold text-slate-800">
                  AI Recommendations
                </h2>
              </div>
              <button
                @click="showAiPanel = false"
                class="text-slate-500 hover:text-slate-700 text-2xl"
              >
                &times;
              </button>
            </div>

            <div
              v-if="aiLoading"
              class="flex items-center gap-3 text-slate-600"
            >
              <div
                class="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"
              ></div>
              Analyzing your workflow...
            </div>
            <div v-else class="space-y-3">
              <div
                v-for="(suggestion, i) in aiSuggestions"
                :key="i"
                class="bg-white rounded-lg p-4 shadow-sm"
              >
                <div class="flex items-start gap-3">
                  <div
                    :class="[
                      'p-2 rounded-lg',
                      getSuggestionBg(suggestion.type),
                    ]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      :class="getSuggestionColor(suggestion.type)"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </div>
                  <div class="flex-1">
                    <span
                      class="text-xs font-semibold text-slate-500 uppercase"
                      >{{ suggestion.type }}</span
                    >
                    <p class="text-slate-700 mt-1">
                      {{ suggestion.suggestion }}
                    </p>
                    <p
                      v-if="suggestion.task"
                      class="text-xs text-slate-500 mt-1"
                    >
                      Task: {{ suggestion.task }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Task Detail Modal -->
          <div
            v-if="selectedTask"
            class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            @click.self="selectedTask = null"
          >
            <div
              class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div class="p-6">
                <div class="flex items-start justify-between mb-4">
                  <h3 class="text-2xl font-bold text-slate-800">
                    {{ selectedTask.title }}
                  </h3>
                  <button
                    @click="selectedTask = null"
                    class="text-slate-500 hover:text-slate-700 text-2xl"
                  >
                    &times;
                  </button>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center gap-4 flex-wrap">
                    <div class="flex items-center gap-2">
                      <span class="text-sm text-slate-600">Priority:</span>
                      <select
                        v-model="selectedTask.priority"
                        @change="
                          updateTaskPriority(
                            selectedTask.id,
                            selectedTask.priority
                          )
                        "
                        class="px-3 py-1 rounded-full text-sm font-medium border-0 focus:ring-2"
                        :class="priorityColors[selectedTask.priority]"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-slate-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {{ formatDate(selectedTask.lastModified) }}
                    </div>
                  </div>

                  <div
                    class="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200"
                  >
                    <div class="flex items-center gap-2 mb-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="text-purple-600"
                      >
                        <path
                          d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"
                        />
                      </svg>
                      <span class="font-semibold text-slate-800"
                        >AI Analysis</span
                      >
                    </div>
                    <p class="text-slate-700 whitespace-pre-wrap">
                      {{ selectedTask.aiAnalysis || "No analysis yet" }}
                    </p>
                  </div>

                  <button
                    @click="getTaskInsights(selectedTask)"
                    :disabled="
                      selectedTask.aiAnalysis === 'Loading insights...'
                    "
                    class="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50"
                  >
                    {{
                      selectedTask.aiAnalysis === "Loading insights..."
                        ? "Analyzing..."
                        : "Get AI Insights"
                    }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Task Columns -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="column in columns"
              :key="column.id"
              class="flex flex-col"
            >
              <div
                :class="[
                  column.color,
                  'rounded-t-lg p-4 border-b-4',
                  getColumnBorder(column.id),
                ]"
              >
                <div class="flex items-center justify-between">
                  <h3 class="font-bold text-slate-800">{{ column.title }}</h3>
                  <div class="flex items-center gap-2">
                    <span
                      class="bg-white px-2 py-1 rounded text-sm font-semibold text-slate-600"
                    >
                      {{ getTasksByColumn(column.id).length }}
                    </span>
                    <button
                      @click="addTask(column.id)"
                      class="bg-white p-1 rounded hover:bg-slate-50 transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="text-slate-600"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Drop Zone -->
              <div
                @dragover.prevent
                @drop="handleDrop($event, column.id)"
                class="bg-white rounded-b-lg p-4 flex-1 min-h-[500px] space-y-3"
              >
                <!-- New Task Input -->
                <div
                  v-if="newTaskColumn === column.id"
                  class="bg-slate-50 rounded-lg p-3 border-2 border-dashed border-slate-300"
                >
                  <input
                    v-model="newTaskTitle"
                    @keyup.enter="createTask"
                    @keyup.esc="newTaskColumn = null"
                    placeholder="Enter task title..."
                    class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                    autofocus
                  />
                  <div class="flex gap-2">
                    <button
                      @click="createTask"
                      class="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                    >
                      Add
                    </button>
                    <button
                      @click="
                        newTaskColumn = null;
                        newTaskTitle = '';
                      "
                      class="px-3 py-1 bg-slate-200 text-slate-700 rounded hover:bg-slate-300 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>

                <!-- Tasks -->
                <div
                  v-for="task in getTasksByColumn(column.id)"
                  :key="task.id"
                  draggable="true"
                  @dragstart="handleDragStart($event, task)"
                  @click="selectedTask = { ...task }"
                  class="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-move"
                >
                  <div class="flex items-start justify-between mb-2">
                    <div class="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="text-slate-400"
                      >
                        <circle cx="9" cy="5" r="1" />
                        <circle cx="9" cy="12" r="1" />
                        <circle cx="9" cy="19" r="1" />
                        <circle cx="15" cy="5" r="1" />
                        <circle cx="15" cy="12" r="1" />
                        <circle cx="15" cy="19" r="1" />
                      </svg>
                    </div>
                    <button
                      @click.stop="deleteTask(task.id)"
                      class="text-red-400 hover:text-red-600"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path
                          d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                        />
                      </svg>
                    </button>
                  </div>

                  <h4 class="font-semibold text-slate-800 mb-3">
                    {{ task.title }}
                  </h4>

                  <div class="flex items-center justify-between">
                    <span
                      :class="[
                        'px-2 py-1 rounded-full text-xs font-medium',
                        priorityColors[task.priority],
                      ]"
                    >
                      {{ task.priority }}
                    </span>
                    <div class="flex items-center gap-2 text-xs text-slate-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {{ formatDate(task.lastModified) }}
                    </div>
                  </div>

                  <div
                    class="mt-2 text-xs text-slate-600 flex items-center gap-1"
                  >
                    <div
                      class="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold"
                    >
                      {{ task.assignee[0] }}
                    </div>
                    {{ task.assignee }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// Columns
const columns = ref([
  { id: "todo", title: "To Do", color: "bg-slate-100" },
  { id: "inprogress", title: "In Progress", color: "bg-blue-100" },
  { id: "review", title: "Review", color: "bg-purple-100" },
  { id: "done", title: "Done", color: "bg-green-100" },
]);

// Tasks
const tasks = ref([]);

// Drag state
const draggedTask = ref(null);

// Users
const activeUsers = ref(["You", "Sarah", "Mike"]);

// New Task UI
const newTaskColumn = ref(null);
const newTaskTitle = ref("");

// AI
const aiSuggestions = ref([]);
const showAiPanel = ref(false);
const aiLoading = ref(false);

// Task modal
const selectedTask = ref(null);

// App loading
const isLoading = ref(false);

// Priority colors (static, no need for ref)
const priorityColors = {
  low: "bg-green-200 text-green-800",
  medium: "bg-yellow-200 text-yellow-800",
  high: "bg-red-200 text-red-800",
};

// Example computed (optional)
const taskCount = computed(() => tasks.value.length);

// ───────────────────────────────
// LOAD / SAVE
// ───────────────────────────────
async function loadTasks() {
  try {
    const result = await window.storage.get("taskboard-tasks");
    if (result && result.value) tasks.value = JSON.parse(result.value);
  } catch (error) {
    console.log("No existing tasks found, starting fresh");
  } finally {
    isLoading.value = false;
  }
}

async function saveTasks() {
  try {
    await window.storage.set("taskboard-tasks", JSON.stringify(tasks.value));
  } catch (e) {
    console.error("Failed to save tasks:", e);
  }
}

// ───────────────────────────────
// DRAG & DROP
// ───────────────────────────────
function handleDragStart(e, task) {
  draggedTask.value = task;
  e.dataTransfer.effectAllowed = "move";
}

function handleDrop(e, columnId) {
  e.preventDefault();
  if (!draggedTask.value) return;

  const index = tasks.value.findIndex((t) => t.id === draggedTask.value.id);
  if (index !== -1) {
    tasks.value[index].status = columnId;
    tasks.value[index].lastModified = new Date().toISOString();
    saveTasks();
  }

  draggedTask.value = null;
}

// ───────────────────────────────
// TASK CREATION / DELETE
// ───────────────────────────────
function addTask(columnId) {
  newTaskColumn.value = columnId;
  newTaskTitle.value = "";
}

function createTask() {
  if (!newTaskTitle.value.trim()) return;

  const newTask = {
    id: Date.now().toString(),
    title: newTaskTitle.value,
    status: newTaskColumn.value,
    priority: "medium",
    assignee: "You",
    created: new Date().toISOString(),
    lastModified: new Date().toISOString(),
    description: "",
  };

  tasks.value.push(newTask);
  saveTasks();

  newTaskTitle.value = "";
  newTaskColumn.value = null;
}

function deleteTask(id) {
  tasks.value = tasks.value.filter((t) => t.id !== id);
  saveTasks();

  if (selectedTask.value?.id === id) {
    selectedTask.value = null;
  }
}

function updateTaskPriority(id, priority) {
  const task = tasks.value.find((t) => t.id === id);
  if (!task) return;

  task.priority = priority;
  task.lastModified = new Date().toISOString();
  saveTasks();
}

// ───────────────────────────────
// AI SUGGESTIONS
// ───────────────────────────────
async function getAISuggestions() {
  aiLoading.value = true;
  showAiPanel.value = true;

  try {
    const summary = tasks.value
      .map((t) => `${t.title} (${t.status}, ${t.priority} priority)`)
      .join("; ");

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: `Analyze: ${summary}. Return JSON only.`,
          },
        ],
      }),
    });

    const data = await response.json();
    const text = data.content.find((c) => c.type === "text")?.text || "";
    const clean = text.replace(/```json|```/g, "").trim();

    aiSuggestions.value = JSON.parse(clean);
  } catch (e) {
    aiSuggestions.value = [
      { type: "insight", suggestion: "Focus on high-priority tasks first." },
    ];
  } finally {
    aiLoading.value = false;
  }
}

async function getTaskInsights(task) {
  selectedTask.value = { ...task, aiAnalysis: "Loading..." };

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: `Analyze: ${task.title}.`,
          },
        ],
      }),
    });

    const data = await response.json();
    const text = data.content.find((c) => c.type === "text")?.text;
    selectedTask.value = { ...task, aiAnalysis: text };
  } catch {
    selectedTask.value = { ...task, aiAnalysis: "Unable to load insights." };
  }
}

// ───────────────────────────────
// HELPERS
// ───────────────────────────────
const getTasksByColumn = (col) => tasks.value.filter((t) => t.status === col);

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const diff = (Date.now() - date) / 60000;
  if (diff < 1) return "just now";
  if (diff < 60) return `${Math.floor(diff)}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return `${Math.floor(diff / 1440)}d ago`;
};

const getColumnBorder = (id) =>
  ({
    todo: "border-slate-400",
    inprogress: "border-blue-500",
    review: "border-purple-500",
    done: "border-green-500",
  }[id] || "border-slate-400");

const getSuggestionBg = (type) =>
  ({
    priority: "bg-red-100",
    blocker: "bg-yellow-100",
    optimization: "bg-blue-100",
    insight: "bg-green-100",
  }[type] || "bg-slate-100");

const getSuggestionColor = (type) =>
  ({
    priority: "text-red-600",
    blocker: "text-yellow-600",
    optimization: "text-blue-600",
    insight: "text-green-600",
  }[type] || "text-slate-600");

// ───────────────────────────────
</script>

<style></style>
