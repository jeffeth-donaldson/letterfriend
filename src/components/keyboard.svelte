<script lang="ts">
    import Key from "../components/key.svelte";
    const keyboard: string[][] = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
    ]
    const soundPath = '/sounds/';
    const soundExtension = '.mp3';
    interface Props {
        onKeyPress: (character: string) => void;
        isLocked: boolean;
    }
    let { onKeyPress, isLocked }: Props = $props();

</script>

<div class="keyboard">
    {#each keyboard as row}
        <div class="keyboard-row">
            {#each row as key}
                <Key character={key} sound={`${soundPath}${key.toLowerCase()}${soundExtension}`} on_click={onKeyPress} is_locked={isLocked}/>
            {/each}
        </div>
    {/each}
</div>

<style>
    .keyboard {
        display:flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        width: 100vw;
    }
    .keyboard-row {
        display: flex;
        gap: 0.5rem;
        width: 100%;
        justify-content: center;
    }
</style>