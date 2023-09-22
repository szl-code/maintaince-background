<template>
  <div>
    <h1>维修工</h1>
    <button @click="tt">测试</button>
  </div>
</template>
<script setup lang="ts">
import { test } from "../../api/users";
const tt = () => {
  const formData = new FormData();
  formData.append("maintenanceUpdateDTO", JSON.stringify({ aa: 999, bb: 888 }));
  test(formData).then((res) => {
    console.log(res);
  });
};
</script>
<style scoped></style>
