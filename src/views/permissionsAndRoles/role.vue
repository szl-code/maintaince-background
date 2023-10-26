<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <!-- 搜索框，用于根据角色ID搜索角色信息 -->
        <el-input
          clearable
          v-model="query.id"
          placeholder="角色ID"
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
      <!-- 批量物理删除按钮 -->
      <el-button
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
        header-cell-class-name="table-header"
        @selection-change="handleSelectionChange"
      >
        <el-table-column fixed="left" type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="180" :align="'center'" />
        <el-table-column
          prop="name"
          min-width="200"
          label="角色名称"
          :align="'center'"
          show-overflow-tooltip
        />
        <el-table-column label="状态" width="120" :align="'center'">
          <template #default="scope">
            <el-tag v-if="scope.row.status == '0'" type="success">正常</el-tag>
            <el-tag v-else-if="scope.row.status == '1'" type="danger"
              >停用</el-tag
            >
            <el-tag v-else type="warning">错误</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="remark"
          min-width="220"
          label="角色说明"
          :align="'center'"
          show-overflow-tooltip
        />

        <el-table-column
          fixed="right"
          label="操作"
          width="320"
          :align="'center'"
        >
          <template #default="scope">
            <div style="display: flex; justify-content: center">
              <el-button
                text
                :icon="Postcard"
                style="color: rgb(46, 136, 255)"
                @click="handleMembers(scope.row)"
              >
                成员
              </el-button>
              <el-button
                text
                :icon="Edit"
                style="color: rgb(37, 159, 37)"
                @click="handleMenus(scope.row)"
              >
                权限
              </el-button>
              <el-button
                text
                :icon="Delete"
                class="red"
                @click="handleDeleteOneReal(scope.row.id)"
              >
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件，展示数据总条数和总页数 -->
      <div class="pagination">
        <el-pagination
          background
          layout="total, prev, pager, next"
          :current-page="query.current"
          :page-size="query.size"
          :total="pageTotal"
          @current-change="handlePageChange"
        ></el-pagination>
      </div>
    </div>

    <!-- 新增弹出框，可用于添加新的角色 -->
    <el-dialog title="新增" v-model="addVisible" width="30%">
      <el-form
        label-width="110px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="角色说明">
          <el-input type="textarea" v-model="form.remark"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button
          style="position: absolute; left: 50px"
          type="warning"
          @Click="resetForm(ruleFormRef)"
          >清 空</el-button
        >
        <span class="dialog-footer">
          <el-button @click="addVisible = false">取 消</el-button>
          <el-button type="primary" @click="addRole(ruleFormRef)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>

    <!-- 角色成员侧边弹出框 -->
    <el-drawer v-model="drawer1" direction="rtl" size="40%">
      <template #header>
        <h3>角色成员管理</h3>
      </template>
      <template #default>
        <el-form label-width="110px" :model="form" label-position="top">
          <el-form-item label="角色名称">
            <el-input readonly v-model="form.name"></el-input>
          </el-form-item>
          <el-form-item label="选择用户">
            <div class="handle-box">
              <!-- 搜索框，用于根据用户ID搜索用户信息 -->
              <el-input
                clearable
                v-model="queryUser.id"
                placeholder="用户ID"
                class="handle-input mr10"
              ></el-input>
              <el-button type="primary" :icon="Search" @click="handleSearchUser"
                >搜索</el-button
              >
            </div>
            <el-table
              max-height="390"
              :data="userData"
              :border="true"
              class="table"
              header-cell-class-name="table-header"
              @selection-change="handleSelectionChange2"
            >
              <el-table-column fixed="left" type="selection" width="55" />
              <el-table-column
                prop="userId"
                label="用户ID"
                :align="'center'"
              ></el-table-column>
              <el-table-column
                prop="roleId"
                label="角色ID"
                :align="'center'"
              ></el-table-column>
            </el-table>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="drawer1 = false">取 消</el-button>
          <el-button type="primary" @click="confirmClick">提 交</el-button>
        </div>
      </template>
    </el-drawer>

    <!-- 角色权限管理侧边弹出框 -->
    <el-drawer v-model="drawer2" direction="rtl" size="40%">
      <template #header>
        <h3>角色权限管理</h3>
      </template>
      <template #default>
        <el-form label-width="110px" :model="form" label-position="top">
          <el-form-item label="角色名称">
            <el-input readonly v-model="form.name"></el-input>
          </el-form-item>
          <el-form-item label="选择权限">
            <div class="handle-box">
              <!-- 搜索框，用于根据权限ID搜索权限信息 -->
              <el-input
                clearable
                v-model="queryMenu.id"
                placeholder="权限ID"
                class="handle-input mr10"
              ></el-input>
              <el-button type="primary" :icon="Search" @click="handleSearchMenu"
                >搜索</el-button
              >
            </div>
            <el-table
              max-height="390"
              :data="MenuData"
              :border="true"
              class="table"
              ref="multipleTable"
              header-cell-class-name="table-header"
              @selection-change="handleSelectionChange3"
            >
              <el-table-column fixed="left" type="selection" width="55" />
              <el-table-column
                prop="id"
                label="权限ID"
                width="180"
                :align="'center'"
              ></el-table-column>
              <el-table-column
                min-width="200"
                label="权限名称"
                :align="'center'"
                ><template #default="scope"
                  ><span
                    style="
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                    >{{ scope.row.menuName }}</span
                  ></template
                ></el-table-column
              >
              <el-table-column
                min-width="200"
                label="权限说明"
                :align="'center'"
                ><template #default="scope"
                  ><span
                    style="
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                    >{{ scope.row.remark }}</span
                  ></template
                ></el-table-column
              >
            </el-table>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="drawer2 = false">取 消</el-button>
          <el-button type="primary" @click="confirmClick2">提 交</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import {
  addOneRole,
  addOneRoleMenu,
  changeOneRole2User,
  deleteRoleRealById,
  getAllPermission,
  getAllRole,
  getAllUserRole,
  getPermissionById,
  getRoleById,
  getUserRoleById,
} from "../../api/roleMenu";

