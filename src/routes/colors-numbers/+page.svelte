<script lang="ts">
  import { onMount } from "svelte";

    const sounds_dir = "/sounds/colors-numbers";
    interface Color {
        label: string,
        color: string,
        clip: string
        audio?: HTMLAudioElement
    }
    const colors: Color[] = [
        {
            label: "red",
            color: "#FF0000",
            clip: "red"
        },
        {
            label: "blue",
            color: "#0000FF",
            clip: "blue"
        },
        {
            label: "green",
            color: "#00FF00",
            clip: "green"
        },
        {
            label: "yellow",
            color: "#00FFFF",
            clip: "yellow"
        }
    ]
    interface Number {
        count: number,
        clip: string,
        audio?: HTMLAudioElement
    }
    const numbers: Number[] = [
        {
            count: 1,
            clip: "one",
        },
        {
            count: 2,
            clip: "two"
        },
        {
            count: 3,
            clip: "three"
        },
        {
            count: 4,
            clip: "four"
        }
    ]
    interface Thing {
        label: string,
        clip: string,
        icon: string,
        sfx: string,
        audio?: HTMLAudioElement,
        sfxAudio?: HTMLAudioElement
    }
    const things: Thing[] = [
        {
            label: "fish",
            clip: "fish",
            icon: "fa-fish",
            sfx: "blub"
        },
        {
            label: "dog",
            clip: "dog",
            icon: "fa-dog",
            sfx: "bark"
        },
        {
            label: "cat",
            clip: "cat",
            icon: "fa-cat",
            sfx: "meow"
        },
        {
            label: "cow",
            clip: "cow",
            icon: "fa-cow",
            sfx: "moo"
        },
        {
            label: "horse",
            clip: "horse",
            icon: "fa-horse",
            sfx: "neigh"
        },
        {
            label: "bird",
            clip: "bird",
            icon: "fa-crow",
            sfx: "caw"
        }
    ]

    onMount(() => {
        // Preload audio for each word
        colors.forEach((c) => {
            c.audio = new Audio(`${sounds_dir}/${c.clip}.mp3`);
            c.audio.preload = 'auto';
        });
        numbers.forEach((n) => {
            n.audio = new Audio(`${sounds_dir}/${n.clip}.mp3`);
            n.audio.preload = 'auto';
        })
        things.forEach((t) => {
            t.audio = new Audio(`${sounds_dir}/${t.clip}.mp3`);
            t.audio.preload = 'auto';
        })
    });

    let selected_number:Number|null = $state(null);
    const select_number = (num: Number) => {
        selected_number = num
        num.audio?.play()
    }
    let selected_color:Color|null = $state(null);
    const select_color = (color: Color) => {
        selected_color = color
        color.audio?.play()
    }
    let selected_thing:Thing|null = $state(null);
    const select_thing = (thing: Thing) => {
        selected_thing = thing
        thing.audio?.play()
    }

    const reset = () => {
        selected_number = null;
        selected_color = null;
        selected_thing = null;
    }

</script>

<div class="container">
{#if selected_number === null}
    {#each numbers as num}
        <button class=key onclick={() => select_number(num)}>{num.count}</button>
    {/each}
{:else if selected_color === null}
    {#each colors as color}
        <button class=key aria-label={color.label} onclick={() => select_color(color)}><i class={"fas fa-square "+ color.label}></i></button>
    {/each}
{:else if selected_thing === null}
    {#each things as thing}
        <button class=key aria-label={thing.label} onclick={() => select_thing(thing)}><i class={"fas "+thing.icon}></i></button>
    {/each} 
{:else}
    <button class=restart onclick={() => reset()}>Go Again!</button>
{/if}
</div>



<style>
    .container {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        align-items: center;
        justify-content: space-evenly;
    }

    .key {
        width: 15vh;
        height: 15vh;
    }

    .restart {
        padding: 1rem;
    }

    .red {
        color: red;
    }

    .blue {
        color: blue;
    }

    .yellow {
        color: yellow;
    }

    .green {
        color: green;
    }
    button {
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 1rem;
        font-size: clamp(1rem, 10vh, 20rem);
        font-family: 'Nerko One', 'Comic Sans MS', 'Comic Sans', sans-serif;
        border-radius: 1rem;
        background-color: var(--button-color);
        color: var(--font-color-negative);
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    button:hover {
        background-color: var(--button-hover-color);
        color: var(--font-color-negative);
        box-shadow: none;
    }
    button .locked {
        background-color: var(--bg-2);
        color: var(--font-color);
        cursor: not-allowed;
        box-shadow: none;
    }
</style>