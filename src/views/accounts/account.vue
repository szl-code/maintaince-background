<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <!-- 搜索框，用于根据账目ID搜索账目信息 -->
        <el-input
          clearable
          v-model="query.id"
          placeholder="账目ID"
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
        <el-menu-item index="2">保证金</el-menu-item>
        <el-menu-item index="3">维修服务费</el-menu-item>
        <el-menu-item index="4">保养服务费</el-menu-item>
        <el-menu-item index="5">维修配件费</el-menu-item>
        <el-menu-item index="6">保养配件费</el-menu-item>
        <el-menu-item index="7">拖车费</el-menu-item>
      </el-menu>
      <!-- 批量逻辑删除按钮 -->
      <!-- 数据展示表格 -->
      <el-table max-height="450" :data="tableData" :border="true" class="table">
        <el-table-column
          prop="id"
          label="ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="140" label="收入类型" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.incomeType == '0'">保证金</div>
            <div v-else-if="scope.row.incomeType == '1'">维修服务</div>
            <div v-else-if="scope.row.incomeType == '2'">保养服务</div>
            <div v-else-if="scope.row.incomeType == '3'">维修配件费</div>
            <div v-else-if="scope.row.incomeType == '4'">保养配件费</div>
            <div v-else-if="scope.row.incomeType == '5'">拖车费</div>
            <div v-else>其他费用</div>
          </template>
        </el-table-column>
        <el-table-column width="120" label="预收入" :align="'center'"
          ><template #default="scope">
            <div>￥{{ scope.row.prePrice }}</div>
          </template></el-table-column
        >
        <el-table-column
          prop="percentageOfCuts"
          label="抽成比"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="120" label="利润" :align="'center'"
          ><template #default="scope">
            <div>￥{{ scope.row.profit }}</div>
          </template></el-table-column
        >
        <el-table-column
          width="180"
          :align="'center'"
          prop="createId"
          label="来源ID"
        ></el-table-column>
        <el-table-column width="160" :align="'center'" label="创建时间">
          <template #default="scope">
            {{ timeFormate(scope.row.createTime) }}
          </template>
        </el-table-column>

        <el-table-column
          width="180"
          :align="'center'"
          prop="updateBy"
          label="更新者"
        ></el-table-column>
        <el-table-column width="160" :align="'center'" label="更新时间">
          <template #default="scope">
            {{ timeFormate(scope.row.updateTime) }}
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件，展示数据总条数和总页数 -->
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";

import { Refresh, Search } from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import { getAccountsById, getAllAccounts } from "../../api/accounts";
import { ElMessage } from "element-plus";

// 展示数据的结构
interface TableItem {
  id: string | null;
  incomeType: string | null;
  prePrice: number | null;
  percentageOfCuts: number | null;
  profit: number | null;
  createId: string | null;
  createTime: string | null;
  updateBy: string | null;
  updateTime: string | null;
  delFlag: number | null;
}

// 查询条件
const query = reactive<any>({
  id: null,
  pageNum: 1,
  pageSize: 20,
  incomeType: null,
});

// 重置数据和页面
const reset = () => {
  location.reload();
};

// 保存展示数据
const tableData = ref<TableItem[]>([]);
const pageTotal = ref(0);
// 获取表格数据
const getData = () => {
  getAllAccounts(query).then((res) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的账目数据
getData();

// 默认选中的菜单下标
const activeIndex = ref("1");
// 顶部菜单切换时会触发以下的 handleSelect 函数/方法
const handleSelect = (key: string, keyPath: string[]) => {
  query.delFlag = null;
  if (key === "1") {
    query.incomeType = null;
  } else if (key === "2") {
    query.incomeType = "0";
  } else if (key === "3") {
    query.incomeType = "1";
  } else if (key === "4") {
    query.incomeType = "2";
  } else if (key === "5") {
    query.incomeType = "3";
  } else if (key === "6") {
    query.incomeType = "4";
  } else if (key === "7") {
    query.incomeType = "5";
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
  getAccountsById(query.id).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = [res.data];
    } else {
      ElMessage.error({ message: "账目ID不存在", duration: 1000 });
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
</style>
