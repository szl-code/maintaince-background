<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <!-- 搜索框，用于根据维修厂ID搜索维修厂信息 -->
        <el-input
          clearable
          v-model="query.id"
          placeholder="维修厂ID"
          class="handle-input mr10"
        ></el-input>
        <el-button type="primary" :icon="Search" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="primary" :icon="Plus" @click="handleAdd"
          >新增</el-button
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
        <el-menu-item index="2">正常</el-menu-item>
        <el-menu-item index="3">回收站</el-menu-item>
      </el-menu>
      <!-- 批量逻辑删除按钮 -->
      <el-button
        v-if="activeIndex != '3'"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelected"
        >批量删除</el-button
      >
      <!-- 批量物理删除按钮 -->
      <el-button
        v-if="activeIndex == '3'"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelectedReal"
        >批量彻底删除</el-button
      >
      <!-- 数据展示表格 -->
      <el-table
        max-height="450"
        :data="tableData"
        :border="true"
        class="table"
        ref="multipleTable"
        header-cell-class-name="table-header"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          v-if="['2', '3'].includes(activeIndex)"
          fixed="left"
          type="selection"
          width="55"
        />
        <el-table-column
          prop="id"
          label="ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column min-width="200" label="维修厂名称" :align="'center'"
          ><template #default="scope"
            ><span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.name }}</span
            ></template
          ></el-table-column
        >
        <el-table-column
          width="140"
          prop="tel"
          label="电话号码"
          :align="'center'"
        ></el-table-column>
        <el-table-column label="图片" :align="'center'">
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
          width="180"
          :align="'center'"
          prop="createBy"
          label="创建者"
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

        <el-table-column width="90" label="是否删除" :align="'center'">
          <template #default="scope">
            <div
              style="display: flex; align-item: center; justify-content: center"
            >
              <el-icon v-if="scope.row.delFlag === 1" color="#0fb900" :size="20"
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
              <div v-if="scope.row.delFlag == 0 && activeIndex != '3'">
                <el-button text :icon="Edit" @click="handleEdit(scope.row)">
                  编辑
                </el-button>
              </div>
              <div v-if="scope.row.delFlag == 0">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOne(scope.row.id)"
                >
                  删除
                </el-button>
              </div>
              <div v-if="scope.row.delFlag == 1">
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Switch"
                  @click="handleRestoreOne(scope.row.id)"
                >
                  还原
                </el-button>
              </div>
              <div v-if="scope.row.delFlag == 1">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOneReal(scope.row.id)"
                >
                  彻底删除
                </el-button>
              </div>
            </div>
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

    <!-- 编辑弹出框，可编辑维修厂部分信息 -->
    <el-dialog title="编辑" v-model="editVisible" width="30%">
      <el-form
        label-width="110px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="ID">
          <el-input readonly v-model="form.id"></el-input>
        </el-form-item>
        <el-form-item label="维修厂图片">
          <el-upload>
            <el-avatar :size="80" :src="form.image" />
          </el-upload>
        </el-form-item>
        <el-form-item label="维修厂名称" prop="name">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="电话号码" prop="tel">
          <el-input v-model="form.tel"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="editVisible = false">取 消</el-button>
          <el-button type="primary" @click="saveEdit(ruleFormRef)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>

    <!-- 新增弹出框，可用于添加新的普通维修厂 -->
    <el-dialog title="新增" v-model="addVisible" width="30%">
      <el-form
        label-width="110px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="维修厂图片">
          <el-upload>
            <el-avatar :size="80" />
          </el-upload>
        </el-form-item>
        <el-form-item label="电话号码" prop="tel">
          <el-input v-model="form.tel"></el-input>
        </el-form-item>
        <el-form-item label="维修厂名称" prop="name">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button
          style="position: absolute; left: 50px"
          type="warning"
          @Click="resetForm(ruleFormRef)"
          >清空</el-button
        >
        <span class="dialog-footer">
          <el-button @click="addVisible = false">取 消</el-button>
          <el-button type="primary" @click="addUser(ruleFormRef)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage, ElMessageBox, FormInstance } from "element-plus";
