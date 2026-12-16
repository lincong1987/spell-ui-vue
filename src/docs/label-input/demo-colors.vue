<script setup lang="ts">
import { LabelInput } from "@/registry/spell-ui/label-input";
</script>

<template>
  <div class="flex not-md:flex-col gap-4">
    <LabelInput label="Primary" ring-color="primary" class-name="max-w-40" />
    <LabelInput label="Orange" ring-color="orange" class-name="max-w-40" />
    <LabelInput label="Blue" ring-color="blue" class-name="max-w-40" />
  </div>
</template>
