<script lang="ts">
type Act = (id: string) => void;
const { id, onAsk, onShow, onSay }: { id: string; onAsk: Act; onShow: Act; onSay: Act } = $props();
</script>
<h1>Order {id}</h1>
<button onclick={() => onAsk(id)}>Ask about it</button>
<button onclick={() => onShow(id)}>Show it</button>
<button onclick={() => onSay(id)}>Say it</button>