import {
  getAllRepairShop,
  deleteRepairShopById,
  deleteRepairShopRealById,
  updateOneRepairShop,
  getRepairShopById,
  addOneRepairShop,
} from "../../api/repairShops";
import {
  Delete,
  Edit,
  Switch,
  Refresh,
  CircleCheckFilled,
  CircleCloseFilled,
  Search,
  Plus,
} from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import { rules } from "../../utils/rules";

// 展示数据的结构
interface TableItem {
  id: string | null;
  name: string | null;
  tel: string | null;
  image: string | null;
  createBy: string | null;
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
  delFlag: null,
  name: null,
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
  getAllRepairShop(query).then((res) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的维修厂数据
getData();

// 默认选中的菜单下标
const activeIndex = ref("1");
// 顶部菜单切换时会触发以下的 handleSelect 函数/方法
const handleSelect = (key: string, keyPath: string[]) => {
  if (key === "1") {
    query.delFlag = null;
  } else if (key === "2") {
    query.delFlag = 0;
  } else if (key === "3") {
    query.delFlag = 1;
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
  getRepairShopById(query.id).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = [res.data];
    } else {
      ElMessage.error({ message: "维修厂ID不存在", duration: 1000 });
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

// 保存被选中的user的id
const selectedUserIds = ref<any[]>([]);

// 多选操作变化时执行的方法
const handleSelectionChange = (val: TableItem[]) => {
  selectedUserIds.value = [];
  // 将当前选中的id添加到selectedUserIds中
  val.forEach(({ id }) => {
    selectedUserIds.value.push(id);
  });
};

// 调用后端逻辑删除api
const deleteUser = (idList: any) => {
  deleteRepairShopById({ idList: idList })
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
  deleteRepairShopRealById({ idList: idList })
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

// 彻底删除单个维修厂操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除维修厂 ${id} 吗？`,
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

// 彻底删除多个维修厂操作
const handleDeleteSelectedReal = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的维修厂");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("彻底删除后无法恢复，确定要删除这些维修厂吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUserReal(selectedUserIds.value);
    })
    .catch(() => {});
};

// 逻辑删除单个维修厂操作
const handleDeleteOne = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(`确定要删除维修厂 ${id} 吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(id);
    })
    .catch(() => {});
};

// 逻辑删除多个维修厂操作
const handleDeleteSelected = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要删除的维修厂");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("确定要删除这些维修厂吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(selectedUserIds.value);
    })
    .catch(() => {});
};

// 还原维修厂为未删除状态
const handleRestoreOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定将维修厂${id}移出回收站吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      updateOneRepairShop({
        repairShop: JSON.stringify({ id: id, delFlag: 0 }),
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

// 表格新增维修厂时弹窗和保存
const addVisible = ref(false);

// 编辑和新增表格的数据
var form = reactive<any>({
  id: null,
  name: null,
  tel: null,
  image: null,
});

// 校验规则
const ruleFormRef = ref<FormInstance>();

// 清空新增表格数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

// 新增维修厂
const handleAdd = () => {
  form.id = null;
  form.name = null;
  form.tel = null;
  form.image = "";
  addVisible.value = true;
};

// 提交新增的维修厂信息
const addUser = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      addOneRepairShop({ repairShop: JSON.stringify(form) }).then(
        (res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "新增成功", duration: 500 });
            addVisible.value = false;
            setTimeout(() => {
              location.reload();
            }, 500);
          }
        }
      );
    }
  });
};

// 编辑维修厂
const handleEdit = (row: any) => {
  form.id = row.id;
  form.name = row.name;
  form.tel = row.tel;
  form.image = null;
  editVisible.value = true;
};
// 提交修改后的维修厂信息
const saveEdit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      form.email = form.email ? form.email : null;
      updateOneRepairShop({ repairShop: JSON.stringify(form) }).then(
        (res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "修改成功", duration: 1000 });
            editVisible.value = false;
            getData();
          }
        }
      );
    }
  });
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
<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <!-- 搜索框，用于根据维修厂ID搜索维修厂信息 -->
        <el-input
          clearable
          v-model="query.id"
          placeholder="维修厂ID"
          class="handle-input mr10"
        ></el-input>
        <el-button type="primary" :icon="Search" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="primary" :icon="Plus" @click="handleAdd"
          >新增</el-button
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
        <el-menu-item index="2">正常</el-menu-item>
        <el-menu-item index="3">回收站</el-menu-item>
      </el-menu>
      <!-- 批量逻辑删除按钮 -->
      <el-button
        v-if="activeIndex != '3'"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelected"
        >批量删除</el-button
      >
      <!-- 批量物理删除按钮 -->
      <el-button
        v-if="activeIndex == '3'"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelectedReal"
        >批量彻底删除</el-button
      >
      <!-- 数据展示表格 -->
      <el-table
        max-height="450"
        :data="tableData"
        :border="true"
        class="table"
        ref="multipleTable"
        header-cell-class-name="table-header"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          v-if="['2', '3'].includes(activeIndex)"
          fixed="left"
          type="selection"
          width="55"
        />
        <el-table-column
          prop="id"
          label="ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column min-width="200" label="维修厂名称" :align="'center'"
          ><template #default="scope"
            ><span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.name }}</span
            ></template
          ></el-table-column
        >
        <el-table-column
          width="140"
          prop="tel"
          label="电话号码"
          :align="'center'"
        ></el-table-column>
        <el-table-column label="图片" :align="'center'">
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
          width="180"
          :align="'center'"
          prop="createBy"
          label="创建者"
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

        <el-table-column width="90" label="是否删除" :align="'center'">
          <template #default="scope">
            <div
              style="display: flex; align-item: center; justify-content: center"
            >
              <el-icon v-if="scope.row.delFlag === 1" color="#0fb900" :size="20"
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
              <div v-if="scope.row.delFlag == 0 && activeIndex != '3'">
                <el-button text :icon="Edit" @click="handleEdit(scope.row)">
                  编辑
                </el-button>
              </div>
              <div v-if="scope.row.delFlag == 0">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOne(scope.row.id)"
                >
                  删除
                </el-button>
              </div>
              <div v-if="scope.row.delFlag == 1">
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Switch"
                  @click="handleRestoreOne(scope.row.id)"
                >
                  还原
                </el-button>
              </div>
              <div v-if="scope.row.delFlag == 1">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOneReal(scope.row.id)"
                >
                  彻底删除
                </el-button>
              </div>
            </div>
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

    <!-- 编辑弹出框，可编辑维修厂部分信息 -->
    <el-dialog title="编辑" v-model="editVisible" width="30%">
      <el-form
        label-width="110px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="ID">
          <el-input readonly v-model="form.id"></el-input>
        </el-form-item>
        <el-form-item label="维修厂图片">
          <el-upload>
            <el-avatar :size="80" :src="form.image" />
          </el-upload>
        </el-form-item>
        <el-form-item label="维修厂名称" prop="name">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="电话号码" prop="tel">
          <el-input v-model="form.tel"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="editVisible = false">取 消</el-button>
          <el-button type="primary" @click="saveEdit(ruleFormRef)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>

    <!-- 新增弹出框，可用于添加新的普通维修厂 -->
    <el-dialog title="新增" v-model="addVisible" width="30%">
      <el-form
        label-width="110px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="维修厂图片">
          <el-upload>
            <el-avatar :size="80" />
          </el-upload>
        </el-form-item>
        <el-form-item label="电话号码" prop="tel">
          <el-input v-model="form.tel"></el-input>
        </el-form-item>
        <el-form-item label="维修厂名称" prop="name">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button
          style="position: absolute; left: 50px"
          type="warning"
          @Click="resetForm(ruleFormRef)"
          >清空</el-button
        >
        <span class="dialog-footer">
          <el-button @click="addVisible = false">取 消</el-button>
          <el-button type="primary" @click="addUser(ruleFormRef)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage, ElMessageBox, FormInstance } from "element-plus";
import {
  getAllRepairShop,
  deleteRepairShopById,
  deleteRepairShopRealById,
  updateOneRepairShop,
  getRepairShopById,
  addOneRepairShop,
} from "../../api/repairShops";
import {
  Delete,
  Edit,
  Switch,
  Refresh,
  CircleCheckFilled,
  CircleCloseFilled,
  Search,
  Plus,
} from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import { rules } from "../../utils/rules";

// 展示数据的结构
interface TableItem {
  id: string | null;
  name: string | null;
  tel: string | null;
  image: string | null;
  createBy: string | null;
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
  delFlag: null,
  name: null,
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
  getAllRepairShop(query).then((res) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的维修厂数据
getData();

// 默认选中的菜单下标
const activeIndex = ref("1");
// 顶部菜单切换时会触发以下的 handleSelect 函数/方法
const handleSelect = (key: string, keyPath: string[]) => {
  if (key === "1") {
    query.delFlag = null;
  } else if (key === "2") {
    query.delFlag = 0;
  } else if (key === "3") {
    query.delFlag = 1;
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
  getRepairShopById(query.id).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = [res.data];
    } else {
      ElMessage.error({ message: "维修厂ID不存在", duration: 1000 });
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

// 保存被选中的user的id
const selectedUserIds = ref<any[]>([]);

// 多选操作变化时执行的方法
const handleSelectionChange = (val: TableItem[]) => {
  selectedUserIds.value = [];
  // 将当前选中的id添加到selectedUserIds中
  val.forEach(({ id }) => {
    selectedUserIds.value.push(id);
  });
};

// 调用后端逻辑删除api
const deleteUser = (idList: any) => {
  deleteRepairShopById({ idList: idList })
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
  deleteRepairShopRealById({ idList: idList })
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

// 彻底删除单个维修厂操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除维修厂 ${id} 吗？`,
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

// 彻底删除多个维修厂操作
const handleDeleteSelectedReal = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的维修厂");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("彻底删除后无法恢复，确定要删除这些维修厂吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUserReal(selectedUserIds.value);
    })
    .catch(() => {});
};

