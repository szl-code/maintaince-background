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
            <div style="font-size: 60px; font-weight: bold">
              {{ blockManagerNum }}
            </div>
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
            <div style="font-size: 60px; font-weight: bold">
              {{ workerNum }}
            </div>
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
            <div style="font-size: 60px; font-weight: bold">
              {{ factoryNum }}
            </div>
            <div><h5>已合作维修厂</h5></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="30">
      <el-col :span="15">
        <div id="histogram" style="width: 800px; height: 400px"></div>
      </el-col>
      <el-col :span="9">
        <div id="pie" style="width: 400px; height: 400px"></div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts" name="dashboard">
import { useRouter } from "vue-router";
import imgurl from "../assets/img/img.jpg";

import * as echarts from "echarts";
import { onMounted, reactive, ref } from "vue";

const name = localStorage.getItem("ms_username");
const ms_role = localStorage.getItem("ms_role");
const role: string = ms_role === "4" ? "超级管理员" : "区域管理员";

const blockManagerNum = ref(5);
const workerNum = ref(13);
const factoryNum = ref(15);
// 获取数量

const router = useRouter();
const toBlockManager = () => {
  // router.push("/login");
};
// 绘制柱状图相关参数和数据
const option1 = reactive({
  tooltip: {
    trigger: "axis",
  },
  toolbox: {
    feature: {
      dataView: { show: true, readOnly: false },
      saveAsImage: { show: true },
    },
    right: 100,
  },
  legend: {
    data: ["维修工单"],
  },
  xAxis: [
    {
      name: "月份",
      type: "category",
      data: ["1月", "2月", "3月", "4月", "5月", "6月", "7月"],
      axisPointer: {
        type: "shadow",
      },
    },
  ],
  yAxis: {
    name: "单位：单",
    type: "value",
  },
  series: [
    {
      name: "维修工单",
      type: "bar",
      tooltip: {
        valueFormatter: function (value: any) {
          return (value as number) + " 单";
        },
      },
      data: [2, 4, 7, 23, 25, 76, 135, 162, 32, 20, 6, 3],
    },
    // {
    //   name: "保养工单",
    //   type: "bar",
    //   tooltip: {
    //     valueFormatter: function (value: any) {
    //       return (value as number) + " 单";
    //     },
    //   },
    //   data: [2, 5, 9, 26, 28, 70, 175, 182, 48, 18, 6, 2],
    // },
  ],
});
// 绑定
// selectMouthData().then((res: any) => {
//   console.log(typeof res.data, res.data);
//   option1.xAxis[0].data = Object.values(res.data.time);
//   option1.series[0].data = Object.values(res.data.count);

//   console.log(option1.xAxis[0].data);
//   console.log(option1.series[0].data);
// });

// 饼状图相关参数和数据
const option2 = reactive({
  tooltip: {
    trigger: "item",
  },
  legend: {
    top: "5%",
    left: "center",
  },
  series: [
    {
      name: "Access From",
      type: "pie",
      radius: ["40%", "70%"],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: "#fff",
        borderWidth: 2,
      },
      label: {
        show: false,
        position: "center",
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 40,
          fontWeight: "bold",
        },
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 1048, name: "Search Engine" },
        { value: 735, name: "Direct" },
        { value: 580, name: "Email" },
        { value: 484, name: "Union Ads" },
        { value: 300, name: "Video Ads" },
      ],
    },
  ],
});

//页面成功渲染，开始绘制图表
onMounted(() => {
  // 绘制柱状图
  var histogram = document.getElementById("histogram")!;
  var histogramChart = echarts.init(histogram);
  histogramChart.setOption(option1, true);
  // 绘制饼状图
  var pie = document.getElementById("pie")!;
  var pieChart = echarts.init(pie);
  pieChart.setOption(option2, true);
});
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
