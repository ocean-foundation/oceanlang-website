<!-- wordmark: slant-block -->
<script lang="ts">
 let { small = false } = $props();
</script>

<!-- Wide `ocean -v` solid block letters with a forward 10-degree italic shear. -->
<svg class="wordmark" class:small height={small ? 15 : 18} viewBox="0 0 145 26" fill="currentColor" fill-rule="evenodd" aria-hidden="true">
 <g transform="translate(4.6 0) skewX(-10)">
  <path d="M0 0H26V26H0ZM8 7V19H18V7Z"/>
  <path d="M28.5 0H54.5V7H36.5V19H54.5V26H28.5Z"/>
  <path d="M57 0H83V6H65V10H78.5V16H65V20H83V26H57Z"/>
  <path d="M85.5 26V0H111.5V26H103.5V18.5H93.5V26ZM93.5 6.5V12.5H103.5V6.5Z"/>
  <path d="M114 26V0H122L132 15V0H140V26H132L122 11V26Z"/>
 </g>
</svg>
