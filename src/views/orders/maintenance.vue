<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <!-- 搜索输入框，可输入维修工单ID查询维修工单的信息 -->
        <el-input
          clearable
          v-model="query.id"
          placeholder="维修工单ID"
          class="handle-input mr10"
        ></el-input>
        <el-button type="primary" :icon="Search" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="success" :icon="Refresh" @click="reset"
          >重置</el-button
        >
      </div>
      <!-- 顶部菜单导航 -->
      <el-menu
        style="margin-bottom: 20px"
        :default-active="activeIndex"
        mode="horizontal"
        @select="handleSelect"
      >
        <el-menu-item index="1">全部</el-menu-item>
        <el-menu-item index="2">待分配</el-menu-item>
        <el-menu-item index="3">待接单</el-menu-item>
        <el-menu-item index="4">已接单</el-menu-item>
        <el-menu-item index="5">待支付配件费用</el-menu-item>
        <el-menu-item index="6">维修中</el-menu-item>
        <el-menu-item index="7">待支付服务费用</el-menu-item>
        <el-menu-item index="8">未评价</el-menu-item>
        <el-menu-item index="9">已完成</el-menu-item>
        <el-menu-item index="10">回收站</el-menu-item>
      </el-menu>
      <el-button
        v-if="['8', '9'].includes(activeIndex)"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelected"
        >批量删除</el-button
      >
      <el-button
        v-if="activeIndex == '10'"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelectedReal"
        >批量彻底删除</el-button
      >
      <!-- 展示数据的表格 -->
      <el-table
        max-height="450"
        :data="tableData"
        :border="true"
        class="table"
        ref="multipleTable"
        header-cell-class-name="table-header"
        @selection-change="handleSelectionChange"
      >
        <el-table-column fixed="left" type="selection" width="55" />
        <el-table-column
          prop="maintenance.id"
          label="维修工单ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="120"
          prop="userName"
          label="客户姓名"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="120"
          prop="userTel"
          label="客户手机号"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="140" label="当前状态" :align="'center'">
          <template #default="scope">
            <el-tag
              v-if="
                scope.row.maintenance.status === 1 &&
                scope.row.maintenance.workerId == null
              "
              type="danger"
              >待分配</el-tag
            >
            <el-tag
              v-if="
                scope.row.maintenance.status === 1 &&
                scope.row.maintenance.workerId != null
              "
              type="danger"
              >待接单</el-tag
            ><el-tag v-if="scope.row.maintenance.status === 2">已接单</el-tag
            ><el-tag v-if="scope.row.maintenance.status === 3"
              >待支付配件费用</el-tag
            ><el-tag v-if="scope.row.maintenance.status === 4">维修中</el-tag
            ><el-tag v-if="scope.row.maintenance.status === 5"
              >待支付服务费用</el-tag
            ><el-tag v-if="scope.row.maintenance.status === 6" type="success"
              >未评价</el-tag
            ><el-tag v-if="scope.row.maintenance.status === 7" type="success"
              >已完成</el-tag
            ><el-tag
              v-if="
                ![1, 2, 3, 4, 5, 6, 7].includes(scope.row.maintenance.status)
              "
              type="warning"
              >错误的状态</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column width="120" label="车辆信息" :align="'center'">
          <template #default="scope">
            <el-button
              type="success"
              text
              @click="showVehicleInfo(scope.row.vehicleInformation)"
              >查看详情</el-button
            >
          </template>
        </el-table-column>
        <el-table-column label="故障图片" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.maintenance.image"
              :z-index="10"
              :preview-src-list="[scope.row.maintenance.image]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column width="200" label="故障描述" :align="'center'">
          <template #default="scope">
            <span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.maintenance.text }}</span
            >
          </template>
        </el-table-column>
        <el-table-column width="150" label="故障发生地点" :align="'center'">
          <template #default="scope">
            <span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.maintenance.happenedAddress }}</span
            >
          </template>
        </el-table-column>
        <el-table-column width="120" label="工程师信息" :align="'center'">
          <template #default="scope">
            <el-button
              v-if="scope.row.maintenanceWorkers"
              type="success"
              text
              @click="
                showWorkerVisibleInfo(
                  scope.row.maintenanceWorkers,
                  scope.row.tel
                )
              "
              >查看详情</el-button
            >
          </template>
        </el-table-column>
        <el-table-column width="140" label="维修厂名称" :align="'center'">
          <template #default="scope">
            <span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.maintenance.shopName }}</span
            >
          </template>
        </el-table-column>
        <el-table-column width="140" label="维修厂地址" :align="'center'">
          <template #default="scope">
            <span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.maintenance.shopAddress }}</span
            >
          </template>
        </el-table-column>
        <el-table-column
          width="140"
          label="维修厂电话"
          prop="maintenance.shopTel"
          :align="'center'"
        >
        </el-table-column>
        <el-table-column width="120" label="收费和评价" :align="'center'">
          <template #default="scope">
            <el-button
              type="success"
              text
              @click="showCommentAndFees(scope.row.maintenance)"
              >查看详情</el-button
            >
          </template>
        </el-table-column>
        <el-table-column width="120" label="所用配件" :align="'center'">
          <template #default="scope">
            <el-button
              type="success"
              text
              @click="showfittingInfo(scope.row.maintenance)"
              >查看详情</el-button
            >
          </template>
        </el-table-column>

        <el-table-column
          width="180"
          :align="'center'"
          prop="maintenance.createBy"
          label="创建者"
        ></el-table-column>
        <el-table-column width="160" :align="'center'" label="创建时间">
          <template #default="scope">
            {{ timeFormate(scope.row.maintenance.createTime) }}
          </template>
        </el-table-column>

        <el-table-column
          width="180"
          :align="'center'"
          prop="maintenance.updateBy"
          label="更新者"
        ></el-table-column>
        <el-table-column width="160" :align="'center'" label="更新时间">
          <template #default="scope">
            {{ timeFormate(scope.row.maintenance.updateTime) }}
          </template>
        </el-table-column>

        <el-table-column width="90" label="是否删除" :align="'center'">
          <template #default="scope">
            <div
              style="display: flex; align-item: center; justify-content: center"
            >
              <el-icon
                v-if="scope.row.maintenance.delFlag === 1"
                color="#0fb900"
                :size="20"
                ><CircleCheckFilled
              /></el-icon>
              <el-icon v-else color="#cc0000" :size="20">
                <CircleCloseFilled />
              </el-icon>
            </div>
          </template>
        </el-table-column>

        <el-table-column
          fixed="right"
          label="操作"
          width="200"
          :align="'center'"
        >
          <template #default="scope">
            <div style="display: flex; justify-content: center">
              <div
                v-if="
                  scope.row.maintenance.status == 1 &&
                  scope.row.maintenance.delFlag == 0 &&
                  scope.row.maintenance.workerId == null
                "
              >
                <el-button
                  text
                  :icon="Bicycle"
                  style="color: rgb(231, 154, 0)"
                  @click="handleDispatchOrder(scope.row.maintenance)"
                >
                  派单
                </el-button>
              </div>
              <div
                v-if="
                  [6, 7].includes(scope.row.maintenance.status) &&
                  scope.row.maintenance.delFlag == 0
                "
              >
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOne(scope.row.maintenance.id)"
                >
                  删除
                </el-button>
              </div>
              <div v-if="scope.row.maintenance.delFlag == 1">
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Switch"
                  @click="handleRestoreOne(scope.row.maintenance.id)"
                >
                  还原
                </el-button>
              </div>
              <div v-if="scope.row.maintenance.delFlag == 1">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOneReal(scope.row.maintenance.id)"
                >
                  彻底删除
                </el-button>
              </div>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          background
          layout="total, prev, pager, next"
          :current-page="query.pageNum"
          :page-size="query.pageSize"
          :total="pageTotal"
          @current-change="handlePageChange"
        ></el-pagination>
      </div>
    </div>

    <!-- 车辆信息弹出框 -->
    <el-dialog title="车辆信息" v-model="carVisible" width="40%">
      <el-form label-width="90px" :model="carInfo">
        <el-form-item label="车辆ID">
          <el-input readonly v-model="carInfo.id"></el-input>
        </el-form-item>
        <el-form-item label="车辆图片">
          <el-avatar
            :size="80"
            shape="square"
            :src="carInfo.image!.split(',')[0]"
          ></el-avatar>
        </el-form-item>
        <el-form-item label="车型">
          <el-input readonly v-model="carInfo.models"></el-input>
        </el-form-item>
        <el-form-item label="车牌号">
          <el-input readonly v-model="carInfo.licensePlate"></el-input>
        </el-form-item>
        <el-form-item label="车辆识别码">
          <el-input readonly v-model="carInfo.vehicleIdNumber"></el-input>
        </el-form-item>
        <el-form-item label="车辆品牌">
          <el-input readonly v-model="carInfo.brand"></el-input>
        </el-form-item>
        <el-form-item label="车身颜色">
          <el-input readonly v-model="carInfo.color"></el-input>
        </el-form-item>
        <el-form-item label="燃油类型">
          <el-input readonly v-model="carInfo.fuelType"></el-input>
        </el-form-item>
        <el-form-item label="年份">
          <el-input readonly v-model="carInfo.year"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="carVisible = false">退出</el-button>
        </span>
      </template>
    </el-dialog>
    <!-- 工程师信息弹出框 -->
    <el-dialog title="车辆信息" v-model="workerVisible" width="40%">
      <el-form label-width="90px" :model="workerInfo">
        <el-form-item label="工程师ID">
          <el-input readonly v-model="workerInfo.id"></el-input>
        </el-form-item>
        <el-form-item label="姓名">
          <el-input readonly v-model="workerInfo.realName"></el-input>
        </el-form-item>
        <el-form-item label="电话">
          <el-input readonly v-model="workerInfo.tel"></el-input>
        </el-form-item>
        <el-form-item label="性别">
          <el-input readonly v-model="workerInfo.sex"></el-input>
        </el-form-item>
        <el-form-item label="工作照">
          <el-avatar
            :size="80"
            shape="square"
            :src="workerInfo.avatar"
          ></el-avatar>
        </el-form-item>
        <el-form-item label="技能等级">
          <el-input readonly v-model="workerInfo.level"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="workerVisible = false">退出</el-button>
        </span>
      </template>
    </el-dialog>
    <!-- 费用和评论信息弹出框 -->
    <el-dialog
      title="费用和评论信息"
      v-model="commentAndFeesVisible"
      width="40%"
    >
      <el-form label-width="90px" :model="commentAndFeesInfo">
        <el-form-item label="拖车费/元">
          <el-input readonly v-model="commentAndFeesInfo.towingFees"></el-input>
        </el-form-item>
        <el-form-item label="服务费/元">
          <el-input
            readonly
            v-model="commentAndFeesInfo.maintenanceFees"
          ></el-input>
        </el-form-item>
        <el-form-item label="配件费/元">
          <el-input
            readonly
            v-model="commentAndFeesInfo.fittingFees"
          ></el-input>
        </el-form-item>
        <el-form-item label="该单评论">
          <el-input readonly v-model="commentAndFeesInfo.comment"></el-input>
        </el-form-item>
        <el-form-item label="星级评分">
          <el-rate disabled v-model="commentAndFeesInfo.commentStar" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="commentAndFeesVisible = false">退出</el-button>
        </span>
      </template>
    </el-dialog>
    <!-- 工单所用配件信息弹出框 -->
    <el-dialog
      title="工单所用配件信息"
      v-model="fittingInfoVisible"
      width="50%"
    >
      <el-table
        height="500"
        :data="fittingInfo"
        :border="true"
        style="width: 100%"
      >
        <el-table-column
          prop="name"
          label="配件名称"
          width="180"
          :align="'center'"
          show-overflow-tooltip
        />
        <el-table-column width="80" label="图片" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.image"
              :z-index="10"
              :preview-src-list="[scope.row.image]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="model"
          label="型号"
          :align="'center'"
        />
        <el-table-column
          show-overflow-tooltip
          prop="shop"
          label="供应商"
          :align="'center'"
        />
        <el-table-column prop="num" label="数量" :align="'center'" width="80" />
        <el-table-column width="80" label="单价" :align="'center'">
          <template #default="scope">
            <div>￥{{ scope.row.unitPrice }}</div>
          </template>
        </el-table-column>
        <el-table-column width="80" label="总价" :align="'center'">
          <template #default="scope">
            <div>￥{{ scope.row.price }}</div>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <!-- 派单选择工程师弹出框 -->
    <el-dialog title="选择工程师" v-model="chooseWorkerVisible" width="50%">
      <el-table
        height="500"
        :data="workerListToChoose.workerList"
        :border="true"
        style="width: 100%"
      >
        <el-table-column
          prop="id"
          label="工程师ID"
          width="180"
          :align="'center'"
        />
        <el-table-column width="80" label="工作照" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.avatar"
              :z-index="10"
              :preview-src-list="[scope.row.avatar]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column width="100" label="技能等级" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.level == '0'">初级</div>
            <div v-else-if="scope.row.level == '1'">中级</div>
            <div v-else-if="scope.row.level == '2'">高级</div>
          </template>
        </el-table-column>
        <el-table-column prop="realName" label="姓名" :align="'center'" />
        <el-table-column width="60" label="性别" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.sex == '0'">男</div>
            <div v-else-if="scope.row.sex == '1'">女</div>
            <div v-else>未知</div>
          </template>
        </el-table-column>
        <el-table-column width="100" label="操作" :align="'center'">
          <template #default="scope">
            <el-popconfirm
              title="确定选择该工程师吗？"
              @confirm="changeOrderStatus(scope.row.id)"
            >
              <template #reference>
                <el-button type="warning">选择</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onBeforeUnmount } from "vue";
