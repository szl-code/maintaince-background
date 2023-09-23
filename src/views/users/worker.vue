<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <el-input
          clearable
          v-model="query.id"
          placeholder="维修工ID"
          class="handle-input mr10"
        ></el-input>
        <el-button type="primary" :icon="Search" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="success" :icon="Refresh" @click="reset"
          >重置</el-button
        >
      </div>
      <el-menu
        style="margin-bottom: 20px"
        :default-active="activeIndex"
        class="el-menu-demo"
        mode="horizontal"
        @select="handleSelect"
      >
        <el-menu-item index="1">全部</el-menu-item>
        <el-menu-item index="2">正常</el-menu-item>
        <el-menu-item index="3">已停用</el-menu-item>
        <el-menu-item index="4">回收站</el-menu-item>
      </el-menu>
      <el-button
        v-if="activeIndex != '4'"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelected"
        >批量删除</el-button
      >
      <el-button
        v-else
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelectedReal"
        >批量彻底删除</el-button
      >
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
          label="维修工ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column min-width="100" label="姓名" :align="'center'"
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
        <el-table-column width="60" label="性别" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.sex == '0'">男</div>
            <div v-else-if="scope.row.sex == '1'">女</div>
            <div v-else>未知</div>
          </template>
        </el-table-column>
        <el-table-column
          width="180"
          prop="idCard"
          label="身份证号"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="120"
          prop="tel"
          label="手机号"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="180"
          prop="email"
          label="邮箱"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="70" label="状态" :align="'center'">
          <template #default="scope">
            <el-tag v-if="scope.row.status === '0'" :type="'success'"
              >正常</el-tag
            ><el-tag v-else :type="'danger'">停用</el-tag>
          </template>
        </el-table-column>
        <el-table-column width="60" label="技能等级" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.level == '0'">初级</div>
            <div v-else-if="scope.row.level == '1'">中级</div>
            <div v-else-if="scope.row.level == '2'">高级</div>
          </template>
        </el-table-column>
        <el-table-column
          width="180"
          prop="region"
          label="所属区域"
          :align="'center'"
        ></el-table-column>
        <el-table-column label="工作照" :align="'center'">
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
        <el-table-column label="技能等级证书" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.certificate"
              :z-index="10"
              :preview-src-list="[scope.row.certificate]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column width="100" label="保证金" :align="'center'">
          <template #default="scope">
            <div>￥{{ scope.row.deposit }}</div>
          </template>
        </el-table-column>
        <el-table-column width="60" label="星级评分" :align="'center'">
          <template #default="scope">
            <div
              style="
                display: flex;
                align-items: center;
                justify-content: center;
              "
            >
              <el-icon color="#ff9900" :size="20"><StarFilled /></el-icon>
              <div>{{ scope.row.commentStar }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="commentNum"
          label="评分人数"
          :align="'center'"
          width="60"
        ></el-table-column>

        <el-table-column
          prop="userId"
          label="用户ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column label="头像" :align="'center'">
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
        <el-table-column
          prop="nickName"
          label="昵称"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="160" :align="'center'" label="创建时间">
          <template #default="scope">
            {{ timeFormate(scope.row.createTime) }}
          </template>
        </el-table-column>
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
              <div v-if="scope.row.status == 0 && scope.row.delFlag == 0">
                <el-button text :icon="Edit" @click="handleEdit(scope.row)">
                  编辑
                </el-button>
              </div>
              <div v-if="scope.row.status == 1 && scope.row.delFlag == 0">
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Unlock"
                  @click="handleUnlockOne(scope.row)"
                >
                  解冻
                </el-button>
              </div>
              <div>
                <div v-if="scope.row.status == 0 && scope.row.delFlag == 0">
                  <el-button
                    class="red"
                    text
                    :icon="Lock"
                    @click="handleLockOne(scope.row)"
                  >
                    冻结
                  </el-button>
                </div>
                <div v-if="scope.row.delFlag == 0">
                  <el-button
                    text
                    :icon="Delete"
                    class="red"
                    @click="handleDeleteOne(scope.row)"
                  >
                    删除
                  </el-button>
                </div>
              </div>
              <div v-if="scope.row.delFlag == 1">
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Switch"
                  @click="handleRestoreOne(scope.row)"
                >
                  还原
                </el-button>
              </div>
              <div v-if="scope.row.delFlag == 1">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOneReal(scope.row)"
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

    <!-- 编辑弹出框 -->
    <el-dialog title="编辑" v-model="editVisible" width="30%">
      <el-form
        label-width="70px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="维修工ID">
          <el-input readonly v-model="form.workerId"></el-input> </el-form-item
        ><el-form-item label="绑定的用户ID">
          <el-input readonly v-model="form.workerId"></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="realName">
          <el-input v-model="form.realName"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email"></el-input>
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group v-model="form.sex">
            <el-radio label="0">男</el-radio>
            <el-radio label="1">女</el-radio>
            <el-radio label="2">未知</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="头像">
          <el-upload>
            <el-avatar :size="80" :src="form.avatar" />
          </el-upload>
        </el-form-item>
        <el-form-item label="昵称" prop="nickName">
          <el-input v-model="form.nickName"></el-input>
        </el-form-item>
        <el-form-item label="真实姓名" prop="realName">
          <el-input v-model="form.realName"></el-input>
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

    <!-- 新增弹出框 -->
    <el-dialog title="新增" v-model="addVisible" width="30%">
      <el-form
        label-width="80px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="手机号" prop="tel">
          <el-input v-model="form.tel"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            type="password"
            show-password
            v-model="form.password"
          ></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email"></el-input>
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group v-model="form.sex">
            <el-radio label="0">男</el-radio>
            <el-radio label="1">女</el-radio>
            <el-radio label="2">未知</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="form.nickName"></el-input>
        </el-form-item>
        <el-form-item label="真实姓名">
          <el-input v-model="form.realName"></el-input>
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
import { ElMessage, ElMessageBox, FormInstance, FormRules } from "element-plus";
import {
  getAllWorker,
  deleteWorkerById,
  deleteWorkerRealById,
  updateOneWorker,
  getWorkerById,
  addOneWorker,
} from "../../api/workers";
import {
  Delete,
  Unlock,
  Lock,
  Edit,
  Switch,
  Refresh,
  CircleCheckFilled,
  CircleCloseFilled,
  Search,
  StarFilled,
} from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import { rules } from "../../utils/rules";

// 展示数据的结构
interface UserItem {
  id: string | null;
  nickName: string | null;
  status: string | null;
  email: string | null;
  tel: string | null;
  password: string | null;
  sex: string | null;
  avatar: string | null;
  realName: string | null;
  userType: string | null;
  // 负责区域
  region: string | null;
  createBy: string | null;
  createTime: string | null;
  updateBy: string | null;
  updateTime: string | null;
  delFlag: number | null;
  maintenanceWorkerId: string | null;
}
interface WorkerItem {
  id: string | null;
  status: string | null;
  idCard: string | null;
  // 真实姓名
  realName: string | null;
  sex: string | null;
  // 工作照
  avatar: string | null;
  // 技能等级证书电子照片
  certificate: string | null;

  level: string | null;
  deposit: number | null;
  commentStar: number | null;
  commentNum: number | null;
  createBy: string | null;
  createTime: string | null;
  updateBy: string | null;
  updateTime: string | null;
  delFlag: number | null;
}
interface TableItem {
  tt: WorkerItem | null;
  id: string | null;
  userId: string | null;
  status: string | null;
  idCard: string | null;
  tel: string | null;
  // 真实姓名
  realName: string | null;
  // 负责区域
  region: string | null;
  sex: string | null;
  // 用户头像
  avatar: string | null;
  // 工作照
  workPhotos: string | null;
  // 技能等级证书电子照片
  certificate: string | null;
  // 昵称
  nickName: string | null;
  email: string | null;
  userType: string | null;

  level: string | null;
  deposit: number | null;
  commentStar: number | null;
  commentNum: number | null;
  createBy: string | null;
  createTime: string | null;
  updateBy: string | null;
  updateTime: string | null;
  delFlag: number | null;
}

// 查询条件
const query = reactive<any>({
  workerId: null,
  pageNum: 1,
  pageSize: 20,
  level: null,
  region: null,
  delFlag: null,
  status: null,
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
  getAllWorker(query).then((res) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的用户数据
getData();

// 默认选中的菜单下标
const activeIndex = ref("1");
const handleSelect = (key: string, keyPath: string[]) => {
  if (key === "1") {
    query.delFlag = null;
    query.status = null;
  } else if (key === "2") {
    query.delFlag = 0;
    query.status = 0;
  } else if (key === "3") {
    query.delFlag = 0;
    query.status = 1;
  } else if (key === "4") {
    query.delFlag = 1;
    query.status = null;
  }
  query.pageNum = 1;
  activeIndex.value = key;
  getData();
};

// 查询操作
const handleSearch = () => {
  if (query.workerId == null) {
    ElMessage.error({ message: "请输入搜索内容", duration: 1500 });
    return;
  } else if (query.workerId == "") {
    ElMessage.info({ message: "搜索内容为空，请重置", duration: 1500 });
    return;
  }
  query.pageNum = 1;
  activeIndex.value = "1";
  getWorkerById(query.workerId).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = [res.data];
    } else {
      ElMessage.error({ message: "维修工ID不存在", duration: 1000 });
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
  deleteWorkerById({ idList: idList })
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
  deleteWorkerRealById({ idList: idList })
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

// 彻底删除单个用户操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除用户 ${id} 吗？`,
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

// 彻底删除多个用户操作
const handleDeleteSelectedReal = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的用户");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("彻底删除后无法恢复，确定要删除这些用户吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUserReal(selectedUserIds.value);
    })
    .catch(() => {});
};

// 逻辑删除单个用户操作
const handleDeleteOne = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(`确定要删除用户 ${id} 吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(id);
    })
    .catch(() => {});
};

// 逻辑删除多个用户操作
const handleDeleteSelected = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要删除的用户");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("确定要删除这些用户吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(selectedUserIds.value);
    })
    .catch(() => {});
};

// 冻结用户
const handleLockOne = (id: string) => {
  // 二次确认冻结
  ElMessageBox.confirm(`确定要冻结用户${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append("maintenanceWorker", JSON.stringify({ id: id, status: 1 }));
      updateOneWorker(data)
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "冻结用户成功", duration: 1000 });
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

// 解冻用户
const handleUnlockOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定要解冻用户${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append("maintenanceWorker", JSON.stringify({ id: id, status: 0 }));
      updateOneWorker(data)
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "解冻用户成功", duration: 1000 });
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

// 还原用户为未删除状态
const handleRestoreOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定将用户${id}移出回收站吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append("maintenanceWorker", JSON.stringify({ id: id, delFlag: 0 }));
      updateOneWorker(data)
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

// 表格新增用户时弹窗和保存
const addVisible = ref(false);

// 编辑和新增表格的数据
var form = reactive<any>({
  id: null,
  nickName: null,
  password: null,
  email: null,
  tel: null,
  sex: null,
  avatar: null,
  realName: null,
});

// 校验规则
const ruleFormRef = ref<FormInstance>();

// 清空新增表格数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

// 新增用户
const handleAdd = () => {
  form.nickName = null;
  form.email = null;
  form.password = null;
  form.tel = null;
  form.sex = "0";
  form.avatar = null;
  form.realName = null;
  addVisible.value = true;
};

// 提交新增的用户信息
const addUser = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      addOneWorker(form).then((res: any) => {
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

// 编辑用户
const handleEdit = (row: any) => {
  form.id = row.id;
  form.nickName = row.nickName;
  form.email = row.email;
  form.tel = row.tel;
  form.sex = row.sex;
  form.avatar = row.avatar;
  form.realName = row.realName;
  editVisible.value = true;
};
// 提交修改后的用户信息
const saveEdit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      form.email = form.email ? form.email : null;
      updateOneWorker(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success({ message: "修改成功", duration: 1000 });
          editVisible.value = false;
          getData();
        }
      });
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

el-table-column {
  overflow: hidden; /* 隐藏溢出部分 */
  text-overflow: ellipsis; /* 显示省略号 */
  white-space: nowrap; /* 禁止文本换行 */
}
</style>
