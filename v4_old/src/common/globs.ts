import { Component } from 'vue'

export const demoGlobs = import.meta.glob<Component>([
  '@/views/**/*.vue'
])