import { ElMessage, ElMessageBox, FormInstance } from "element-plus";
import {
  getAllMaintenanceOrders,
  deleteMaintenanceOrdersById,
  deleteMaintenanceOrdersRealById,
  updateOneMaintenanceOrders,
} from "../../api/orders";
import {
  Delete,
  Bicycle,
  Switch,
  Refresh,
  CircleCheckFilled,
  CircleCloseFilled,
  Search,
  Plus,
} from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import {
  getAllWorkerNoPage,
  getWorkerById,
  getWorkerWithUser,
} from "../../api/workers";
import {
  MaintenanceItem,
  FittingItem,
  MaintenanceWorkerItem,
  VehicleInformationItem,
} from "../../utils/items";
import { userInformation } from "../../api/users";
import { getVehicleInformationById } from "../../api/vehicleInformation";
import { getOrderAllFitting } from "../../api/fittings";

// 展示数据的结构
interface TableItem {
  userName: string | null;
  userTel: string | null;
  tel: null;
  maintenance: MaintenanceItem | null;
  fitting: FittingItem[] | null;
  maintenanceWorkers: MaintenanceWorkerItem | null;
  vehicleInformation: VehicleInformationItem | null;
}

// 查询条件
const query = reactive<any>({
  id: null,
  pageNum: 1,
  pageSize: 20,
  delFlag: null,
  status: null,
  happenedAddress: null,
});
const role = localStorage.getItem("ms_role");
// 重置数据和页面
const reset = () => {
  location.reload();
};

