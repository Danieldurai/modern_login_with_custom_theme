<template>
  <div id="login">
    <!-- Left Side - Brand -->
    <div class="brand-side">
      <div class="brand-overlay"></div>
      <div class="brand-gradient"></div>

      <div class="brand-content">
        <div class="brand-logo">
          <div class="logo-icon">
            <svg class="icon" style="color: white">
              <path
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          </div>
          <h1 class="brand-title">TaskFlow AI</h1>
        </div>

        <h2 class="brand-heading">
          Real-Time Collaborative Task Board with AI Assistance
        </h2>

        <p class="brand-description">
          Elevate your team's productivity with intelligent task management,
          seamless collaboration, and AI-powered insights.
        </p>

        <div class="features">
          <div class="feature-item">
            <div class="feature-icon">
              <LayoutDashboard color="white"></LayoutDashboard>
            </div>
            <div class="feature-content">
              <h3>Smart Task Organization</h3>
              <p>AI-powered categorization and priority suggestions</p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <Users color="white"></Users>
            </div>
            <div class="feature-content">
              <h3>Real-Time Collaboration</h3>
              <p>
                Work together seamlessly with live updates and notifications
              </p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <Zap color="white"></Zap>
            </div>
            <div class="feature-content">
              <h3>AI-Powered Insights</h3>
              <p>Get intelligent recommendations to optimize your workflow</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Side - Auth Form -->
    <div class="auth-side">
      <div class="auth-container">
        <!-- Mobile Brand -->
        <div class="mobile-brand">
          <div class="mobile-logo-icon">
            <svg class="icon-sm" style="color: white">
              <path
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          </div>
          <h1 class="mobile-brand-title">TaskFlow AI</h1>
        </div>

        <!-- Glass Card -->
        <div class="glass-card">
          <div class="form-header">
            <h2>{{ isSignIn ? "Welcome" : "Create Account" }}</h2>
            <p>
              {{
                isSignIn
                  ? "Sign in to continue"
                  : "Start your journey with TaskFlow AI"
              }}
            </p>
          </div>

          <form @submit.prevent="handleSubmit">
            <div v-if="!isSignIn" class="form-group">
              <label class="form-label">Full Name</label>
              <input
                type="text"
                v-model="formData.name"
                class="form-input"
                placeholder="John Doe"
                :required="!isSignIn"
              />
            </div>

            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input
                type="email"
                v-model="formData.email"
                class="form-input"
                placeholder="you@example.com"
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label">Password</label>
              <input
                type="password"
                v-model="formData.password"
                class="form-input"
                placeholder="••••••••"
                required
              />
              <div v-if="isSignIn" class="forgot-password">
                <a href="#" class="forgot-link">Forgot password?</a>
              </div>
            </div>

            <div v-if="!isSignIn" class="form-group">
              <label class="form-label">Confirm Password</label>
              <input
                type="password"
                v-model="formData.confirmPassword"
                class="form-input"
                placeholder="••••••••"
                :required="!isSignIn"
              />
            </div>

            <button type="submit" class="submit-btn">
              {{ isSignIn ? "Sign In" : "Create Account" }}
            </button>
          </form>

          <div class="divider">
            <div class="divider-line"></div>
            <span class="divider-text">or</span>
            <div class="divider-line"></div>
          </div>

          <div class="toggle-auth">
            <span v-if="isSignIn">
              Don't have an account?
              <a class="toggle-link" @click="isSignIn = false">Sign up</a>
            </span>
            <span v-else>
              Already have an account?
              <a class="toggle-link" @click="isSignIn = true">Sign in</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { LayoutDashboard } from "lucide-vue-next";
import { Users } from "lucide-vue-next";
import { Zap } from "lucide-vue-next";

