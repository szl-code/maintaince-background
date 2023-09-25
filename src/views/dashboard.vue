<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="8">
        <div style="font-size: 25px">欢迎回来</div>
      </el-col>
    </el-row>
    <el-row :gutter="20" style="display: flex; justify-content: space-between">
      <el-col :span="8">
        <el-card shadow="hover" class="mgb20" style="height: 170px">
          <div class="user-info">
            <el-avatar :size="120" :src="imgurl" />
            <div class="user-info-cont">
              <div class="user-info-name">{{ name }}</div>
              <div>
                <h2>{{ role }}</h2>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="5">
        <el-card
          shadow="hover"
          class="mgb20 hov"
          :body-style="{
            padding: '0px',
            height: '170px',
          }"
          @click="toBlockManager"
        >
          <div style="background-color: rgb(255, 79, 79); height: 20px"></div>
          <div
            style="
              height: calc(100% - 20px);
              display: flex;
              flex-direction: column;
              justify-content: space-evenly;
              align-items: center;
            "
          >
            <div style="font-size: 60px; font-weight: bold">3000</div>
            <div><h5>区域经理</h5></div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="5">
        <el-card
          shadow="hover"
          class="mgb20 hov"
          :body-style="{
            padding: '0px',
            height: '170px',
          }"
          @click="toBlockManager"
        >
          <div style="background-color: rgb(0, 212, 0); height: 20px"></div>
          <div
            style="
              height: calc(100% - 20px);
              display: flex;
              flex-direction: column;
              justify-content: space-evenly;
              align-items: center;
            "
          >
            <div style="font-size: 60px; font-weight: bold">3000</div>
            <div><h5>已入驻工程师</h5></div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="5">
        <el-card
          shadow="hover"
          class="mgb20 hov"
          :body-style="{
            padding: '0px',
            height: '170px',
          }"
          @click="toBlockManager"
        >
          <div style="background-color: rgb(0, 204, 255); height: 20px"></div>
          <div
            style="
              height: calc(100% - 20px);
              display: flex;
              flex-direction: column;
              justify-content: space-evenly;
              align-items: center;
            "
          >
            <div style="font-size: 60px; font-weight: bold">3000</div>
            <div><h5>已合作维修厂</h5></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="30">
      <el-col :span="15">
        <div id="histogram"></div>
      </el-col>
      <el-col :span="9">
        <div id="pie"></div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts" name="dashboard">
import { useRouter } from "vue-router";
import imgurl from "../assets/img/img.jpg";

const name = localStorage.getItem("ms_username");
const ms_role = localStorage.getItem("ms_role");
const role: string = ms_role === "4" ? "超级管理员" : "区域管理员";

const router = useRouter();
const toBlockManager = () => {
  router.push("/login");
};
</script>

<style scoped>
.hov :hover {
  cursor: pointer;
}
.user-info {
  display: flex;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 2px solid #ccc;
  margin-bottom: 20px;
}

.user-info-cont {
  padding-left: 50px;
  flex: 1;
  font-size: 14px;
  color: #999;
}

.user-info-cont div:first-child {
  font-size: 30px;
  color: #222;
}

.user-info-list {
  font-size: 14px;
  color: #999;
  line-height: 25px;
}

.user-info-list span {
  margin-left: 70px;
}

.mgb20 {
  margin-bottom: 20px;
}
</style>