// 保存展示数据
const tableData = ref<TableItem[]>([]);
const pageTotal = ref(0);

// 获取表格数据
const getData = () => {
  userInformation().then((res) => {
    if (role == "4") {
      query.happenedAddress = res.data.region;
    } else {
      query.happenedAddress = null;
    }
    getAllMaintenanceOrders(query).then((res) => {
      tableData.value = res.data.records;
      pageTotal.value = res.data.total || 0;
    });
  });
};

// 初始化加载要展示的维修工单数据
getData();
let intervalId: any; // 保存 setInterval 返回的定时器 ID
onMounted(() => {
  // 组件挂载时启动定时器
  intervalId = setInterval(() => {
    handleSelect(activeIndex.value, []);
  }, 30000); // 每30秒钟更新维修工单数据
});
onBeforeUnmount(() => {
  // 组件卸载时清除定时器
  clearInterval(intervalId);
});

// 默认选中的菜单下标
const activeIndex = ref("1");
const handleSelect = (key: string, keyPath: string[]) => {
  query.delFlag = 0;
  if (key === "1") {
    query.delFlag = null;
    query.status = null;
  } else if (key === "2") {
    query.status = 1;
    getAllMaintenanceOrders(query).then((res) => {
      tableData.value = [];
      query.pageNum = 1;
      activeIndex.value = key;
      for (let index = 0; index < res.data.records.length; index++) {
        if (res.data.records[index].maintenance.workerId == null)
          tableData.value.push(res.data.records[index]);
      }
      pageTotal.value = tableData.value.length || 0;
    });
    return;
  } else if (key === "3") {
    query.status = 1;
    getAllMaintenanceOrders(query).then((res) => {
      tableData.value = [];
      query.pageNum = 1;
      activeIndex.value = key;
      for (let index = 0; index < res.data.records.length; index++) {
        if (res.data.records[index].maintenance.workerId != null)
          tableData.value.push(res.data.records[index]);
      }
      pageTotal.value = tableData.value.length || 0;
    });
    return;
  } else if (key === "4") {
    query.status = 2;
  } else if (key === "5") {
    query.status = 3;
  } else if (key === "6") {
    query.status = 4;
  } else if (key === "7") {
    query.status = 5;
  } else if (key === "8") {
    query.status = 6;
  } else if (key === "9") {
    query.status = 7;
  } else if (key === "10") {
    query.delFlag = 1;
    query.status = null;
  }
  query.pageNum = 1;
  activeIndex.value = key;
  getData();
};

