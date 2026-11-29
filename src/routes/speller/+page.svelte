<script lang="ts">
    import { onMount } from "svelte"
    import Header from "../../components/header.svelte";
    import Keyboard from "../../components/keyboard.svelte";
    import Textbox from "../../components/textbox.svelte";
    import EmojiRain from "../../components/emojirain.svelte";
    import words from "../../lib/3letters.json";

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
<Textbox text={text} status={status}/>
<Keyboard onKeyPress={handleKeyPress} isLocked={isLocked}/>
<EmojiRain emoji={activeEmoji}/>
