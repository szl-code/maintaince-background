<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <!-- 搜索框，用于根据权限ID搜索权限信息 -->
        <el-input
          clearable
          v-model="query.body.id"
          placeholder="权限ID"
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
        ref="multipleTable"
        header-cell-class-name="table-header"
        @selection-change="handleSelectionChange"
      >
        <el-table-column fixed="left" type="selection" width="55" />
        <el-table-column
          prop="id"
          label="ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column min-width="200" label="权限名称" :align="'center'"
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
          prop="path"
          label="路径"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column label="状态" width="120" :align="'center'">
          <template #default="scope">
            <el-tag v-if="scope.row.status == '0'" type="success">正常</el-tag>
            <el-tag v-else-if="scope.row.status == '1'" type="danger"
              >停用</el-tag
            >
            <el-tag v-else type="warning">错误</el-tag>
          </template>
        </el-table-column>
        <el-table-column min-width="220" label="权限说明" :align="'center'">
          <template #default="scope"
            ><span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.remark }}</span
            ></template
          >
        </el-table-column>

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
                @click="handleAuthorize(scope.row)"
              >
                授权
              </el-button>
              <el-button
                text
                :icon="Edit"
                style="color: rgb(37, 159, 37)"
                @click="handleEdit(scope.row)"
              >
                编辑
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
          :current-page="query.formData.current"
          :page-size="query.formData.size"
          :total="pageTotal"
          @current-change="handlePageChange"
        ></el-pagination>
      </div>
    </div>

    <!-- 编辑弹出框，可编辑权限信息 -->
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
        <el-form-item label="权限名称" prop="menuName">
          <el-input v-model="form.menuName"></el-input>
        </el-form-item>
        <el-form-item label="权限路径" prop="path">
          <el-input v-model="form.path"></el-input>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch
            v-model="form.status"
            active-text="启用"
            active-value="0"
            inactive-value="1"
          />
        </el-form-item>
        <el-form-item label="权限说明">
          <el-input type="textarea" v-model="form.remark"></el-input>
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

    <!-- 新增弹出框，可用于添加新的权限 -->
    <el-dialog title="新增" v-model="addVisible" width="30%">
      <el-form
        label-width="110px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="权限名称" prop="menuName">
          <el-input v-model="form.menuName"></el-input>
        </el-form-item>
        <el-form-item label="权限路径" prop="path">
          <el-input v-model="form.path"></el-input>
        </el-form-item>
        <el-form-item label="权限说明">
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
          <el-button type="primary" @click="addMenu(ruleFormRef)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>

    <!-- 授权侧边弹出框 -->
    <el-drawer v-model="drawer" direction="rtl" size="40%">
      <template #header>
        <h3>批量授权</h3>
      </template>
      <template #default>
        <el-form label-width="110px" :model="form" label-position="top">
          <el-form-item label="权限名称">
            <el-input readonly v-model="form.menuName"></el-input>
          </el-form-item>
          <el-form-item label="选择角色">
            <div class="handle-box">
              <!-- 搜索框，用于根据角色ID搜索角色信息 -->
              <el-input
                clearable
                v-model="queryRole.id"
                placeholder="角色ID"
                class="handle-input mr10"
              ></el-input>
              <el-button type="primary" :icon="Search" @click="handleSearchRole"
                >搜索</el-button
              >
            </div>
            <el-table
              max-height="390"
              :data="roleData"
              :border="true"
              class="table"
              ref="multipleTable"
              header-cell-class-name="table-header"
              @selection-change="handleSelectionChange2"
            >
              <el-table-column fixed="left" type="selection" width="55" />
              <el-table-column
                prop="id"
                label="角色ID"
                width="180"
                :align="'center'"
              ></el-table-column>
              <el-table-column
                min-width="200"
                label="角色名称"
                :align="'center'"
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
                min-width="200"
                label="角色说明"
                :align="'center'"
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
            </el-table>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="drawer = false">取 消</el-button>
          <el-button type="primary" @click="confirmClick">提 交</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import {
  addOneMenu,
  addOneMenu2Role,
  deleteMenuRealById,
  getAllPermission,
  getAllRole,
  getPermissionById,
  getRoleById,
  updateOneMenu,
} from "../../api/roleMenu";

import { ref, reactive } from "vue";
import { ElMessage, ElMessageBox, FormInstance } from "element-plus";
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
  formData: {
    current: 1,
    size: 20,
  },
  body: {
    id: null,
    status: null,
  },
});