// 查询操作
const handleSearch = () => {
  if (query.id == null) {
    ElMessage.error({ message: "请输入搜索内容", duration: 1500 });
    return;
  } else if (query.id == "") {
    ElMessage.error({ message: "搜索内容为空，请重置", duration: 1500 });
    return;
  }
  query.pageNum = 1;
  activeIndex.value = "1";
  getAllMaintenanceOrders({
    id: query.id,
    happenedAddress: query.happenedAddress,
  }).then((res) => {
    if (res.data.records.length > 0) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = res.data.records;
    } else {
      ElMessage.error({ message: "维修工单ID不存在", duration: 1000 });
      tableData.value = [];
    }

    pageTotal.value = tableData.value.length;
  });
};

// 分页导航
const handlePageChange = (val: number) => {
  query.pageNum = val;
  getData();
};

// 保存被选中的维修工单的id
const selectedBlockManagerIds = ref<any[]>([]);

// 多选操作变化时执行的方法
const handleSelectionChange = (val: TableItem[]) => {
  selectedBlockManagerIds.value = [];
  // 将当前选中的id添加到selectedBlockManagerIds中
  val.forEach(({ maintenance }) => {
    selectedBlockManagerIds.value.push(maintenance?.id);
  });
};

// 调用后端逻辑删除api
const deleteUser = (idList: any) => {
  deleteMaintenanceOrdersById({ idList: idList })
    .then((res: any) => {
      if (res.code == 200) {
        ElMessage.success({ message: res.msg, duration: 1000 });
        setTimeout(() => {
          getData();
        }, 1000);
      }
    })
    .catch((error) => {
      console.log(error);
      ElMessage.error({ message: "服务器异常，请稍后再试", duration: 1000 });
    });
};