import { ref, reactive } from "vue";
import { ElMessage, ElMessageBox, ElTable, FormInstance } from "element-plus";
import {
  Delete,
  Edit,
  Refresh,
  Search,
  Plus,
  Postcard,
} from "@element-plus/icons-vue";
import { rules } from "../../utils/rules";
import { MenuItem, RoleItem } from "../../utils/items";

// 查询条件
const query = reactive<any>({
  current: 1,
  size: 20,
  id: null,
  status: null,
});

// 重置数据和页面
const reset = () => {
  location.reload();
};

// 保存展示数据
const tableData = ref<RoleItem[]>([]);
const pageTotal = ref(0);
// 获取表格数据
const getData = () => {
  getAllRole(query).then((res: any) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的权限数据
getData();

// 查询操作
const handleSearch = () => {
  if (query.id == null) {
    ElMessage.error({ message: "请输入搜索内容", duration: 1500 });
    return;
  } else if (query.id == "") {
    ElMessage.error({ message: "搜索内容为空，请重置", duration: 1500 });
    return;
  }
  query.current = 1;
  getRoleById(query.id).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = [res.data];
    } else {
      ElMessage.error({ message: "角色ID不存在", duration: 1000 });
      tableData.value = [];
    }
    pageTotal.value = tableData.value.length;
  });
};

// 分页导航
const handlePageChange = (val: number) => {
  query.current = val;
  getData();
};

// 保存被选中的角色的id
const selectedRoleIds = ref<any[]>([]);

// 多选操作变化时执行的方法
const handleSelectionChange = (val: MenuItem[]) => {
  selectedRoleIds.value = [];
  // 将当前选中的id添加到selectedMenuIds中
  val.forEach(({ id }) => {
    selectedRoleIds.value.push(id);
  });
};

// 调用后端彻底删除api
const deleteRoleReal = (idList: any) => {
  deleteRoleRealById({ idList: idList })
    .then((res: any) => {
      // if (res.code == 200) {
      //   ElMessage.success({ message: res.msg, duration: 1000 });
      //   setTimeout(() => {
      //     getData();
      //   }, 1000);
      // }
    })
    .catch((error) => {
      console.log(error);
      ElMessage.error({ message: "服务器异常，请稍后再试", duration: 1000 });
    })
    .finally(() => {
      getData();
    });
};

// 彻底删除单个角色操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除角色 ${id} 吗？`,
    "提示",
    {
      type: "warning",
    }
  )
    .then(() => {
      deleteRoleReal(id);
    })
    .catch(() => {});
};

// 彻底删除多个角色操作
const handleDeleteSelectedReal = () => {
  if (selectedRoleIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的角色");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("彻底删除后无法恢复，确定要删除这些角色吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteRoleReal(selectedRoleIds.value);
    })
    .catch(() => {});
};

// 表格编辑时弹窗和保存
const editVisible = ref(false);

// 表格新增角色时弹窗和保存
const addVisible = ref(false);

