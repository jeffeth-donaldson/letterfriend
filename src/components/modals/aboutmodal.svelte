<script lang="ts">
    import BaseModal from './basemodal.svelte';

    export let open:Boolean = false;
</script>

<BaseModal bind:showModal={open}>
    {#snippet header()}
        <h2>About Letter Friend</h2>
    {/snippet}
    <p>
        Letter Friend is an open-source web application that teaches children letters and three letter words. 
        It is inspired by the classic "Speak and Spell" toy from the 1980s, which was designed to help children learn to spell and pronounce words.
    </p>
</BaseModal>

<style>
    a {
        color: var(--link-color);
    }
    a:visited {
        color: var(--visited-link-color); /* Use a custom variable or fallback color */
    }
</style>