// 重置数据和页面
const reset = () => {
  location.reload();
};

// 保存展示数据
const tableData = ref<MenuItem[]>([]);
const pageTotal = ref(0);
// 获取表格数据
const getData = () => {
  getAllPermission(query.formData, query.body).then((res: any) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的权限数据
getData();

// 查询操作
const handleSearch = () => {
  if (query.body.id == null) {
    ElMessage.error({ message: "请输入搜索内容", duration: 1500 });
    return;
  } else if (query.body.id == "") {
    ElMessage.error({ message: "搜索内容为空，请重置", duration: 1500 });
    return;
  }
  query.formData.current = 1;
  getPermissionById(query.body.id).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = [res.data];
    } else {
      ElMessage.error({ message: "权限ID不存在", duration: 1000 });
      tableData.value = [];
    }
    pageTotal.value = tableData.value.length;
  });
};

// 分页导航
const handlePageChange = (val: number) => {
  query.formData.current = val;
  getData();
};

// 保存被选中的权限的id
const selectedMenuIds = ref<any[]>([]);

// 多选操作变化时执行的方法
const handleSelectionChange = (val: MenuItem[]) => {
  selectedMenuIds.value = [];
  // 将当前选中的id添加到selectedMenuIds中
  val.forEach(({ id }) => {
    selectedMenuIds.value.push(id);
  });
};

// 调用后端彻底删除api
const deleteMenuReal = (idList: any) => {
  deleteMenuRealById({ idList: idList })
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

// 彻底删除单个权限操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除权限 ${id} 吗？`,
    "提示",
    {
      type: "warning",
    }
  )
    .then(() => {
      deleteMenuReal(id);
    })
    .catch(() => {});
};

// 彻底删除多个权限操作
const handleDeleteSelectedReal = () => {
  if (selectedMenuIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的权限");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("彻底删除后无法恢复，确定要删除这些权限吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteMenuReal(selectedMenuIds.value);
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
  menuName: null,
  path: null,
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

// 新增权限
const handleAdd = () => {
  // 清空待新增的数据
  form.id = null;
  form.menuName = null;
  form.remark = null;
  form.path = null;
  form.status = null;
  addVisible.value = true;
};
// 提交新增的权限信息
const addMenu = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      addOneMenu(form).then((res: any) => {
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

// 编辑权限
const handleEdit = (row: any) => {
  form.id = row.id;
  form.menuName = row.menuName;
  form.remark = row.remark;
  form.path = row.path;
  form.status = row.status;
  editVisible.value = true;
};
// 提交修改后的权限信息
const saveEdit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      updateOneMenu(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success({ message: "修改成功", duration: 1000 });
          editVisible.value = false;
          getData();
        }
      });
    }
  });
};

// 授权相关
const drawer = ref(false);
const roleData = ref<RoleItem[]>([]);
const selectedRoleIds = ref<any[]>([]);
const queryRole = reactive<any>({
  id: null,
});
const handleAuthorize = (row: any) => {
  form.menuName = row.menuName;
  form.id = row.id;
  getAllRole({ size: 999, status: "0" }).then((res: any) => {
    if (res.code == 200) {
      roleData.value = res.data.records;
    }
  });
  drawer.value = true;
};
// 查询操作
const handleSearchRole = () => {
  if (queryRole.id == null || queryRole.id == "") {
    getAllRole({ size: 999, status: "0" }).then((res: any) => {
      if (res.code == 200) {
        roleData.value = res.data.records;
      }
    });
    return;
  }
  getRoleById(queryRole.id).then((res) => {
    if (res.data) {
      roleData.value = [res.data];
    } else {
      roleData.value = [];
    }
  });
};
// 多选操作变化时执行的方法
const handleSelectionChange2 = (val: RoleItem[]) => {
  selectedRoleIds.value = [];
  // 将当前选中的id添加到selectedRoleIds中
  val.forEach(({ id }) => {
    selectedRoleIds.value.push(id);
  });
};
// 提交授权信息
const confirmClick = () => {
  if (selectedRoleIds.value.length <= 0) {
    ElMessage.error({ message: "请选择角色赋权", duration: 1000 });
    return;
  }
  const menuId = form.id;
  for (let index = 0; index < selectedRoleIds.value.length; index++) {
    addOneMenu2Role({
      menuId: menuId,
      roleId: selectedRoleIds.value[index],
    }).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success({
          message: `权限 ${menuId} 授权给角色 ${selectedRoleIds.value[index]} 成功`,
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