// 编辑和新增表格的数据
var form = reactive<any>({
  id: null,
  name: null,
  status: null,
  remark: null,
});

// 校验规则
const ruleFormRef = ref<FormInstance>();

// 清空新增表格数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

// 新增角色
const handleAdd = () => {
  // 清空待新增的数据
  form.id = null;
  form.name = null;
  form.remark = null;
  form.status = null;
  addVisible.value = true;
};
// 提交新增的角色信息
const addRole = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      addOneRole(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success({ message: "新增成功", duration: 500 });
          addVisible.value = false;
          setTimeout(() => {
            location.reload();
          }, 500);
        }
      });
    }
  });
};

// 角色成员管理相关
const drawer1 = ref(false);
// 展示数据的结构
interface UserRoleItem {
  userId: string | null;
  roleId: string | null;
}
const userData = ref<UserRoleItem[]>([]);
const selectedUserIds = ref<any[]>([]);
const queryUser = reactive<any>({
  id: null,
});
const handleMembers = (row: any) => {
  form.name = row.name;
  form.id = row.id;
  getAllUserRole({ size: 9999 }, {}).then((res: any) => {
    if (res.code == 200) {
      userData.value = res.data.records;
    }
  });
  drawer1.value = true;
};
// 查询操作
const handleSearchUser = () => {
  if (queryUser.id == null || queryUser.id == "") {
    getAllUserRole({ size: 9999 }, {}).then((res: any) => {
      if (res.code == 200) {
        userData.value = res.data.records;
      }
    });
    return;
  }
  getUserRoleById(queryUser.id).then((res) => {
    if (res.data) {
      userData.value = [res.data];
    } else {
      userData.value = [];
    }
  });
};
// 多选操作变化时执行的方法
const handleSelectionChange2 = (val: UserRoleItem[]) => {
  selectedUserIds.value = [];
  // 将当前选中的userId添加到selecteduserIds中
  val.forEach(({ userId }) => {
    selectedUserIds.value.push(userId);
  });
};
// 提交授权信息
const confirmClick = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error({ message: "请选择用户赋权", duration: 1000 });
    return;
  }
  const roleId = form.id;
  for (let index = 0; index < selectedUserIds.value.length; index++) {
    changeOneRole2User({
      userId: selectedUserIds.value[index],
      roleId: roleId,
    }).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success({
          message: `修改用户 ${selectedUserIds.value[index]} 的角色为 ${roleId} 成功`,
          duration: 500,
        });
      }
    });
  }
};

// 角色权限管理相关
const multipleTable = ref<InstanceType<typeof ElTable>>();
const drawer2 = ref(false);
const MenuData = ref<MenuItem[]>([]);
const selectedMenuIds = ref<any[]>([]);
const queryMenu = reactive<any>({
  id: null,
});
const handleMenus = (row: any) => {
  form.name = row.name;
  form.id = row.id;
  getAllPermission({ size: 9999 }, {}).then((res: any) => {
    if (res.code == 200) {
      MenuData.value = res.data.records;
      let row1 = MenuData.value[0];
      console.log(row1);
    }
  });
  drawer2.value = true;
};
// 查询操作
const handleSearchMenu = () => {
  if (queryMenu.id == null || queryMenu.id == "") {
    getAllPermission({ size: 9999 }, {}).then((res: any) => {
      if (res.code == 200) {
        MenuData.value = res.data.records;
      }
    });
    return;
  }
  getPermissionById(queryMenu.id).then((res) => {
    if (res.data) {
      MenuData.value = [res.data];
    } else {
      MenuData.value = [];
    }
  });
};
// 多选操作变化时执行的方法
const handleSelectionChange3 = (val: RoleItem[]) => {
  selectedMenuIds.value = [];
  // 将当前选中的id添加到selectedMenuIds中
  val.forEach(({ id }) => {
    selectedMenuIds.value.push(id);
  });
};
// 提交授权信息
const confirmClick2 = () => {
  if (selectedMenuIds.value.length <= 0) {
    ElMessage.error({ message: "请选择权限", duration: 1000 });
    return;
  }
  const roleId = form.id;
  for (let index = 0; index < selectedMenuIds.value.length; index++) {
    addOneRoleMenu({
      menuId: selectedMenuIds.value[index],
      roleId: roleId,
    }).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success({
          message: `赋予角色 ${roleId} 以权限 ${selectedMenuIds.value[index]} 成功`,
          duration: 500,
        });
      }
    });
  }
};
</script>

<style scoped>
.handle-box {
  margin-bottom: 20px;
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
