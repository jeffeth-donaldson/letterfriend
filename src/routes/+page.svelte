<script lang="ts">
    const pages: [string, string][] = [
        ["Speller", "/speller"],
        ["Colors & Numbers", "/colors-numbers"]
    ]
</script>

<div class="icon-grid">
    {#each Array.from(pages) as [label, link]}
        <a href={link}>{label}</a>
    {/each}
</div>

<style>
    .icon-grid {
        display: flex;
        flex-wrap: wrap;
    }

    .icon-grid a {
        text-decoration: none;
        background-color: var(--button-color);
        color: var(--font-color-negative);
        font-size: x-large;
        cursor: pointer;
        border-radius: 15px;
        box-shadow: 1rem;
        padding: 1rem;
        margin: 1rem;
    }
    .icon-grid a:hover {
        background-color: var(--button-hover-color);
        box-shadow: 1.5rem;
    }
</style>