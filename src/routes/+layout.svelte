<script lang="ts">
  import { goto } from '$app/navigation';
  import '@fortawesome/fontawesome-free/css/all.min.css';
  	import Header from '../components/header.svelte';
  import { page } from '$app/state';
  	let { children } = $props();
	let headerExpanded = $state(true);
    let showBack = $derived(page.url.pathname !== "/")
</script>

<svelte:head>
</svelte:head>

    <button class="toggle-btn" onclick={() => headerExpanded = !headerExpanded} title={headerExpanded ? "Close menu" : "Show menu"}
        >
        {#if headerExpanded}
            <span>&#10005;</span> <!-- X icon -->
        {:else}
            <span>i</span> <!-- info icon -->
        {/if}
    </button>

    {#if showBack}
    <button class="back" onclick={() => goto("/")} aria-label="go back"><i class="fas fa-arrow-left" aria-hidden="true"></i></button>
    {/if}
    
    <div class="page">
	    <Header expanded={headerExpanded}/>
		{@render children?.()}
    </div>

<style>
	.page {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;
        height: 100vh;

        /* Fades from a rich blue/slate at the bottom to a warm soft cream at the top */
        background-image: 
            radial-gradient(rgba(245, 6, 6, 0.863) 2px, transparent 2px),
            /* Layer 2: Vertical gradient background */
            linear-gradient(to top, var(--bg--1) 0%, var(--bg-0) 40%, var(--bg-0) 90%, var(--bg-0-1) 100%);
        
            background-size: 24px 24px, 100% 100%; /* Dot grid size + gradient sizing */
            padding: 0px;
    }

    button {
        background: var(--bg-1);
        color: var(--font-color);
    }

    .toggle-btn {
        position: fixed;
        top: 16px;
        right: 16px;
        z-index: 1000;
        border: none;
        border-radius: 50%;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0.2;
        transition: opacity 0.2s, background 0.2s;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .toggle-btn:hover {
        opacity: 1;
    }

    .back {
        position: fixed;
        top: 16px;
        left: 16px;
        z-index: 1000;
        border: none;
        border-radius: 50%;
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        cursor: pointer;
        transition: opacity 0.2s, background 0.2s;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
</style>