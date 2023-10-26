<template>
  <div class="sidebar">
    <el-menu
      class="sidebar-el-menu"
      :default-active="onRoutes"
      :collapse="sidebar.collapse"
      background-color="#324157"
      text-color="#bfcbd9"
      active-text-color="#20a0ff"
      unique-opened
      router
    >
      <template v-for="item in items">
        <template v-if="item.subs">
          <el-sub-menu
            :index="item.index"
            :key="item.index"
            v-permiss="item.permiss"
          >
            <template #title>
              <el-icon>
                <component :is="item.icon"></component>
              </el-icon>
              <span>{{ item.title }}</span>
            </template>
            <template v-for="subItem in item.subs">
              <el-menu-item :index="subItem.index" v-permiss="item.permiss">
                {{ subItem.title }}
              </el-menu-item>
            </template>
          </el-sub-menu>
        </template>
        <template v-else>
          <el-menu-item
            :index="item.index"
            :key="item.index"
            v-permiss="item.permiss"
          >
            <el-icon>
              <component :is="item.icon"></component>
            </el-icon>
            <template #title>{{ item.title }}</template>
          </el-menu-item>
        </template>
      </template>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useSidebarStore } from "../store/sidebar";
import { useRoute } from "vue-router";

const items = [
  {
    icon: "House",
    index: "/dashboard",
    title: "系统首页",
    permiss: "1",
  },
  {
    icon: "User",
    index: "1",
    title: "用户管理",
    permiss: "2",
    subs: [
      {
        index: "/commonUser",
        title: "普通用户",
        permiss: "3",
      },
      {
        index: "/blockManager",
        title: "区域经理",
        permiss: "6",
      },
    ],
  },
  {
    icon: "Brush",
    index: "/manageWorker",
    title: "工程师管理",
    permiss: "4",
  },
  {
    icon: "Timer",
    index: "/workerVerify",
    title: "工程师审核",
    permiss: "5",
  },
  {
    icon: "Document",
    index: "2",
    title: "工单管理",
    permiss: "7",
    subs: [
      {
        index: "/maintenance",
        title: "维修工单",
        permiss: "8",
      },
      {
        index: "/upkeep",
        title: "保养工单",
        permiss: "9",
      },
    ],
  },
  {
    icon: "Edit",
    index: "/account",
    title: "账目相关",
    permiss: "10",
  },
  {
    icon: "Cpu",
    index: "3",
    title: "配件相关",
    permiss: "11",
    subs: [
      {
        index: "/fittingsManagement",
        title: "配件管理",
        permiss: "14",
      },
      {
        index: "/brandsManagement",
        title: "品牌管理",
        permiss: "14",
      },
      {
        index: "/typesManagement",
        title: "分类管理",
        permiss: "15",
      },
    ],
  },
  {
    icon: "Location",
    index: "/repairShop",
    title: "维修厂管理",
    permiss: "12",
  },
  {
    icon: "Warning",
    title: "权限和角色",
    permiss: "13",
    subs: [
      {
        index: "/permission",
        title: "权限管理",
        permiss: "17",
      },
      {
        index: "/role",
        title: "角色管理",
        permiss: "18",
      },
    ],
  },
];

const route = useRoute();
const onRoutes = computed(() => {
  return route.path;
});

const sidebar = useSidebarStore();
</script>

<style scoped>
.sidebar {
  display: block;
  position: absolute;
  left: 0;
  top: 70px;
  bottom: 0;
  overflow-y: scroll;
}
.sidebar::-webkit-scrollbar {
  width: 0;
}
.sidebar-el-menu:not(.el-menu--collapse) {
  width: 250px;
}
.sidebar > ul {
  height: 100%;
}
</style>
