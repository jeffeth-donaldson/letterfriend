<script lang="ts">
    import { onMount } from "svelte"
    import Header from "../components/header.svelte";
    import Keyboard from "../components/keyboard.svelte";
    import Textbox from "../components/textbox.svelte";
    import EmojiRain from "../components/emojirain.svelte";
    import words from "../lib/3letters.json";
    
    let headerExpanded = $state(true);

    let text = $state("");
    let status = $state<'success' | 'error' | null>(null);
    let activeEmoji = $state<string | null>(null);
    let isLocked = $state(false);

    interface wordData {
        word: string;
        sound: HTMLAudioElement | null;
        emoji: string;
    }
    const sounds_dir = "/sounds/";
    let word_data: wordData[] = $state(words.map((word) => ({
        word: word.word,
        sound: null, // Placeholder for audio element
        emoji: word.emoji // Placeholder emoji for each word
    })));

    let you_spelled_audio: HTMLAudioElement;

    onMount(() => {
        // Preload audio for each word
        for (let i = 0; i < word_data.length; i++) {
            const word = word_data[i];
            const audio = new Audio(`${sounds_dir}words/${word.word}.mp3`);
            audio.preload = 'auto';
            word.sound = audio;
        }
        // Preload "you spelled" audio
        you_spelled_audio = new Audio(`${sounds_dir}you_spelled.mp3`);
        you_spelled_audio.preload = 'auto';
    });

    async function handleKeyPress(character: string) {
        console.log(words.length)
        if (isLocked) return; // Prevent input if locked
        text += character;
        if (text.length == 3) {
            isLocked = true; // Lock input until processing is done
            if (words.some(w => w.word === text.toLocaleLowerCase())) {
                // Handle valid word
                status = 'success';
                const wordEntry = word_data.find(entry => entry.word === text.toLocaleLowerCase());
                activeEmoji = wordEntry ? wordEntry.emoji : null; // Set the active emoji for EmojiRain
                
                if (wordEntry && wordEntry.sound && wordEntry.sound.duration > 0) {
                    await new Promise(resolve => setTimeout(resolve, 300)); // Wait for 0.5 seconds before playing sound
                    try {
                        await you_spelled_audio.play();
                    } catch (error) {
                        console.error("Error playing 'you spelled' audio:", error);
                    }
                    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for 0.5 seconds before playing word sound
                    try {
                        await wordEntry.sound.play();
                    } catch (error) {
                        console.error("Error playing audio:", error);
                    }
                }
            } else {
                // Handle invalid word
                status = 'error';
            }
            await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for 1 second
            status = null; // Reset status
            text = ""; // Reset text after checking
            activeEmoji = null; // Reset active emoji
            isLocked = false; // Unlock input
        }
    }

</script>
<div>
    <button class="toggle-btn" onclick={() => headerExpanded = !headerExpanded} title={headerExpanded ? "Close menu" : "Show menu"}
        >
        {#if headerExpanded}
            <span>&#10005;</span> <!-- X icon -->
        {:else}
            <span>i</span> <!-- info icon -->
        {/if}
    </button>
    
    <div class="page">
        <Textbox text={text} status={status}/>
        <Header expanded={headerExpanded}/>
        <Keyboard onKeyPress={handleKeyPress} isLocked={isLocked}/>
        <EmojiRain emoji={activeEmoji}/>
    </div>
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
</style>
