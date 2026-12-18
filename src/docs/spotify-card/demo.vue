<script setup lang="ts">
import { SpotifyCard } from "@/registry/spell-ui/spotify-card";
import { asset } from "@/lib/asset";

const apiBase = asset("api/spotify");
const resolveImage = (src: string) =>
  /^(https?:)?\/\//.test(src) || src.startsWith("data:") ? src : asset(src);
</script>

<template>
  <SpotifyCard
    url="https://open.spotify.com/track/0DTSnA1bcVI5niJzoyBPyZ"
    class-name="max-w-[325px] max-h-[100px]"
    :api-base="apiBase"
    :resolve-image="resolveImage"
  />
</template>
