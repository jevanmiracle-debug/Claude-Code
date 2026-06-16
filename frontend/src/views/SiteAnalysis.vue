<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="bg-white rounded-lg shadow-md p-8 border-l-4 border-emerald-500">
      <h1 class="text-4xl font-bold text-gray-900 mb-2">Site Analysis</h1>
      <p class="text-gray-600">Comprehensive landscape assessment based on your marked map</p>
    </div>

    <!-- Upload Section -->
    <div v-if="!analysisComplete" class="bg-white rounded-lg shadow-md p-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Upload Your Google Maps Image</h2>

      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Location Name (Optional)</label>
          <input
            v-model="locationName"
            type="text"
            placeholder="e.g., Smith Family Farm - Maine"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        <div class="border-2 border-dashed border-emerald-300 rounded-lg p-8 text-center bg-emerald-50">
          <div v-if="!selectedFile" class="cursor-pointer" @click="$refs.fileInput.click()">
            <svg class="w-12 h-12 mx-auto text-emerald-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            <p class="text-lg font-medium text-gray-900">Click to upload</p>
            <p class="text-sm text-gray-600">or drag and drop your marked Google Maps screenshot</p>
            <p class="text-xs text-gray-500 mt-2">PNG, JPG up to 10MB</p>
          </div>
          <div v-else class="text-center">
            <p class="text-lg font-medium text-gray-900">✓ {{ selectedFile.name }}</p>
            <p class="text-sm text-gray-600">{{ (selectedFile.size / 1024 / 1024).toFixed(2) }}MB</p>
            <button
              @click="selectedFile = null"
              class="mt-4 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700"
            >
              Remove file
            </button>
          </div>
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            hidden
            @change="handleFileSelect"
          />
        </div>

        <div class="flex gap-4">
          <button
            @click="analyzeImage"
            :disabled="!selectedFile || analyzing"
            class="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
          >
            <span v-if="analyzing" class="flex items-center justify-center gap-2">
              <svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Analyzing...
            </span>
            <span v-else>Analyze Image</span>
          </button>
          <button
            @click="reset"
            class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>

    <!-- Analysis Results -->
    <div v-if="analysisComplete && analysis" class="space-y-6">
      <!-- Wind Analysis -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 10h4l2-3h2v3h8V5h2v16h-2v-6h-8v3h-2l-2-3H3v2h2v-2H3z" />
            </svg>
            Wind Analysis
          </h2>
        </div>
        <div class="p-8">
          <div class="grid md:grid-cols-2 gap-8">
            <div class="border-l-4 border-green-500 pl-6">
              <h3 class="text-lg font-bold text-gray-900 mb-3">✓ Good Wind Zones</h3>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Direction:</span> {{ analysis.wind_zones.good_wind.direction }}
              </p>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Coverage:</span> {{ analysis.wind_zones.good_wind.coverage }}
              </p>
              <p class="text-sm text-gray-600">
                <span class="font-medium">Impact:</span> {{ analysis.wind_zones.good_wind.impact }}
              </p>
            </div>
            <div class="border-l-4 border-red-500 pl-6">
              <h3 class="text-lg font-bold text-gray-900 mb-3">✗ Bad Wind Zones</h3>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Direction:</span> {{ analysis.wind_zones.bad_wind.direction }}
              </p>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Coverage:</span> {{ analysis.wind_zones.bad_wind.coverage }}
              </p>
              <p class="text-sm text-gray-600">
                <span class="font-medium">Impact:</span> {{ analysis.wind_zones.bad_wind.impact }}
              </p>
            </div>
          </div>
          <div class="mt-6 pt-6 border-t border-gray-200">
            <h4 class="font-bold text-gray-900 mb-3">Recommendations</h4>
            <ul class="space-y-2">
              <li v-for="(rec, idx) in analysis.wind_zones.recommendations" :key="idx" class="text-sm text-gray-600 flex gap-3">
                <span class="text-emerald-500 font-bold">→</span>
                {{ rec }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Sun Path Analysis -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-yellow-500 to-orange-500 px-8 py-4">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8zm0 18c-3.35 0-6-2.57-6-6.1 0-2.23 1.61-5.1 6-9.01 4.39 3.91 6 6.78 6 9.01 0 3.53-2.65 6.1-6 6.1z" />
            </svg>
            Sun Path Analysis
          </h2>
        </div>
        <div class="p-8">
          <div class="grid md:grid-cols-3 gap-6 mb-8">
            <div class="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
              <h3 class="font-bold text-gray-900 mb-4">Summer</h3>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Sunrise:</span> {{ analysis.sun_path.summer.sunrise_time }}
              </p>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Sunset:</span> {{ analysis.sun_path.summer.sunset_time }}
              </p>
              <p class="text-sm text-gray-600">
                <span class="font-medium">Peak UV:</span> {{ analysis.sun_path.summer.peak_uv }}
              </p>
            </div>
            <div class="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 class="font-bold text-gray-900 mb-4">Winter</h3>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Sunrise:</span> {{ analysis.sun_path.winter.sunrise_time }}
              </p>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Sunset:</span> {{ analysis.sun_path.winter.sunset_time }}
              </p>
              <p class="text-sm text-gray-600">
                <span class="font-medium">Peak Light:</span> {{ analysis.sun_path.winter.peak_light }}
              </p>
            </div>
            <div class="bg-green-50 rounded-lg p-6 border border-green-200">
              <h3 class="font-bold text-gray-900 mb-4">Spring/Fall</h3>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Sunrise:</span> {{ analysis.sun_path.spring_fall.sunrise_time }}
              </p>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Sunset:</span> {{ analysis.sun_path.spring_fall.sunset_time }}
              </p>
              <p class="text-sm text-gray-600">
                <span class="font-medium">Balance:</span> {{ analysis.sun_path.spring_fall.balance }}
              </p>
            </div>
          </div>
          <div class="pt-6 border-t border-gray-200">
            <h4 class="font-bold text-gray-900 mb-3">Plant Placement Recommendations</h4>
            <ul class="space-y-2">
              <li v-for="(rec, idx) in analysis.sun_path.recommendations" :key="idx" class="text-sm text-gray-600 flex gap-3">
                <span class="text-emerald-500 font-bold">→</span>
                {{ rec }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Land Boundaries -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
            </svg>
            Land Boundaries
          </h2>
        </div>
        <div class="p-8">
          <div class="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <p class="text-sm text-gray-600 mb-3">
                <span class="font-bold text-gray-900">Perimeter:</span> {{ analysis.boundaries.perimeter_estimate }}
              </p>
              <p class="text-sm text-gray-600 mb-3">
                <span class="font-bold text-gray-900">Area:</span> {{ analysis.boundaries.area_estimate }}
              </p>
              <p class="text-sm text-gray-600">
                <span class="font-bold text-gray-900">Shape:</span> {{ analysis.boundaries.shape }}
              </p>
            </div>
            <div>
              <h4 class="font-bold text-gray-900 mb-3">Access Points</h4>
              <ul class="space-y-2">
                <li v-for="(ap, idx) in analysis.boundaries.access_points" :key="idx" class="text-sm text-gray-600">
                  <span class="font-medium">{{ ap.location }}:</span> {{ ap.type }} ({{ ap.width }})
                </li>
              </ul>
            </div>
          </div>
          <div class="pt-6 border-t border-gray-200">
            <h4 class="font-bold text-gray-900 mb-4">Boundary Features</h4>
            <div class="space-y-3">
              <div v-for="(bf, idx) in analysis.boundaries.boundary_features" :key="idx" class="bg-gray-50 rounded p-4 text-sm">
                <p class="font-medium text-gray-900">{{ bf.side }} Side</p>
                <p class="text-gray-600 mt-1">{{ bf.feature }}</p>
                <p v-if="bf.height" class="text-gray-600">Height: {{ bf.height }}</p>
                <p v-if="bf.consideration" class="text-amber-600 mt-1">⚠ {{ bf.consideration }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- House Mass & Placement -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-4">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            House Mass & Placement
          </h2>
        </div>
        <div class="p-8">
          <div class="bg-indigo-50 rounded-lg p-6 border border-indigo-200 mb-6">
            <h4 class="font-bold text-gray-900 mb-2">Optimal Placement</h4>
            <p class="text-sm text-gray-600">{{ analysis.house_mass.optimal_placement.location }}</p>
            <p class="text-sm text-gray-600 mt-2 italic text-gray-500">
              Rationale: {{ analysis.house_mass.optimal_placement.rationale }}
            </p>
          </div>
          <div class="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 class="font-bold text-gray-900 mb-3">Footprint Recommendations</h4>
              <ul class="space-y-2 text-sm text-gray-600">
                <li><span class="font-medium">Orientation:</span> {{ analysis.house_mass.footprint_recommendations.orientation }}</li>
                <li><span class="font-medium">Height:</span> {{ analysis.house_mass.footprint_recommendations.height }}</li>
              </ul>
            </div>
            <div>
              <h4 class="font-bold text-gray-900 mb-3">Setback Requirements</h4>
              <ul class="space-y-1 text-sm text-gray-600">
                <li>North: {{ analysis.house_mass.footprint_recommendations.setback.north }}</li>
                <li>South: {{ analysis.house_mass.footprint_recommendations.setback.south }}</li>
                <li>East: {{ analysis.house_mass.footprint_recommendations.setback.east }}</li>
                <li>West: {{ analysis.house_mass.footprint_recommendations.setback.west }}</li>
              </ul>
            </div>
          </div>
          <div class="pt-6 border-t border-gray-200">
            <h4 class="font-bold text-gray-900 mb-3">Environmental Considerations</h4>
            <ul class="space-y-2">
              <li v-for="(ec, idx) in analysis.house_mass.environmental_considerations" :key="idx" class="text-sm text-gray-600 flex gap-3">
                <span class="text-indigo-500 font-bold">→</span>
                {{ ec }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Neighbors & Privacy -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-teal-500 to-cyan-500 px-8 py-4">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            Neighbors & Privacy
          </h2>
        </div>
        <div class="p-8">
          <p class="text-sm text-gray-600 mb-6">
            <span class="font-bold">Total Neighbors Detected:</span> {{ analysis.neighbors.total_neighbors }}
          </p>
          <div class="space-y-4 mb-6">
            <div v-for="(neighbor, idx) in analysis.neighbors.neighbors" :key="idx" class="bg-teal-50 rounded-lg p-6 border border-teal-200">
              <p class="font-bold text-gray-900 mb-2">
                {{ neighbor.direction }} - {{ neighbor.distance }}
              </p>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Type:</span> {{ neighbor.property_type }}
              </p>
              <p class="text-sm text-gray-600 mb-2">
                <span class="font-medium">Visibility:</span> {{ neighbor.visibility }}
              </p>
              <p class="text-sm mb-3">
                <span class="inline-block px-2 py-1 rounded text-xs font-medium"
                  :class="neighbor.privacy_concern === 'Low' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'">
                  Privacy: {{ neighbor.privacy_concern }}
                </span>
              </p>
              <p class="text-sm text-gray-600 italic">{{ neighbor.recommendations }}</p>
            </div>
          </div>
          <div class="pt-6 border-t border-gray-200">
            <h4 class="font-bold text-gray-900 mb-3">Boundary Considerations</h4>
            <ul class="space-y-2">
              <li v-for="(bc, idx) in analysis.neighbors.boundary_considerations" :key="idx" class="text-sm text-gray-600 flex gap-3">
                <span class="text-teal-500 font-bold">→</span>
                {{ bc }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Views Analysis -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-rose-500 to-pink-500 px-8 py-4">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
            Views Analysis
          </h2>
        </div>
        <div class="p-8">
          <div class="space-y-6">
            <div>
              <h4 class="font-bold text-gray-900 mb-3">Primary House Views</h4>
              <div class="bg-rose-50 rounded-lg p-4 border border-rose-200">
                <p class="font-medium text-gray-900">{{ analysis.views.house_views.primary.direction }}</p>
                <p class="text-sm text-gray-600 mt-1">{{ analysis.views.house_views.primary.description }}</p>
                <p class="text-sm text-gray-600 mt-1">
                  <span class="font-medium">Quality:</span> {{ analysis.views.house_views.primary.quality }}
                </p>
                <p class="text-sm text-emerald-600 mt-2">{{ analysis.views.house_views.primary.recommendation }}</p>
              </div>
            </div>
            <div>
              <h4 class="font-bold text-gray-900 mb-3">Garden Views</h4>
              <div class="space-y-3">
                <div v-for="(fp, idx) in analysis.views.garden_views.focal_points" :key="idx" class="bg-pink-50 rounded-lg p-4 border border-pink-200">
                  <p class="font-medium text-gray-900">{{ fp.location }}</p>
                  <p class="text-sm text-gray-600 mt-1">{{ fp.feature }}</p>
                  <p class="text-sm text-emerald-600">{{ fp.potential }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Generated Images Section -->
      <div v-if="generatedImages" class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4">
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
            </svg>
            AI-Generated Site Analysis Diagrams
          </h2>
        </div>
        <div class="p-8 space-y-6">
          <div v-if="generatingImages" class="text-center py-12">
            <svg class="w-12 h-12 animate-spin mx-auto text-indigo-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <p class="text-gray-600 font-medium">Generating AI diagrams...</p>
            <p class="text-sm text-gray-500 mt-2">This may take a moment</p>
          </div>

          <div v-else class="space-y-8">
            <!-- Main Analysis Image -->
            <div v-if="generatedImages.main_analysis" class="border-2 border-indigo-200 rounded-lg overflow-hidden">
              <div class="bg-indigo-100 px-6 py-3">
                <h3 class="font-bold text-gray-900">Comprehensive Site Analysis Diagram</h3>
              </div>
              <div class="p-4">
                <img
                  v-if="generatedImages.main_analysis.image_url"
                  :src="generatedImages.main_analysis.image_url"
                  alt="Main site analysis diagram"
                  class="w-full rounded-lg shadow-md"
                />
                <p v-else class="text-sm text-gray-600">Image generation in progress...</p>
              </div>
            </div>

            <!-- Wind Analysis Image -->
            <div v-if="generatedImages.wind_analysis" class="border-2 border-blue-200 rounded-lg overflow-hidden">
              <div class="bg-blue-100 px-6 py-3">
                <h3 class="font-bold text-gray-900">Wind Pattern Analysis Diagram</h3>
              </div>
              <div class="p-4">
                <img
                  v-if="generatedImages.wind_analysis.image_url"
                  :src="generatedImages.wind_analysis.image_url"
                  alt="Wind analysis diagram"
                  class="w-full rounded-lg shadow-md"
                />
              </div>
            </div>

            <!-- Sun Path Image -->
            <div v-if="generatedImages.sun_path_analysis" class="border-2 border-yellow-200 rounded-lg overflow-hidden">
              <div class="bg-yellow-100 px-6 py-3">
                <h3 class="font-bold text-gray-900">Sun Path Analysis Diagram</h3>
              </div>
              <div class="p-4">
                <img
                  v-if="generatedImages.sun_path_analysis.image_url"
                  :src="generatedImages.sun_path_analysis.image_url"
                  alt="Sun path analysis diagram"
                  class="w-full rounded-lg shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-4 justify-center mt-8">
        <button
          @click="generateImages"
          v-if="!generatedImages"
          :disabled="generatingImages"
          class="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          Generate AI Diagrams
        </button>
        <button
          @click="downloadReport"
          class="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition flex items-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 10l5 5m0 0l5-5" />
          </svg>
          Download PDF Report
        </button>
        <button
          @click="reset"
          class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
        >
          Analyze Another Site
        </button>
      </div>
    </div>

    <!-- Error State -->
    <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-6">
      <p class="text-red-800 font-medium">Error</p>
      <p class="text-red-700 text-sm mt-1">{{ error }}</p>
      <button
        @click="error = null"
        class="mt-4 px-4 py-2 bg-red-100 text-red-800 rounded font-medium hover:bg-red-200"
      >
        Dismiss
      </button>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import axios from 'axios'

export default {
  name: 'SiteAnalysis',
  setup() {
    const selectedFile = ref(null)
    const locationName = ref('')
    const analysis = ref(null)
    const analyzing = ref(false)
    const analysisComplete = ref(false)
    const error = ref(null)
    const generatedImages = ref(null)
    const generatingImages = ref(false)
    const currentAnalysisId = ref(null)

    const handleFileSelect = (e) => {
      selectedFile.value = e.target.files[0]
    }

    const analyzeImage = async () => {
      if (!selectedFile.value) return

      analyzing.value = true
      error.value = null

      try {
        const formData = new FormData()
        formData.append('file', selectedFile.value)
        if (locationName.value) {
          formData.append('location_name', locationName.value)
        }

        const response = await axios.post('/api/analyze', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })

        analysis.value = response.data.analysis
        currentAnalysisId.value = response.data.id
        analysisComplete.value = true
      } catch (err) {
        error.value = err.response?.data?.detail || 'Analysis failed. Please try again.'
      } finally {
        analyzing.value = false
      }
    }

    const generateImages = async () => {
      if (!currentAnalysisId.value) return

      generatingImages.value = true
      error.value = null

      try {
        const response = await axios.post(`/api/analysis/${currentAnalysisId.value}/generate-images`)
        generatedImages.value = response.data.images
      } catch (err) {
        error.value = err.response?.data?.detail || 'Image generation failed. Please try again.'
      } finally {
        generatingImages.value = false
      }
    }

    const reset = () => {
      selectedFile.value = null
      locationName.value = ''
      analysis.value = null
      analysisComplete.value = false
      generatedImages.value = null
      currentAnalysisId.value = null
      error.value = null
    }

    const downloadReport = () => {
      alert('PDF download coming soon! This will generate a comprehensive report with all diagrams.')
    }

    return {
      selectedFile,
      locationName,
      analysis,
      analyzing,
      analysisComplete,
      error,
      generatedImages,
      generatingImages,
      handleFileSelect,
      analyzeImage,
      generateImages,
      reset,
      downloadReport
    }
  }
}
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
