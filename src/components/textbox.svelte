<script lang="ts">
    interface Props {
        text: string;
        status: 'success' | 'error' | null;
    }

    let { text, status }: Props = $props();
</script>

<!-- Dynamically apply 'success' or 'error' classes based on the prop -->
<div class="textbox" class:success={status === 'success'} class:error={status === 'error'}>
    {text}
</div>

<style>
    .textbox {
        font-family: 'Playpen Sans', sans-serif;
        font-size: clamp(1rem, 9vh, 5rem);
        color: var(--font-color);
        background-color: var(--bg-1);
        padding: 1rem;
        border-radius: 0.5rem;
        width: 80vw;
        height: 9vh;
        border: 5px solid var(--border-color);
        transition: background-color 0.2s ease, border-color 0.2s ease;
        display: flex;
        align-items: center;     /* Centers vertically (Y-axis) */
        justify-content: center; /* Centers horizontally (X-axis) */
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow for depth */
    }

    /* Success styling & animation */
    .success {
        border-color: var(--success-color);
        background-color: var(--success-bg);
    }

    /* Error styling & shake animation */
    .error {
        border-color: var(--error-color);
        background-color: var(--error-bg);
        animation: shake 0.4s ease-in-out;
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-8px); }
        40%, 80% { transform: translateX(8px); }
    }
</style>