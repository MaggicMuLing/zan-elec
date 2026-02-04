<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-2xl mx-auto">
        <!-- 标题 -->
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold text-gray-800 mb-2">剪切板管理工具</h1>
          <p class="text-gray-600">获取和管理你的剪切板内容</p>
        </div>

        <!-- 主卡片 -->
        <div class="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <!-- 获取文本按钮 -->
          <div class="space-y-2">
            <button
              @click="getClipboardText"
              :disabled="loading"
              class="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 disabled:cursor-not-allowed"
            >
              {{ loading ? '加载中...' : '📋 获取剪切板文本' }}
            </button>
          </div>

          <!-- 获取图片按钮 -->
          <div class="space-y-2">
            <button
              @click="getClipboardImage"
              :disabled="loading"
              class="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 disabled:cursor-not-allowed"
            >
              {{ loading ? '加载中...' : '🖼️ 获取剪切板图片' }}
            </button>
          </div>

          <!-- 错误提示 -->
          <div
            v-if="error"
            class="bg-red-50 border-l-4 border-red-500 p-4 rounded"
          >
            <p class="text-red-700 font-semibold">错误</p>
            <p class="text-red-600 text-sm">{{ error }}</p>
          </div>

          <!-- 文本内容显示 -->
          <div v-if="clipboardText" class="space-y-2">
            <label class="block text-sm font-semibold text-gray-700">剪切板文本内容：</label>
            <div class="bg-gray-50 border border-gray-300 rounded-lg p-4 max-h-64 overflow-y-auto">
              <p class="text-gray-800 whitespace-pre-wrap break-words">{{ clipboardText }}</p>
            </div>
            <button
              @click="copyToClipboard(clipboardText)"
              class="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition"
            >
              复制内容
            </button>
          </div>

          <!-- 图片内容显示 -->
          <div v-if="clipboardImage" class="space-y-2">
            <label class="block text-sm font-semibold text-gray-700">剪切板图片内容：</label>
            <div class="bg-gray-50 border border-gray-300 rounded-lg p-4 max-h-96 overflow-y-auto flex justify-center">
              <img :src="`data:image/png;base64,${clipboardImage}`" alt="剪切板图片" class="max-w-full max-h-80 rounded" />
            </div>
          </div>

          <!-- 清除按钮 -->
          <div class="flex gap-2">
            <button
              v-if="clipboardText || clipboardImage"
              @click="clearContent"
              class="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-4 rounded transition"
            >
              清除
            </button>
          </div>
        </div>

        <!-- 说明 -->
        <div class="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p class="text-blue-800 text-sm">
            <span class="font-semibold">💡 提示：</span>
            点击上面的按钮来获取你当前剪切板中的内容。支持文本和图片格式。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const clipboardText = ref<string>('')
const clipboardImage = ref<string>('')
const loading = ref(false)
const error = ref<string>('')

async function getClipboardText() {
  loading.value = true
  error.value = ''
  clipboardImage.value = ''

  try {
    const result = await window.clipboardAPI.getClipboardText()
    if (result.success && result.data) {
      clipboardText.value = result.data
    } else {
      error.value = result.error || '无法获取剪切板内容'
      clipboardText.value = ''
    }
  } catch (err) {
    error.value = String(err)
  } finally {
    loading.value = false
  }
}

async function getClipboardImage() {
  loading.value = true
  error.value = ''
  clipboardText.value = ''

  try {
    const result = await window.clipboardAPI.getClipboardImage()
    if (result.success && result.data) {
      clipboardImage.value = result.data
    } else {
      error.value = result.error || '无法获取剪切板图片'
      clipboardImage.value = ''
    }
  } catch (err) {
    error.value = String(err)
  } finally {
    loading.value = false
  }
}

async function copyToClipboard(text: string) {
  try {
    const result = await window.clipboardAPI.setClipboardText(text)
    if (result.success) {
      error.value = ''
    } else {
      error.value = result.error || '复制失败'
    }
  } catch (err) {
    error.value = String(err)
  }
}

function clearContent() {
  clipboardText.value = ''
  clipboardImage.value = ''
  error.value = ''
}
</script>
