<script lang="ts">
  let { value }: { value: any } = $props();
</script>

<pre>{JSON.stringify(value, null, 2)}</pre>
