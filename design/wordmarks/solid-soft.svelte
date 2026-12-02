<!-- wordmark: solid-soft -->
<script lang="ts">
 let { small = false } = $props();
</script>

<!-- Solid square letters with softened corners. -->
<svg class="wordmark" class:small height={small ? 15 : 18} viewBox="-0.8 -0.8 101.6 21.6" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill-rule="evenodd" aria-hidden="true">
 <path d="M0 0H17V20H0ZM4 4V16H13V4Z"/>
 <path d="M21 0H38V4H25V16H38V20H21Z"/>
 <path d="M42 0H58V4H46V8H56V12H46V16H58V20H42Z"/>
 <path d="M62 20V0H79V20H75V13H66V20ZM66 4V9H75V4Z"/>
 <path d="M83 20V0H87L96 12V0H100V20H96L87 8V20Z"/>
</svg>
