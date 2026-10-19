<script lang="ts">
    interface Props {
        emoji: string | null;
        count?: number;
    }

    let { emoji, count = 30 }: Props = $props();

    interface ConfettiParticle {
        id: number;
        emoji: string;
        left: number;       // Horizontal position (0 - 100vw)
        size: number;       // Font size (rem)
        duration: number;   // Fall duration (seconds)
        delay: number;      // Start delay (seconds)
        rotation: number;   // Spin angle (degrees)
    }

    // Reactively generate particles whenever a valid emoji is passed in
    let particles = $derived.by(() => {
        if (!emoji) return [];

        const list: ConfettiParticle[] = [];
        for (let i = 0; i < count; i++) {
            list.push({
                id: Math.random(),
                emoji,
                left: Math.random() * 95,          // Spread across screen width
                size: 1.8 + Math.random() * 1.5,   // Varied sizes (1.8rem - 3.3rem)
                duration: 1.5 + Math.random() * 1, // Fall speed (1.5s - 2.5s)
                delay: Math.random() * 0.4,        // Staggered fall start times
                rotation: (Math.random() - 0.5) * 360
            });
        }
        return list;
    });
</script>

{#if emoji}
    <div class="confetti-container" aria-hidden="true">
        {#each particles as particle (particle.id)}
            <span 
                class="emoji-particle"
                style="
                    left: {particle.left}vw;
                    font-size: {particle.size}rem;
                    animation-duration: {particle.duration}s;
                    animation-delay: {particle.delay}s;
                    --target-rotation: {particle.rotation}deg;
                "
            >
                {particle.emoji}
            </span>
        {/each}
    </div>
{/if}

<style>
    .confetti-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        overflow: hidden;
        z-index: 999;
    }

    .emoji-particle {
        position: absolute;
        top: -10vh;
        animation: fall linear forwards;
        will-change: transform;
    }

    @keyframes fall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        80% {
            opacity: 1;
        }
        100% {
            transform: translateY(115vh) rotate(var(--target-rotation, 180deg));
            opacity: 0;
        }
    }
</style>