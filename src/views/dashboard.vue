<template>
  <div>
    <!-- 管理员首页 -->
    <div v-if="ms_role == '3'">
      <el-row :gutter="20">
        <el-col :span="8">
          <div style="font-size: 25px">欢迎回来</div>
        </el-col>
      </el-row>
      <el-row
        :gutter="20"
        style="display: flex; justify-content: space-between"
      >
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
      <el-row gutter="20" style="margin-bottom: 40px">
        <el-col :span="12">
          <!-- 未分配的维修工单展示 -->
          <div style="width: 100%; height: 400px">
            <div
              style="
                text-align: center;
                width: 100%;
                margin-bottom: 10px;
                font-weight: bold;
                font-size: 18px;
              "
            >
              未分配的维修工单
            </div>
            <el-table height="400" :data="tableData1" :border="true">
              <el-table-column
                prop="region"
                label="地区"
                :align="'center'"
              ></el-table-column>
              <el-table-column
                prop="realName"
                label="区域经理"
                :align="'center'"
              ></el-table-column>
              <el-table-column
                prop="maintenanceCount"
                label="数量"
                width="80"
                :align="'center'"
                sortable
              ></el-table-column>
              <el-table-column
                prop="tel"
                label="电话号码"
                width="140"
                :align="'center'"
              ></el-table-column>
            </el-table>
          </div>
        </el-col>
        <el-col :span="12">
          <!-- 未分配的保养工单展示 -->
          <div style="width: 100%; height: 400px">
            <div
              style="
                text-align: center;
                width: 100%;
                margin-bottom: 10px;
                font-weight: bold;
                font-size: 18px;
              "
            >
              未分配的保养工单
            </div>
            <el-table height="400" :data="tableData2" :border="true">
              <el-table-column label="地区" :align="'center'"
                ><template #default="scope"
                  ><span
                    style="
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                    >{{ scope.row.region }}</span
                  ></template
                >
              </el-table-column>
              <el-table-column label="区域经理" :align="'center'"
                ><template #default="scope"
                  ><span
                    style="
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                    >{{ scope.row.realName }}</span
                  ></template
                ></el-table-column
              >
              <el-table-column
                prop="upKeepCount"
                label="数量"
                width="80"
                :align="'center'"
                sortable
              ></el-table-column>
              <el-table-column
                prop="tel"
                label="电话号码"
                width="140"
                :align="'center'"
              ></el-table-column>
            </el-table>
          </div>
        </el-col>
      </el-row>
      <el-row style="margin-top: 80px">
        <el-col :span="24">
          <div
            style="
              text-align: center;
              width: 100%;
              margin-bottom: 10px;
              font-weight: bold;
              font-size: 20px;
            "
          >
            当年1月至今工单统计
          </div>
          <div
            id="histogram"
            style="width: 100%; height: 400px; background-color: white"
          >
            <el-table></el-table>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- 区域经理首页 -->
    <div v-if="ms_role == '4'">
      <el-row :gutter="20">
        <el-col :span="8">
          <div style="font-size: 25px">欢迎回来</div>
        </el-col>
      </el-row>
      <el-row
        :gutter="20"
        style="display: flex; justify-content: space-between"
      >
        <el-col :span="8">
          <el-card shadow="hover" class="mgb20" style="height: 170px">
            <div class="user-info">
              <el-avatar :size="120" :src="imgurl" />
              <div class="user-info-cont">
                <div class="user-info-name">{{ name }}</div>
                <div style="color: black; font-size: 14px">{{ region }}</div>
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
            <div
              style="background-color: rgb(255, 194, 63); height: 20px"
            ></div>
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
                {{ unassignedOrderNum }}
              </div>
              <div><h5>未分配工单</h5></div>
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
      <el-row style="margin-top: 20px" :gutter="16">
        <el-col :span="16">
          <div
            style="
              text-align: center;
              width: 100%;
              margin-bottom: 10px;
              font-weight: bold;
              font-size: 20px;
            "
          >
            本区域当年1月至今工单统计
          </div>
          <div
            id="histogram"
            style="width: 100%; height: 400px; background-color: white"
          ></div>
        </el-col>
        <el-col :span="8">
          <div
            style="
              text-align: center;
              width: 100%;
              margin-bottom: 10px;
              font-weight: bold;
              font-size: 20px;
            "
          >
            本区域优秀员工Top5
          </div>
          <div
            style="
              width: 100%;
              height: 400px;
              background-color: white;
              margin: 10px;
            "
          >
            <el-table
              :data="tableData3"
              :border="false"
              style="height: 400px"
              :show-header="false"
            >
              <el-table-column label="图片" width="140" :align="'center'">
                <template #default="scope">
                  <el-avatar
                    shape="square"
                    :size="100"
                    :src="scope.row.avatar"
                  />
                </template>
              </el-table-column>
              <el-table-column label="评分">
                <template #default="scope">
                  <div
                    style="
                      display: flex;
                      flex-direction: column;
                      justify-content: space-evenly;
                    "
                  >
                    <div>
                      {{ scope.row.realName }}
                    </div>
                    <el-rate
                      v-model="scope.row.commentStar"
                      disabled
                      :colors="['#000000', '#000000', '#000000']"
                      :disabled-void-color="'#dddddd'"
                    />
                    <div style="color: #999999">
                      {{ scope.row.commentNum }}人评价
                    </div>
                  </div>
                </template></el-table-column
              >
            </el-table>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts" name="dashboard">
