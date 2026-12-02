<script lang="ts">
    interface Color {
        label: string,
        color: string,
        clip: string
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
        clip: string
    }
    const numbers: Number[] = [
        {
            count: 1,
            clip: "1"
        },
        {
            count: 2,
            clip: "2"
        },
        {
            count: 3,
            clip: "3"
        },
        {
            count: 4,
            clip: "4"
        }
    ]
    interface Thing {
        label: string,
        clip: string,
        icon: string,
        sfx: string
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

    let selected_number:Number|null = $state(null);
    const select_number = (num: Number) => {
        selected_number = num
    }
    let selected_color:Color|null = $state(null);
    const select_color = (color: Color) => {
        selected_color = color
    }
    let selected_thing:Thing|null = $state(null);
    const select_thing = (thing: Thing) => {
        selected_thing = thing
    }

    const reset = () => {
        selected_number = null;
        selected_color = null;
        selected_thing = null;
    }

</script>
{#if selected_number === null}
    {#each numbers as num}
        <button class=key onclick={() => select_number(num)}>{num.count}</button>
    {/each}
{:else if selected_color === null}
    {#each colors as color}
        <button class=key aria-label={color.label} onclick={() => select_color(color)}><span class={"swatch "+ color.label}></span></button>
    {/each}
{:else if selected_thing === null}
    {#each things as thing}
        <button class=key aria-label={thing.label} onclick={() => select_thing(thing)}><i class={"fas "+thing.icon}></i></button>
    {/each} 
{:else}
    <button class=key onclick={() => reset()}>Go Again!</button>
{/if}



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