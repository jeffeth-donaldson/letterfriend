<script lang="ts">
    import { onMount } from "svelte";
    import type { KeyData } from "../types/keyboard";

    let { character, sound, on_click, is_locked }: KeyData = $props(); 

    let audio: HTMLAudioElement;

    onMount(() => {
        audio = new Audio(sound);
    });
</script>


<button class={"key" + (is_locked ? " locked" : "")} onclick={() => {
    if (is_locked) return; // Prevent interaction if locked
    if (audio) {
        audio.currentTime = 0; // Reset to start
        audio.play().catch((error) => {
            console.error("Error playing audio:", error);
        });
    }
    on_click(character);
}} aria-disabled={is_locked}>
    {character}
</button>

<style>
    .key {
        width: 9vw;
        height: 9vw;
        font-size: clamp(1rem, 5vw, 10rem);
        font-family: 'Nerko One', 'Comic Sans MS', 'Comic Sans', sans-serif;
        border-radius: 1rem;
        background-color: var(--button-color);
        color: var(--font-color-negative);
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .key:hover {
        background-color: var(--button-hover-color);
        color: var(--font-color-negative);
        box-shadow: none;
    }
    .key.locked {
        background-color: var(--bg-2);
        color: var(--font-color);
        cursor: not-allowed;
        box-shadow: none;
    }
</style>