import { useRouter } from "vue-router";

import * as echarts from "echarts";
import { onBeforeUnmount, onMounted, reactive, ref } from "vue";
import {
  blockManagerMaintenance,
  getMaintenanceWorkerCounts,
  getRepairShopCount,
  selectMaintenanceMouthData,
  selectUpKeepMouthData,
  blockManagerUpKeep,
  listMaintenanceWorker,
  getMaintenanceAssignmentCount,
} from "../api/visualization";
import { getAllUserNoPage, userInformation } from "../api/users";
import { getAllMaintenanceOrders, getAllUpkeepOrders } from "../api/orders";

const name = localStorage.getItem("ms_username");
const ms_role = localStorage.getItem("ms_role");
const imgurl = localStorage.getItem("avatar");
const region = ref();
const role: string = ms_role === "3" ? "超级管理员" : "区域经理";
const initPerson = () => {
  userInformation().then((res: any) => {
    region.value = res.data.region;
  });
};
initPerson();

const unassignedOrderNum = ref(0);
const blockManagerNum = ref(0);
const workerNum = ref(0);
const factoryNum = ref(0);
// 获取数量
const initNum = () => {
  if (ms_role == "3") {
    // 区域经理数量
    getAllUserNoPage({ userType: "3", deFlag: 0 }).then((res) => {
      blockManagerNum.value = res.data.length;
    });
  } else {
    // 未分配工单数量
    getMaintenanceAssignmentCount().then((res) => {
      unassignedOrderNum.value = res.data;
    });
    userInformation().then((res) => {
      getAllMaintenanceOrders({
        happenedAddress: res.data.region,
        pageSize: 99999,
        status: 1,
      }).then((res1) => {
        getAllUpkeepOrders({
          orderAddress: res.data.region,
          pageSize: 99999,
          status: 1,
        }).then((res2) => {
          let num = 0;
          for (let index = 0; index < res1.data.records.length; index++) {
            if (res1.data.records[index].maintenance.workerId == null) {
              num++;
            }
          }
          for (let index = 0; index < res2.data.records.length; index++) {
            if (res2.data.records[index].upKeep.workerId == null) {
              num++;
            }
          }
          unassignedOrderNum.value = num;
        });
      });
    });
  }
  // 工程师数量
  getMaintenanceWorkerCounts().then((res) => {
    workerNum.value = res.data;
  });
  // 维修厂数量
  getRepairShopCount().then((res) => {
    factoryNum.value = res.data;
  });
};
initNum();
// 查询数据并绑定
const initData = (histogramChart: any) => {
  selectMaintenanceMouthData().then((res1) => {
    selectUpKeepMouthData().then((res2) => {
      histogramChart.setOption({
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
          data: ["维修工单", "保养工单"],
        },
        xAxis: [
          {
            name: "月份",
            type: "category",
            data: res1.data.time.reverse(),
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
            data: res1.data.count.reverse(),
          },
          {
            name: "保养工单",
            type: "bar",
            tooltip: {
              valueFormatter: function (value: any) {
                return (value as number) + " 单";
              },
            },
            data: res2.data.count.reverse(),
          },
        ],
      });
    });
  });
};
const router = useRouter();
const toBlockManager = () => {
  // router.push("/login");
};
// 可视化数据自动刷新
let intervalId: any; // 保存 setInterval 返回的定时器 ID
//页面成功渲染，开始绘制图表
onMounted(() => {
  // 绘制柱状图
  var histogram = document.getElementById("histogram")!;
  var histogramChart = echarts.init(histogram);
  initData(histogramChart);
  // 组件挂载时启动定时器
  intervalId = setInterval(() => {
    initData(histogramChart);
    initTableData();
    initNum();
  }, 30000); // 每30秒钟更新可视化数据
});
onBeforeUnmount(() => {
  // 组件卸载时清除定时器
  clearInterval(intervalId);
});

interface TableItem {
  realName: null | string;
  region: null | string;
  tel: null | string;
  maintenanceCount: null | string;
  upKeepCount: null | string;
}

// 各区域未分配维修工单
const tableData1 = ref<TableItem[]>();
// 各区域未分配保养工单
const tableData2 = ref<TableItem[]>();
const initTableData = () => {
  blockManagerMaintenance().then((res) => {
    let temp = res.data;
    // 按照 maintenanceCount 属性进行降序排序
    temp.sort((a: any, b: any) => b.maintenanceCount - a.maintenanceCount);
    tableData1.value = temp;
  });
  blockManagerUpKeep().then((res) => {
    let temp = res.data;
    // 按照 upKeepCount 属性进行降序排序
    temp.sort((a: any, b: any) => b.upKeepCount - a.upKeepCount);
    tableData2.value = temp;
  });
};
initTableData();

// 获取维修工前五
const tableData3 = ref<any[]>([]);
const getWorkersTop5 = () => {
  listMaintenanceWorker().then((res) => {
    tableData3.value = res.data;
  });
};
if (ms_role == "4") {
  getWorkersTop5();
}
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
