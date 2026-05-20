<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Project } from '@/types'

interface Props {
  project: Project
}

const { project } = defineProps<Props>()

const videoRef   = ref<HTMLVideoElement | null>(null)
const gifRef     = ref<HTMLImageElement | null>(null)
const canvasRef  = ref<HTMLCanvasElement | null>(null)
const isHovering = ref(false)

const hasLink = Boolean(project.link)
const isVideo = project.mediaType === 'video'
const isGif   = project.mediaType === 'gif'
const isImage = !isVideo && !isGif

// Captura o primeiro frame do GIF no canvas.
// Canvas é a única API nativa para "pausar" um GIF sem arquivo extra.
function captureGifFrame(): void {
  const img    = gifRef.value
  const canvas = canvasRef.value
  if (!img || !canvas) return
  canvas.width  = img.naturalWidth  || img.width  || 480
  canvas.height = img.naturalHeight || img.height || 270
  const ctx = canvas.getContext('2d')
  ctx?.drawImage(img, 0, 0, canvas.width, canvas.height)
}

onMounted(() => {
  if (isGif && gifRef.value?.complete) captureGifFrame()
})

function onMouseEnter(): void {
  isHovering.value = true
  videoRef.value?.play()
}

function onMouseLeave(): void {
  isHovering.value = false
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.currentTime = 0
  }
}
</script>

<template>
  <article
    class="project-card"
    :aria-label="`Projeto: ${project.title}`"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
  >
    <div class="project-card__thumbnail" aria-hidden="true">

      <video
        v-if="isVideo && project.thumbnail"
        ref="videoRef"
        class="project-card__media"
        :src="project.thumbnail"
        muted loop playsinline preload="metadata"
      />

      <template v-else-if="isGif && project.thumbnail">
        <!-- Canvas: frame congelado visível em repouso -->
        <canvas
          ref="canvasRef"
          class="project-card__media project-card__gif-layer"
          :class="{ 'is-hidden': isHovering }"
        />
        <!-- Img: oculta em repouso, animada no hover -->
        <img
          ref="gifRef"
          class="project-card__media project-card__gif-layer project-card__gif-img"
          :class="{ 'is-visible': isHovering }"
          :src="project.thumbnail"
          :alt="`Preview animado do projeto ${project.title}`"
          loading="lazy"
          @load="captureGifFrame"
        />
      </template>

      <img
        v-else-if="isImage && project.thumbnail"
        class="project-card__media project-card__media--image"
        :src="project.thumbnail"
        :alt="`Preview do projeto ${project.title}`"
        loading="lazy"
      />

      <div v-else class="project-card__placeholder">IMAGEM / VÍDEO</div>
    </div>

    <div class="project-card__body">
      <div class="project-card__meta">
        <span class="project-card__badge">{{ project.category }}</span>
      </div>
      <h3 class="project-card__title">{{ project.title }}</h3>
      <p class="project-card__description">{{ project.description }}</p>
      <div class="project-card__techs" aria-label="Tecnologias utilizadas">
        <span v-for="tech in project.techs" :key="tech" class="project-card__tech">
          {{ tech }}
        </span>
      </div>
      <div class="project-card__footer">
        <a
          v-if="hasLink"
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="project-card__link"
          :aria-label="`Acessar projeto ${project.title} (abre em nova aba)`"
        >
          ACESSE AQUI →
        </a>
        <span v-else class="project-card__link project-card__link--disabled" aria-hidden="true">
          EM BREVE →
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  border: var(--border-width) solid var(--border);
  background-color: var(--bg-surface);
  display: flex;
  flex-direction: column;
  transition: transform var(--transition-base), box-shadow var(--transition-base), border-color var(--transition-fast);
  box-shadow: 4px 4px 0 var(--border);
}
.project-card:hover {
  transform: translateY(-4px) translateX(-2px);
  box-shadow: 6px 8px 0 var(--border), 0 0 0 1px var(--color-accent);
  border-color: var(--color-accent);
}

.project-card__thumbnail {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-bottom: var(--border-width) solid var(--border);
  background-color: var(--bg-primary);
}

.project-card__media {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.project-card__media--image { transition: transform 0.4s ease; }
.project-card:hover .project-card__media--image { transform: scale(1.03); }

/* GIF: canvas e img sobrepostos via absolute */
.project-card__gif-layer {
  position: absolute;
  inset: 0;
  transition: opacity 0.15s ease;
}

/* Canvas: visível por padrão */
.project-card__gif-layer:not(.project-card__gif-img)       { opacity: 1; z-index: 1; }
.project-card__gif-layer:not(.project-card__gif-img).is-hidden { opacity: 0; z-index: 0; }

/* Img: invisível por padrão, aparece no hover */
.project-card__gif-img            { opacity: 0; z-index: 0; }
.project-card__gif-img.is-visible { opacity: 1; z-index: 1; }

.project-card__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.project-card__body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
}

.project-card__meta { display: flex; align-items: center; }

.project-card__badge {
  background-color: var(--color-accent);
  color: var(--accent-text);
  padding: 2px 8px;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border: 1px solid var(--border);
  transition: background-color var(--transition-base), color var(--transition-base);
}

.project-card__title {
  font-size: 1.05rem;
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1.2;
}

.project-card__description {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text-secondary);
  flex: 1;
}

.project-card__techs { display: flex; flex-wrap: wrap; gap: 0.3rem; }

.project-card__tech {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  padding: 2px 6px;
  border: 1px solid var(--border);
  color: var(--text-secondary);
  background-color: var(--bg-primary);
}

.project-card__footer {
  min-height: 1.5rem;
  display: flex;
  align-items: center;
}

.project-card__link {
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-decoration: none;
  width: fit-content;
}

a.project-card__link { color: var(--color-accent); transition: opacity var(--transition-fast); }
a.project-card__link:hover { text-decoration: underline; text-underline-offset: 3px; }

.project-card__link--disabled {
  color: var(--text-secondary);
  opacity: 0.45;
  cursor: default;
  font-style: italic;
}
</style>