<!-- wordmark: ascii-duotone -->
<script lang="ts">
 let { small = false } = $props();
</script>

<!-- Hollow `ocean -v` outline filled with a translucent accent tint. -->
<svg class="wordmark" class:small height={small ? 15 : 18} viewBox="-1.5 -1.5 149 29" fill="var(--accent, #79b8ff)" fill-opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="miter" fill-rule="evenodd" aria-hidden="true">
 <path d="M0 0H26V26H0ZM8 7V19H18V7Z"/>
 <path d="M30 0H56V7H38V19H56V26H30Z"/>
 <path d="M60 0H86V6H68V10H81.5V16H68V20H86V26H60Z"/>
 <path d="M90 26V0H116V26H108V18.5H98V26ZM98 6.5V12.5H108V6.5Z"/>
 <path d="M120 26V0H128L138 15V0H146V26H138L128 11V26Z"/>
</svg>