const isSignIn = ref(true);
const formData = ref({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

function handleSubmit() {
  console.log("Form submitted:", this.formData);
  // Handle authentication logic here
  alert(this.isSignIn ? "Signing in..." : "Creating account...");
}
</script>

<style scoped>
#login {
  display: flex;
  width: 100%;
}

/* Left Side - Brand */
.brand-side {
  display: none;
  width: 50%;
  background: linear-gradient(
    135deg,
    var(--primary-gradient-bg) 0%,
    var(--secondary-gradient-bg) 50%,
    var(--accent-gradient-bg) 100%
  );
  padding: 3rem;
  position: relative;
  overflow: hidden;
}

@media (min-width: 1024px) {
  .brand-side {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}

.brand-overlay {
  position: absolute;
  inset: 0;
  background: var(--bg-overlay);
}

.brand-gradient {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
      circle at 20% 50%,
      var(--brand-overlay) 0%,
      transparent 50%
    ),
    radial-gradient(circle at 80% 80%, var(--brand-overlay) 0%, transparent 50%);
}

.brand-content {
  position: relative;
  z-index: 10;
  max-width: 32rem;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.logo-icon {
  width: 3rem;
  height: 3rem;
  background: var(--glass-icon-bg);
  backdrop-filter: blur(12px);
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-icon-border);
}

.brand-title {
  font-size: 1.875rem;
  font-weight: bold;
  color: var(--brand-text);
}

.brand-heading {
  font-size: 2.25rem;
  font-weight: bold;
  color: var(--brand-text);
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.brand-description {
  color: var(--brand-text-secondary);
  font-size: 1.125rem;
  margin-bottom: 3rem;
}

.features {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.feature-icon {
  width: 2.5rem;
  height: 2.5rem;
  background: var(--glass-icon-bg);
  backdrop-filter: blur(12px);
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid var(--glass-icon-border);
}

.feature-content h3 {
  color: var(--brand-text);
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.feature-content p {
  color: var(--brand-text-tertiary);
  font-size: 0.875rem;
}

/* Right Side - Auth Form */
.auth-side {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: var(--bg-primary);
}

@media (min-width: 1024px) {
  .auth-side {
    width: 50%;
  }
}

.auth-container {
  width: 100%;
  max-width: 28rem;
}

.mobile-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
  justify-content: center;
}

@media (min-width: 1024px) {
  .mobile-brand {
    display: none;
  }
}

.mobile-logo-icon {
  width: 2.5rem;
  height: 2.5rem;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-brand-title {
  font-size: 1.5rem;
  font-weight: bold;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Glass Card */
.glass-card {
  background: var(--bg-glass);
  backdrop-filter: blur(16px);
  border-radius: 1rem;
  box-shadow: var(--shadow-default);
  border: 1px solid var(--border-glass);
  padding: 2rem;
}

.form-header {
  margin-bottom: 2rem;
}

.form-header h2 {
  font-size: 1.875rem;
  font-weight: bold;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.form-header p {
  color: var(--text-tertiary);
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}

.form-input {
  padding: 0.75rem 1rem;
  background: var(--bg-glass-strong);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-primary);
  border-radius: 0.5rem;
  font-size: 1rem;
  color: var(--text-primary);
  transition: all 0.2s;
}

.form-input:focus {
  outline: none;
  ring: 2px;
  ring-color: var(--primary);
  border-color: transparent;
  box-shadow: 0 0 0 2px var(--primary);
}

.form-input::placeholder {
  color: var(--text-tertiary);
}

.forgot-password {
  text-align: right;
  margin-top: 0.5rem;
}

.forgot-link {
  font-size: 0.875rem;
  color: var(--primary);
  text-decoration: none;
  transition: color 0.2s;
}

.forgot-link:hover {
  color: var(--primary-dark);
}

.submit-btn {
  width: 100%;
  padding: 0.75rem 1rem;
  background: linear-gradient(
    135deg,
    var(--primary-btn-spl),
    var(--secondary-btn-spl)
  );
  color: var(--brand-text);
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-top: 1.5rem;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1.5rem 0;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: var(--border-primary);
}

.divider-text {
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.toggle-auth {
  text-align: center;
  margin-top: 1.5rem;
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.toggle-link {
  color: var(--primary);
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
}

.toggle-link:hover {
  color: var(--primary-dark);
}

/* Icons */
.icon {
  width: 1.5rem;
  height: 1.5rem;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.icon-sm {
  width: 1.25rem;
  height: 1.25rem;
}
</style>