// 调用后端彻底删除api
const deleteUserReal = (idList: any) => {
  deleteMaintenanceOrdersRealById({ idList: idList })
    .then((res: any) => {
      if (res.code == 200) {
        ElMessage.success({ message: res.msg, duration: 1000 });
        setTimeout(() => {
          getData();
        }, 1000);
      }
    })
    .catch((error) => {
      console.log(error);
      ElMessage.error({ message: "服务器异常，请稍后再试", duration: 1000 });
    });
};

// 彻底删除单个维修工单操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除维修工单 ${id} 吗？`,
    "提示",
    {
      type: "warning",
    }
  )
    .then(() => {
      deleteUserReal(id);
    })
    .catch(() => {});
};

// 彻底删除多个维修工单操作
const handleDeleteSelectedReal = () => {
  if (selectedBlockManagerIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的维修工单");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm(
    "彻底删除后无法恢复，确定要删除这些维修工单吗？",
    "提示",
    {
      type: "warning",
    }
  )
    .then(() => {
      deleteUserReal(selectedBlockManagerIds.value);
    })
    .catch(() => {});
};

// 逻辑删除单个维修工单操作
const handleDeleteOne = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(`确定要删除维修工单 ${id} 吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(id);
    })
    .catch(() => {});
};

// 逻辑删除多个维修工单操作
const handleDeleteSelected = () => {
  if (selectedBlockManagerIds.value.length <= 0) {
    ElMessage.error("请选择要删除的维修工单");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("确定要删除这些维修工单吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(selectedBlockManagerIds.value);
    })
    .catch(() => {});
};

// 还原维修工单为未删除状态
const handleRestoreOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定将维修工单${id}移出回收站吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      updateOneMaintenanceOrders({
        maintenanceUpdateDTO: JSON.stringify({ id: id, delFlag: 0 }),
      })
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: res.msg, duration: 1000 });
            setTimeout(() => {
              getData();
            }, 1000);
          }
        })
        .catch(() => {
          ElMessage.error({
            message: "服务器异常，请稍后再试",
            duration: 1000,
          });
        });
    })
    .catch(() => {});
};

// 表格编辑时弹窗和保存
const editVisible = ref(false);

// 表格新增维修工单时弹窗和保存
const addVisible = ref(false);

// 校验规则
const ruleFormRef = ref<FormInstance>();

// 清空新增表格数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

// 展示详细的车辆信息
const carVisible = ref(false);
const carInfo = ref<VehicleInformationItem>({
  id: null,
  models: null,
  licensePlate: null,
  vehicleIdNumber: null,
  brand: null,
  color: null,
  fuelType: null,
  year: null,
  image: null,
});
const showVehicleInfo = (vehicleInformation: VehicleInformationItem) => {
  let id = vehicleInformation.id;
  getVehicleInformationById(id).then((res: any) => {
    if (res.code == 200) {
      carInfo.value = res.data;
      if (res.data.fuelType == "0") {
        carInfo.value.fuelType = "92汽油";
      } else if (res.data.fuelType == "1") {
        carInfo.value.fuelType = "95汽油";
      } else if (res.data.fuelType == "2") {
        carInfo.value.fuelType = "柴油";
      } else if (res.data.fuelType == "3") {
        carInfo.value.fuelType = "新能源";
      }
      carVisible.value = true;
    }
  });
};
// 展示详细的工程师信息
const workerVisible = ref(false);
const workerInfo = ref<MaintenanceWorkerItem | any>({
  id: null,
  realName: null,
  sex: null,
  avatar: null,
  level: null,
  tel: null,
});
const showWorkerVisibleInfo = (
  workerInformation: MaintenanceWorkerItem,
  tel: string
) => {
  let id = workerInformation.id;
  getWorkerById(id).then((res: any) => {
    if (res.code == 200) {
      workerInfo.value = res.data;
      workerInfo.value.tel = tel;
      if (res.data.level == "0") {
        workerInfo.value.level = "初级";
      } else if (res.data.level == "1") {
        workerInfo.value.level = "中级";
      } else if (res.data.level == "2") {
        workerInfo.value.level = "高级";
      }
      if (res.data.sex == "0") {
        workerInfo.value.sex = "男";
      } else if (res.data.sex == "1") {
        workerInfo.value.sex = "女";
      } else if (res.data.sex == "2") {
        workerInfo.value.sex = "未知";
      }
      workerVisible.value = true;
    }
  });
};
// 展示详细的维修工单信息
const commentAndFeesVisible = ref(false);
const commentAndFeesInfo = ref<MaintenanceItem>({
  id: null,
  vehicle: null,
  image: null,
  text: null,
  happendAddress: null,
  towingFees: null,
  maintenanceFees: null,
  fittingFees: null,
  workerId: null,
  shopName: null,
  shopAddress: null,
  shopTel: null,
  status: null,
  comment: null,
  commentStar: null,
  createBy: null,
  createTime: null,
  updateBy: null,
  updateTime: null,
  delFlag: null,
});
const showCommentAndFees = (maintenance: MaintenanceItem) => {
  commentAndFeesInfo.value = maintenance;
  commentAndFeesVisible.value = true;
};

// 展示维修工单所用到的配件信息
const fittingInfoVisible = ref(false);
const fittingInfo = ref<any>({
  name: null,
  model: null,
  num: 0,
  shop: null,
  image: null,
  price: 0,
  unitPrice: 0,
});
const showfittingInfo = (maintenance: MaintenanceItem) => {
  const maintenanceId = maintenance.id;
  getOrderAllFitting({ maintenanceId: maintenanceId }).then((res: any) => {
    if (res.code == 200) {
      fittingInfo.value = res.data;
      fittingInfoVisible.value = true;
    }
  });
};

// 派单处理相关
const chooseWorkerVisible = ref(false);
const workerListToChoose = ref<any>({
  workerList: null,
  id: null,
});
// 派单按钮事件
const handleDispatchOrder = (maintenance: any) => {
  getWorkerWithUser({ status: "1", delFlag: 0 }).then((res) => {
    let temp = res.data.records;
    let result: any[] = [];
    userInformation().then((res) => {
      const region = maintenance.happenedAddress;
      // 过滤出和当前订单地址区域相似的工程师
      temp = temp.filter((item: any) => {
        return region.toLowerCase().includes(item.user.region.toLowerCase());
      });
      for (let i = 0; i < temp.length; i++) {
        result.push(temp[i].maintenanceWorkers);
      }
      workerListToChoose.value.workerList = result;
      workerListToChoose.value.id = maintenance.id;
      chooseWorkerVisible.value = true;
    });
  });
};
// 确定工程师人选事件
const changeOrderStatus = (workerId: any) => {
  console.log(workerId, workerListToChoose.value.id);
  updateOneMaintenanceOrders({
    maintenanceUpdateDTO: JSON.stringify({
      id: workerListToChoose.value.id,
      workerId: workerId,
    }),
  }).then((res: any) => {
    if (res.code == 200) {
      ElMessage.success("派单成功，等待工程师接单");
      handleSelect(activeIndex.value, []);
    }
  });
  chooseWorkerVisible.value = false;
};
</script>

<style scoped>
.handle-box {
  margin-bottom: 20px;
}

.handle-select {
  width: 120px;
}

.handle-input {
  width: 300px;
}
.table {
  width: 100%;
  font-size: 14px;
}
.red {
  color: #f56c6c;
}
.mr10 {
  margin-right: 10px;
}
.table-td-thumb {
  display: block;
  margin: auto;
  width: 40px;
  height: 40px;
}

el-table-column {
  overflow: hidden; /* 隐藏溢出部分 */
  text-overflow: ellipsis; /* 显示省略号 */
  white-space: nowrap; /* 禁止文本换行 */
}
</style>
