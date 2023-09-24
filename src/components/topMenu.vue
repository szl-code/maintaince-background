<template>
  <!-- 顶部菜单导航 -->
  <el-menu
    style="margin-bottom: 20px"
    :default-active="prop.activeIndex"
    mode="horizontal"
    @select="handleSelect"
  >
    <el-menu-item index="1">全部</el-menu-item>
    <el-menu-item index="2">正常</el-menu-item>
    <el-menu-item index="3">已停用</el-menu-item>
    <el-menu-item index="4">回收站</el-menu-item>
  </el-menu>
</template>

<script lang="ts" setup>
const prop = defineProps({
  activeIndex: {
    type: String,
    default: "1",
  },
});

const emit = defineEmits(["select"]);

const handleSelect = (key: string, keyPath: string[]) => {
  emit("select", key, keyPath);
};
</script>
