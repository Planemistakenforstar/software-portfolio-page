<script lang="ts">
    import Sun from "lucide-svelte/icons/sun";
    import Moon from "lucide-svelte/icons/moon";
   
    import { Button } from "$lib/components/ui/button/index.js";
    import type { Props as ButtonProps } from "$lib/components/ui/button/index.js";
    import { m } from "$lib/paraglide/messages.js";

    interface Props {
      builders?: ButtonProps['builders'];
    }

    let { builders = [] }: Props = $props();

    function toggleMode() {
      const isDark = document.documentElement.classList.contains('dark');
      const nextMode = isDark ? 'light' : 'dark';
      localStorage.setItem('mode-watcher-mode', nextMode);
      document.documentElement.classList.toggle('dark', nextMode === 'dark');
      document.documentElement.style.colorScheme = nextMode;
    }
  </script>
   
  <Button {builders} on:click={toggleMode} variant='ghost' size="icon" class='rounded-full'>
    <Sun
      class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
    />
    <Moon
      class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
    />
    <span class="sr-only">{m.toggle_theme()}</span>
  </Button>