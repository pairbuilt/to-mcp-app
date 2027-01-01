<script lang="ts">
const { notes, onAdd }: { notes: string[]; onAdd: (text: string) => void } = $props();
</script>
<ul>{#each notes as note (note)}<li>{note}</li>{/each}</ul>
<button onclick={() => onAdd("Call back")}>Add note</button>
