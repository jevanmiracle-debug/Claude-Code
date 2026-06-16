<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
    <nav class="bg-white shadow-sm border-b border-emerald-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
              L
            </div>
            <h1 class="text-xl font-bold text-gray-900">LandscapePro</h1>
          </div>
          <div class="flex items-center gap-4">
            <router-link to="/dashboard" class="text-sm font-medium text-gray-700 hover:text-emerald-600">
              Dashboard
            </router-link>
            <router-link to="/new-analysis" class="text-sm font-medium text-gray-700 hover:text-emerald-600">
              New Analysis
            </router-link>
            <div class="text-sm text-gray-600">Free Tier (3/5 analyses used)</div>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  setup() {
    return {}
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}
</style>