// 逻辑删除单个维修厂操作
const handleDeleteOne = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(`确定要删除维修厂 ${id} 吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(id);
    })
    .catch(() => {});
};

// 逻辑删除多个维修厂操作
const handleDeleteSelected = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要删除的维修厂");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("确定要删除这些维修厂吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(selectedUserIds.value);
    })
    .catch(() => {});
};

// 还原维修厂为未删除状态
const handleRestoreOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定将维修厂${id}移出回收站吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      updateOneRepairShop({
        repairShop: JSON.stringify({ id: id, delFlag: 0 }),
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

// 表格新增维修厂时弹窗和保存
const addVisible = ref(false);

// 编辑和新增表格的数据
var form = reactive<any>({
  id: null,
  name: null,
  tel: null,
  image: null,
});

// 校验规则
const ruleFormRef = ref<FormInstance>();

// 清空新增表格数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

// 新增维修厂
const handleAdd = () => {
  form.id = null;
  form.name = null;
  form.tel = null;
  form.image = "";
  addVisible.value = true;
};

// 提交新增的维修厂信息
const addUser = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      addOneRepairShop({ repairShop: JSON.stringify(form) }).then(
        (res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "新增成功", duration: 500 });
            addVisible.value = false;
            setTimeout(() => {
              location.reload();
            }, 500);
          }
        }
      );
    }
  });
};

// 编辑维修厂
const handleEdit = (row: any) => {
  form.id = row.id;
  form.name = row.name;
  form.tel = row.tel;
  form.image = null;
  editVisible.value = true;
};
// 提交修改后的维修厂信息
const saveEdit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      form.email = form.email ? form.email : null;
      updateOneRepairShop({ repairShop: JSON.stringify(form) }).then(
        (res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "修改成功", duration: 1000 });
            editVisible.value = false;
            getData();
          }
        }
      );
    }
  });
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
