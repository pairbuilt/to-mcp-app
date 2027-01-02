<script lang="ts">
import "./price.css";
import { getContext } from "svelte";

const { amount }: { amount: number } = $props();
const currency = getContext<string>("currency");
</script>
<p class="price">{amount} {currency}</p>
