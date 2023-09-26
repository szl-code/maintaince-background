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
        <el-menu-item index="2">待审核</el-menu-item>
        <el-menu-item index="3">正常</el-menu-item>
        <el-menu-item index="4">处理工单中</el-menu-item>
        <el-menu-item index="5">已停用</el-menu-item>
        <el-menu-item index="6">审核不通过</el-menu-item>
        <el-menu-item index="7">回收站</el-menu-item>
      </el-menu>
      <el-button
        v-if="['3', '5', '6'].includes(activeIndex)"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelected"
        >批量删除</el-button
      >
      <el-button
        v-if="activeIndex === '7'"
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
          prop="maintenanceWorkers.id"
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
              >{{ scope.row.maintenanceWorkers.realName }}</span
            ></template
          ></el-table-column
        >
        <el-table-column width="60" label="性别" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.maintenanceWorkers.sex === '0'">男</div>
            <div v-else-if="scope.row.maintenanceWorkers.sex === '1'">女</div>
            <div v-else>未知</div>
          </template>
        </el-table-column>
        <el-table-column
          width="180"
          prop="maintenanceWorkers.idCard"
          label="身份证号"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="120"
          prop="user.tel"
          label="手机号"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="180"
          prop="user.email"
          label="邮箱"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="120" label="状态" :align="'center'">
          <template #default="scope">
            <el-tag v-if="scope.row.maintenanceWorkers.status === '0'"
              >待审核</el-tag
            ><el-tag
              v-if="scope.row.maintenanceWorkers.status === '1'"
              type="success"
              >正常</el-tag
            >
            <el-tag v-if="scope.row.maintenanceWorkers.status === '3'"
              >处理工单中</el-tag
            >
            <el-tag
              v-if="scope.row.maintenanceWorkers.status === '2'"
              type="danger"
              >已停用</el-tag
            >
            <el-tag
              v-if="scope.row.maintenanceWorkers.status === '4'"
              type="danger"
              >审核不通过</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column width="60" label="技能等级" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.maintenanceWorkers.level === '0'">初级</div>
            <div v-else-if="scope.row.maintenanceWorkers.level === '1'">
              中级
            </div>
            <div v-else-if="scope.row.maintenanceWorkers.level === '2'">
              高级
            </div>
          </template>
        </el-table-column>
        <el-table-column
          width="180"
          prop="user.region"
          label="所属区域"
          :align="'center'"
        ></el-table-column>
        <el-table-column label="工作照" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.maintenanceWorkers.avatar"
              :z-index="10"
              :preview-src-list="[scope.row.maintenanceWorkers.avatar]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column label="技能等级证书" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.maintenanceWorkers.certificate"
              :z-index="10"
              :preview-src-list="[scope.row.maintenanceWorkers.certificate]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column width="100" label="保证金" :align="'center'">
          <template #default="scope">
            <div>￥{{ scope.row.maintenanceWorkers.deposit }}</div>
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
              <div>{{ scope.row.maintenanceWorkers.commentStar }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="maintenanceWorkers.commentNum"
          label="评分人数"
          :align="'center'"
          width="60"
        ></el-table-column>

        <el-table-column
          prop="user.id"
          label="用户ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="150" label="昵称" :align="'center'"
          ><template #default="scope"
            ><span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.user.nickName }}</span
            ></template
          ></el-table-column
        >
        <el-table-column width="160" :align="'center'" label="创建时间">
          <template #default="scope">
            {{ timeFormate(scope.row.maintenanceWorkers.createTime) }}
          </template>
        </el-table-column>
        <el-table-column width="160" :align="'center'" label="更新时间">
          <template #default="scope">
            {{ timeFormate(scope.row.maintenanceWorkers.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column width="90" label="是否删除" :align="'center'">
          <template #default="scope">
            <div
              style="display: flex; align-item: center; justify-content: center"
            >
              <el-icon
                v-if="scope.row.maintenanceWorkers.delFlag === 1"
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
              <div>
                <div
                  v-if="
                    scope.row.maintenanceWorkers.status === '0' &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button
                    text
                    :icon="CircleCheck"
                    style="color: rgb(51, 156, 51)"
                    @click="
                      handleExamineAccess(scope.row.maintenanceWorkers.id)
                    "
                  >
                    通过
                  </el-button>
                </div>
                <div
                  v-if="
                    (scope.row.maintenanceWorkers.status === '1' ||
                      scope.row.maintenanceWorkers.status === '0') &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button text :icon="Edit" @click="handleEdit(scope.row)">
                    编辑
                  </el-button>
                </div>
              </div>
              <div
                v-if="
                  scope.row.maintenanceWorkers.status === '2' &&
                  scope.row.maintenanceWorkers.delFlag === 0
                "
              >
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Unlock"
                  @click="handleUnlockOne(scope.row.maintenanceWorkers.id)"
                >
                  解冻
                </el-button>
              </div>
              <div>
                <div
                  v-if="
                    scope.row.maintenanceWorkers.status === '1' &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button
                    class="red"
                    text
                    :icon="Lock"
                    @click="handleLockOne(scope.row.maintenanceWorkers.id)"
                  >
                    冻结
                  </el-button>
                </div>
                <div
                  v-if="
                    scope.row.maintenanceWorkers.status !== '0' &&
                    scope.row.maintenanceWorkers.status !== '3' &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button
                    text
                    :icon="Delete"
                    class="red"
                    @click="handleDeleteOne(scope.row.maintenanceWorkers.id)"
                  >
                    删除
                  </el-button>
                </div>
              </div>
              <div v-if="scope.row.maintenanceWorkers.delFlag === 1">
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Switch"
                  @click="handleRestoreOne(scope.row.maintenanceWorkers.id)"
                >
                  还原
                </el-button>
              </div>
              <div v-if="scope.row.maintenanceWorkers.delFlag === 1">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOneReal(scope.row.maintenanceWorkers.id)"
                >
                  彻底删除
                </el-button>
              </div>
              <div
                v-if="
                  scope.row.maintenanceWorkers.status === '0' &&
                  scope.row.maintenanceWorkers.delFlag === 0
                "
              >
                <el-button
                  text
                  :icon="CircleClose"
                  class="red"
                  @click="handleExamineRefuse(scope.row.maintenanceWorkers.id)"
                >
                  拒绝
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
    <el-dialog title="编辑" v-model="editVisible" width="70%">
      <el-form
        label-width="100px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
        style="display: flex; justify-content: space-around"
      >
        <div>
          <el-form-item label="维修工ID">
            <el-input
              readonly
              v-model="form.worker.id"
            ></el-input> </el-form-item
          ><el-form-item label="绑定的用户ID">
            <el-input readonly v-model="form.user.id"></el-input>
          </el-form-item>
          <el-form-item label="姓名" prop="worker.realName">
            <el-input v-model="form.worker.realName"></el-input> </el-form-item
          ><el-form-item label="身份证号" prop="worker.idCard">
            <el-input v-model="form.worker.idCard"></el-input>
          </el-form-item>
          <el-form-item label="手机号" prop="user.tel">
            <el-input v-model="form.user.tel"></el-input>
          </el-form-item>
          <el-form-item label="邮箱" prop="user.email">
            <el-input v-model="form.user.email"></el-input>
          </el-form-item>
          <el-form-item label="性别">
            <el-radio-group v-model="form.worker.sex">
              <el-radio label="0">男</el-radio>
              <el-radio label="1">女</el-radio>
              <el-radio label="2">未知</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="技能等级">
            <el-radio-group v-model="form.worker.level">
              <el-radio label="0">初级</el-radio>
              <el-radio label="1">中级</el-radio>
              <el-radio label="2">高级</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="昵称" prop="user.nickName">
            <el-input v-model="form.user.nickName"></el-input>
          </el-form-item>
        </div>
        <div>
          <el-form-item label="旧所属区域">
            <el-input readonly v-model="form.user.oldRegion"></el-input>
          </el-form-item>
          <el-form-item label="新所属区域">
            <region-selects v-if="isShow" @change="regionChange" />
            <el-icon
              v-if="form.user.region"
              style="margin-left: 10px"
              color="#0fb900"
              :size="20"
              ><CircleCheckFilled
            /></el-icon>
            <el-icon
              v-if="flag"
              style="margin-left: 10px"
              color="#cc0000"
              :size="20"
              ><CircleCloseFilled
            /></el-icon>
          </el-form-item>
          <el-form-item label="工作照">
            <el-upload>
              <el-avatar shape="square" :size="80" :src="form.worker.avatar" />
            </el-upload>
          </el-form-item>
          <el-form-item label="技能等级证书">
            <el-upload>
              <el-avatar
                shape="square"
                :size="80"
                :src="form.worker.certificate"
              />
            </el-upload>
          </el-form-item>
          <el-form-item label="保证金/元" prop="worker.deposit">
            <el-input-number
              v-model="form.worker.deposit"
              :precision="2"
              :step="0.01"
              :min="0"
              :max="1000"
            />
          </el-form-item>
          <el-form-item label="星级评分">
            <el-rate v-model="form.worker.commentStar" clearable />
          </el-form-item>
          <el-form-item label="评分人数" prop="worker.commentNum">
            <el-input-number
              v-model="form.worker.commentNum"
              :min="0"
              :step="1"
            />
          </el-form-item>
        </div>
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage, ElMessageBox, FormInstance } from "element-plus";
import {
  getAllWorker,
  deleteWorkerById,
  deleteWorkerRealById,
  updateOneWorker,
  getWorkerById,
  addOneWorker,
  getWorkerWithUser,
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
  CircleCheck,
  CircleClose,
  Search,
  StarFilled,
} from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import { rules } from "../../utils/rules";
import { User, MaintenanceWorkers } from "../../utils/items";
import { updateOneUser } from "../../api/users";

interface TableItem {
  user: User | null;
  maintenanceWorkers: MaintenanceWorkers | null;
}

// 查询条件
const query = reactive<any>({
  id: null,
  pageNum: 1,
  pageSize: 20,
  level: null,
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
  getWorkerWithUser(query).then((res) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的维修工数据
getData();

// 默认选中的菜单下标
const activeIndex = ref("1");
const handleSelect = (key: string, keyPath: string[]) => {
  query.delFlag = 0;
  if (key === "1") {
    query.delFlag = null;
    query.status = null;
  } else if (key === "2") {
    query.status = "0";
  } else if (key === "3") {
    query.status = "1";
  } else if (key === "4") {
    query.status = "3";
  } else if (key === "5") {
    query.status = "2";
  } else if (key === "6") {
    query.status = "4";
  } else if (key === "7") {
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
    ElMessage.info({ message: "搜索内容为空，请重置", duration: 1500 });
    return;
  }
  query.pageNum = 1;
  query.delFlag = null;
  query.level = null;
  query.status = null;
  activeIndex.value = "1";
  getWorkerWithUser(query).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = res.data.records;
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
  val.forEach(({ maintenanceWorkers }) => {
    selectedUserIds.value.push(maintenanceWorkers?.id);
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

// 彻底删除单个维修工操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除维修工 ${id} 吗？`,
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

// 彻底删除多个维修工操作
const handleDeleteSelectedReal = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的维修工");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("彻底删除后无法恢复，确定要删除这些维修工吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUserReal(selectedUserIds.value);
    })
    .catch(() => {});
};

// 逻辑删除单个维修工操作
const handleDeleteOne = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(`确定要删除维修工 ${id} 吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(id);
    })
    .catch(() => {});
};

// 逻辑删除多个维修工操作
const handleDeleteSelected = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要删除的维修工");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("确定要删除这些维修工吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(selectedUserIds.value);
    })
    .catch(() => {});
};

// 冻结维修工
const handleLockOne = (id: string) => {
  // 二次确认冻结
  ElMessageBox.confirm(`确定要冻结维修工${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append("maintenanceWorker", JSON.stringify({ id: id, status: "2" }));
      updateOneWorker(data)
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "冻结维修工成功", duration: 1000 });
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

// 解冻维修工
const handleUnlockOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定要解冻维修工${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append("maintenanceWorker", JSON.stringify({ id: id, status: "1" }));
      updateOneWorker(data)
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "解冻维修工成功", duration: 1000 });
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

// 还原维修工为未删除状态
const handleRestoreOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定将维修工${id}移出回收站吗？`, "提示", {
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

// 表格新增维修工时弹窗和保存
const addVisible = ref(false);

// 编辑和新增表格的数据
var form = reactive<any>({
  // 绑定的用户用
  user: {
    userId: null,
    nickName: null,
    region: null,
    oldRegion: null,
    email: null,
    tel: null,
  },
  // 维修工用
  worker: {
    id: null,
    idCard: null,
    realName: null,
    sex: null,
    avatar: null,
    certificate: null,
    level: null,
    deposit: null,
    commentStar: null,
    commentNum: null,
  },
});

// 校验规则
const ruleFormRef = ref<FormInstance>();

// 清空新增表格数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

// 控制地址选择器后的CircleCloseFilled图标是否展示，false-不展示，true-展示
const flag = ref(false);
// 用于刷新地址选择器组件，true-展示组件（重置组件），false-不展示组件（销毁组件）
const isShow = ref(true);

// 新增维修工
const handleAdd = () => {
  form.nickName = null;
  form.email = null;
  form.password = null;
  form.tel = null;
  form.sex = "0";
  form.avatar = null;
  form.realName = null;
  flag.value = false;
  isShow.value = false;
  setTimeout(() => {
    isShow.value = true;
    addVisible.value = true;
  }, 100);
};

// 提交新增的维修工信息
const addUser = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid && form.region) {
      form.email = form.email ? form.email : null;
      addOneWorker(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success({ message: "新增成功", duration: 500 });
          addVisible.value = false;
          setTimeout(() => {
            location.reload();
          }, 500);
        }
      });
    } else if (valid) {
      flag.value = true;
    }
  });
};

// 编辑维修工
const handleEdit = (row: any) => {
  // 绑定的用户用
  form.user.id = row.user.id;
  form.user.nickName = row.user.nickName;
  form.user.region = null;
  form.user.oldRegion = row.user.region;
  form.user.email = row.user.email;
  form.user.tel = row.user.tel;
  // 维修工用
  form.worker.id = row.maintenanceWorkers.id;
  form.worker.idCard = row.maintenanceWorkers.idCard;
  form.worker.realName = row.maintenanceWorkers.realName;
  form.worker.sex = row.maintenanceWorkers.sex;
  form.worker.avatar = null;
  form.worker.certificate = null;
  form.worker.level = row.maintenanceWorkers.level;
  form.worker.deposit = row.maintenanceWorkers.deposit;
  form.worker.commentStar = row.maintenanceWorkers.commentStar;
  form.worker.commentNum = row.maintenanceWorkers.commentNum;

  flag.value = false;
  isShow.value = false;
  setTimeout(() => {
    isShow.value = true;
    editVisible.value = true;
  }, 100);
};
// 记录选中的区域并拼接
function regionChange(data: any) {
  if (!data.province || !data.province.value) {
    form.user.region = null;
    flag.value = false;
  } else if (data.area && data.area.value) {
    form.user.region = data.province.value + data.city.value + data.area.value;
    flag.value = false;
  } else {
    form.user.region = null;
    flag.value = true;
  }
}
// 提交修改后的维修工信息
const saveEdit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid && !flag.value) {
      form.user.email = form.user.email ? form.user.email : null;
      form.user.region = form.user.region ? form.user.region : null;
      // 先修改维修表
      updateOneWorker({ maintenanceWorker: JSON.stringify(form.worker) }).then(
        (res: any) => {
          if (res.code == 200) {
            // 成功后再修改用户表
            updateOneUser(form.user).then((res2: any) => {
              if (res2.code == 200) {
                ElMessage.success({ message: "修改成功", duration: 1000 });
                editVisible.value = false;
                getData();
              }
            });
          }
        }
      );
    } else {
      ElMessage.error("数据格式不规范");
    }
  });
};
// 通过审核
const handleExamineAccess = (workerId: any) => {
  // 二次确认通过审核
  ElMessageBox.confirm(`确定通过维修工${workerId}的审请吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append(
        "maintenanceWorker",
        JSON.stringify({ id: workerId, status: "1" })
      );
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
// 审核不通过
const handleExamineRefuse = (workerId: any) => {
  // 二次确认审核不通过
  ElMessageBox.confirm(`确定拒绝维修工${workerId}的审请吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append(
        "maintenanceWorker",
        JSON.stringify({ id: workerId, status: "4" })
      );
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
        <el-menu-item index="2">待审核</el-menu-item>
        <el-menu-item index="3">正常</el-menu-item>
        <el-menu-item index="4">处理工单中</el-menu-item>
        <el-menu-item index="5">已停用</el-menu-item>
        <el-menu-item index="6">审核不通过</el-menu-item>
        <el-menu-item index="7">回收站</el-menu-item>
      </el-menu>
      <el-button
        v-if="['3', '5', '6'].includes(activeIndex)"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelected"
        >批量删除</el-button
      >
      <el-button
        v-if="activeIndex === '7'"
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
          prop="maintenanceWorkers.id"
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
              >{{ scope.row.maintenanceWorkers.realName }}</span
            ></template
          ></el-table-column
        >
        <el-table-column width="60" label="性别" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.maintenanceWorkers.sex === '0'">男</div>
            <div v-else-if="scope.row.maintenanceWorkers.sex === '1'">女</div>
            <div v-else>未知</div>
          </template>
        </el-table-column>
        <el-table-column
          width="180"
          prop="maintenanceWorkers.idCard"
          label="身份证号"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="120"
          prop="user.tel"
          label="手机号"
          :align="'center'"
        ></el-table-column>
        <el-table-column
          width="180"
          prop="user.email"
          label="邮箱"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="120" label="状态" :align="'center'">
          <template #default="scope">
            <el-tag v-if="scope.row.maintenanceWorkers.status === '0'"
              >待审核</el-tag
            ><el-tag
              v-if="scope.row.maintenanceWorkers.status === '1'"
              type="success"
              >正常</el-tag
            >
            <el-tag v-if="scope.row.maintenanceWorkers.status === '3'"
              >处理工单中</el-tag
            >
            <el-tag
              v-if="scope.row.maintenanceWorkers.status === '2'"
              type="danger"
              >已停用</el-tag
            >
            <el-tag
              v-if="scope.row.maintenanceWorkers.status === '4'"
              type="danger"
              >审核不通过</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column width="60" label="技能等级" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.maintenanceWorkers.level === '0'">初级</div>
            <div v-else-if="scope.row.maintenanceWorkers.level === '1'">
              中级
            </div>
            <div v-else-if="scope.row.maintenanceWorkers.level === '2'">
              高级
            </div>
          </template>
        </el-table-column>
        <el-table-column
          width="180"
          prop="user.region"
          label="所属区域"
          :align="'center'"
        ></el-table-column>
        <el-table-column label="工作照" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.maintenanceWorkers.avatar"
              :z-index="10"
              :preview-src-list="[scope.row.maintenanceWorkers.avatar]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column label="技能等级证书" :align="'center'">
          <template #default="scope">
            <el-image
              class="table-td-thumb"
              :src="scope.row.maintenanceWorkers.certificate"
              :z-index="10"
              :preview-src-list="[scope.row.maintenanceWorkers.certificate]"
              preview-teleported
            >
            </el-image>
          </template>
        </el-table-column>
        <el-table-column width="100" label="保证金" :align="'center'">
          <template #default="scope">
            <div>￥{{ scope.row.maintenanceWorkers.deposit }}</div>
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
              <div>{{ scope.row.maintenanceWorkers.commentStar }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="maintenanceWorkers.commentNum"
          label="评分人数"
          :align="'center'"
          width="60"
        ></el-table-column>

        <el-table-column
          prop="user.id"
          label="用户ID"
          width="180"
          :align="'center'"
        ></el-table-column>
        <el-table-column width="150" label="昵称" :align="'center'"
          ><template #default="scope"
            ><span
              style="
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              "
              >{{ scope.row.user.nickName }}</span
            ></template
          ></el-table-column
        >
        <el-table-column width="160" :align="'center'" label="创建时间">
          <template #default="scope">
            {{ timeFormate(scope.row.maintenanceWorkers.createTime) }}
          </template>
        </el-table-column>
        <el-table-column width="160" :align="'center'" label="更新时间">
          <template #default="scope">
            {{ timeFormate(scope.row.maintenanceWorkers.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column width="90" label="是否删除" :align="'center'">
          <template #default="scope">
            <div
              style="display: flex; align-item: center; justify-content: center"
            >
              <el-icon
                v-if="scope.row.maintenanceWorkers.delFlag === 1"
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
              <div>
                <div
                  v-if="
                    scope.row.maintenanceWorkers.status === '0' &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button
                    text
                    :icon="CircleCheck"
                    style="color: rgb(51, 156, 51)"
                    @click="
                      handleExamineAccess(scope.row.maintenanceWorkers.id)
                    "
                  >
                    通过
                  </el-button>
                </div>
                <div
                  v-if="
                    (scope.row.maintenanceWorkers.status === '1' ||
                      scope.row.maintenanceWorkers.status === '0') &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button text :icon="Edit" @click="handleEdit(scope.row)">
                    编辑
                  </el-button>
                </div>
              </div>
              <div
                v-if="
                  scope.row.maintenanceWorkers.status === '2' &&
                  scope.row.maintenanceWorkers.delFlag === 0
                "
              >
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Unlock"
                  @click="handleUnlockOne(scope.row.maintenanceWorkers.id)"
                >
                  解冻
                </el-button>
              </div>
              <div>
                <div
                  v-if="
                    scope.row.maintenanceWorkers.status === '1' &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button
                    class="red"
                    text
                    :icon="Lock"
                    @click="handleLockOne(scope.row.maintenanceWorkers.id)"
                  >
                    冻结
                  </el-button>
                </div>
                <div
                  v-if="
                    scope.row.maintenanceWorkers.status !== '0' &&
                    scope.row.maintenanceWorkers.status !== '3' &&
                    scope.row.maintenanceWorkers.delFlag === 0
                  "
                >
                  <el-button
                    text
                    :icon="Delete"
                    class="red"
                    @click="handleDeleteOne(scope.row.maintenanceWorkers.id)"
                  >
                    删除
                  </el-button>
                </div>
              </div>
              <div v-if="scope.row.maintenanceWorkers.delFlag === 1">
                <el-button
                  style="color: rgb(51, 156, 51)"
                  text
                  :icon="Switch"
                  @click="handleRestoreOne(scope.row.maintenanceWorkers.id)"
                >
                  还原
                </el-button>
              </div>
              <div v-if="scope.row.maintenanceWorkers.delFlag === 1">
                <el-button
                  text
                  :icon="Delete"
                  class="red"
                  @click="handleDeleteOneReal(scope.row.maintenanceWorkers.id)"
                >
                  彻底删除
                </el-button>
              </div>
              <div
                v-if="
                  scope.row.maintenanceWorkers.status === '0' &&
                  scope.row.maintenanceWorkers.delFlag === 0
                "
              >
                <el-button
                  text
                  :icon="CircleClose"
                  class="red"
                  @click="handleExamineRefuse(scope.row.maintenanceWorkers.id)"
                >
                  拒绝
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
    <el-dialog title="编辑" v-model="editVisible" width="70%">
      <el-form
        label-width="100px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
        style="display: flex; justify-content: space-around"
      >
        <div>
          <el-form-item label="维修工ID">
            <el-input
              readonly
              v-model="form.worker.id"
            ></el-input> </el-form-item
          ><el-form-item label="绑定的用户ID">
            <el-input readonly v-model="form.user.id"></el-input>
          </el-form-item>
          <el-form-item label="姓名" prop="worker.realName">
            <el-input v-model="form.worker.realName"></el-input> </el-form-item
          ><el-form-item label="身份证号" prop="worker.idCard">
            <el-input v-model="form.worker.idCard"></el-input>
          </el-form-item>
          <el-form-item label="手机号" prop="user.tel">
            <el-input v-model="form.user.tel"></el-input>
          </el-form-item>
          <el-form-item label="邮箱" prop="user.email">
            <el-input v-model="form.user.email"></el-input>
          </el-form-item>
          <el-form-item label="性别">
            <el-radio-group v-model="form.worker.sex">
              <el-radio label="0">男</el-radio>
              <el-radio label="1">女</el-radio>
              <el-radio label="2">未知</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="技能等级">
            <el-radio-group v-model="form.worker.level">
              <el-radio label="0">初级</el-radio>
              <el-radio label="1">中级</el-radio>
              <el-radio label="2">高级</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="昵称" prop="user.nickName">
            <el-input v-model="form.user.nickName"></el-input>
          </el-form-item>
        </div>
        <div>
          <el-form-item label="旧所属区域">
            <el-input readonly v-model="form.user.oldRegion"></el-input>
          </el-form-item>
          <el-form-item label="新所属区域">
            <region-selects v-if="isShow" @change="regionChange" />
            <el-icon
              v-if="form.user.region"
              style="margin-left: 10px"
              color="#0fb900"
              :size="20"
              ><CircleCheckFilled
            /></el-icon>
            <el-icon
              v-if="flag"
              style="margin-left: 10px"
              color="#cc0000"
              :size="20"
              ><CircleCloseFilled
            /></el-icon>
          </el-form-item>
          <el-form-item label="工作照">
            <el-upload>
              <el-avatar shape="square" :size="80" :src="form.worker.avatar" />
            </el-upload>
          </el-form-item>
          <el-form-item label="技能等级证书">
            <el-upload>
              <el-avatar
                shape="square"
                :size="80"
                :src="form.worker.certificate"
              />
            </el-upload>
          </el-form-item>
          <el-form-item label="保证金/元" prop="worker.deposit">
            <el-input-number
              v-model="form.worker.deposit"
              :precision="2"
              :step="0.01"
              :min="0"
              :max="1000"
            />
          </el-form-item>
          <el-form-item label="星级评分">
            <el-rate v-model="form.worker.commentStar" clearable />
          </el-form-item>
          <el-form-item label="评分人数" prop="worker.commentNum">
            <el-input-number
              v-model="form.worker.commentNum"
              :min="0"
              :step="1"
            />
          </el-form-item>
        </div>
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage, ElMessageBox, FormInstance } from "element-plus";
import {
  getAllWorker,
  deleteWorkerById,
  deleteWorkerRealById,
  updateOneWorker,
  getWorkerById,
  addOneWorker,
  getWorkerWithUser,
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
  CircleCheck,
  CircleClose,
  Search,
  StarFilled,
} from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import { rules } from "../../utils/rules";
import { User, MaintenanceWorkers } from "../../utils/items";
import { updateOneUser } from "../../api/users";

interface TableItem {
  user: User | null;
  maintenanceWorkers: MaintenanceWorkers | null;
}

// 查询条件
const query = reactive<any>({
  id: null,
  pageNum: 1,
  pageSize: 20,
  level: null,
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
  getWorkerWithUser(query).then((res) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的维修工数据
getData();

// 默认选中的菜单下标
const activeIndex = ref("1");
const handleSelect = (key: string, keyPath: string[]) => {
  query.delFlag = 0;
  if (key === "1") {
    query.delFlag = null;
    query.status = null;
  } else if (key === "2") {
    query.status = "0";
  } else if (key === "3") {
    query.status = "1";
  } else if (key === "4") {
    query.status = "3";
  } else if (key === "5") {
    query.status = "2";
  } else if (key === "6") {
    query.status = "4";
  } else if (key === "7") {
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
    ElMessage.info({ message: "搜索内容为空，请重置", duration: 1500 });
    return;
  }
  query.pageNum = 1;
  query.delFlag = null;
  query.level = null;
  query.status = null;
  activeIndex.value = "1";
  getWorkerWithUser(query).then((res) => {
    if (res.data) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = res.data.records;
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
  val.forEach(({ maintenanceWorkers }) => {
    selectedUserIds.value.push(maintenanceWorkers?.id);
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

// 彻底删除单个维修工操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除维修工 ${id} 吗？`,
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

// 彻底删除多个维修工操作
const handleDeleteSelectedReal = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的维修工");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("彻底删除后无法恢复，确定要删除这些维修工吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUserReal(selectedUserIds.value);
    })
    .catch(() => {});
};

// 逻辑删除单个维修工操作
const handleDeleteOne = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(`确定要删除维修工 ${id} 吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(id);
    })
    .catch(() => {});
};

// 逻辑删除多个维修工操作
const handleDeleteSelected = () => {
  if (selectedUserIds.value.length <= 0) {
    ElMessage.error("请选择要删除的维修工");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("确定要删除这些维修工吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(selectedUserIds.value);
    })
    .catch(() => {});
};

// 冻结维修工
const handleLockOne = (id: string) => {
  // 二次确认冻结
  ElMessageBox.confirm(`确定要冻结维修工${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append("maintenanceWorker", JSON.stringify({ id: id, status: "2" }));
      updateOneWorker(data)
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "冻结维修工成功", duration: 1000 });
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

// 解冻维修工
const handleUnlockOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定要解冻维修工${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append("maintenanceWorker", JSON.stringify({ id: id, status: "1" }));
      updateOneWorker(data)
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({ message: "解冻维修工成功", duration: 1000 });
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

// 还原维修工为未删除状态
const handleRestoreOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定将维修工${id}移出回收站吗？`, "提示", {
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

// 表格新增维修工时弹窗和保存
const addVisible = ref(false);

// 编辑和新增表格的数据
var form = reactive<any>({
  // 绑定的用户用
  user: {
    userId: null,
    nickName: null,
    region: null,
    oldRegion: null,
    email: null,
    tel: null,
  },
  // 维修工用
  worker: {
    id: null,
    idCard: null,
    realName: null,
    sex: null,
    avatar: null,
    certificate: null,
    level: null,
    deposit: null,
    commentStar: null,
    commentNum: null,
  },
});

// 校验规则
const ruleFormRef = ref<FormInstance>();

// 清空新增表格数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

// 控制地址选择器后的CircleCloseFilled图标是否展示，false-不展示，true-展示
const flag = ref(false);
// 用于刷新地址选择器组件，true-展示组件（重置组件），false-不展示组件（销毁组件）
const isShow = ref(true);

// 新增维修工
const handleAdd = () => {
  form.nickName = null;
  form.email = null;
  form.password = null;
  form.tel = null;
  form.sex = "0";
  form.avatar = null;
  form.realName = null;
  flag.value = false;
  isShow.value = false;
  setTimeout(() => {
    isShow.value = true;
    addVisible.value = true;
  }, 100);
};

// 提交新增的维修工信息
const addUser = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid && form.region) {
      form.email = form.email ? form.email : null;
      addOneWorker(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success({ message: "新增成功", duration: 500 });
          addVisible.value = false;
          setTimeout(() => {
            location.reload();
          }, 500);
        }
      });
    } else if (valid) {
      flag.value = true;
    }
  });
};

// 编辑维修工
const handleEdit = (row: any) => {
  // 绑定的用户用
  form.user.id = row.user.id;
  form.user.nickName = row.user.nickName;
  form.user.region = null;
  form.user.oldRegion = row.user.region;
  form.user.email = row.user.email;
  form.user.tel = row.user.tel;
  // 维修工用
  form.worker.id = row.maintenanceWorkers.id;
  form.worker.idCard = row.maintenanceWorkers.idCard;
  form.worker.realName = row.maintenanceWorkers.realName;
  form.worker.sex = row.maintenanceWorkers.sex;
  form.worker.avatar = null;
  form.worker.certificate = null;
  form.worker.level = row.maintenanceWorkers.level;
  form.worker.deposit = row.maintenanceWorkers.deposit;
  form.worker.commentStar = row.maintenanceWorkers.commentStar;
  form.worker.commentNum = row.maintenanceWorkers.commentNum;

  flag.value = false;
  isShow.value = false;
  setTimeout(() => {
    isShow.value = true;
    editVisible.value = true;
  }, 100);
};
// 记录选中的区域并拼接
function regionChange(data: any) {
  if (!data.province || !data.province.value) {
    form.user.region = null;
    flag.value = false;
  } else if (data.area && data.area.value) {
    form.user.region = data.province.value + data.city.value + data.area.value;
    flag.value = false;
  } else {
    form.user.region = null;
    flag.value = true;
  }
}
// 提交修改后的维修工信息
const saveEdit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid && !flag.value) {
      form.user.email = form.user.email ? form.user.email : null;
      form.user.region = form.user.region ? form.user.region : null;
      // 先修改维修表
      updateOneWorker({ maintenanceWorker: JSON.stringify(form.worker) }).then(
        (res: any) => {
          if (res.code == 200) {
            // 成功后再修改用户表
            updateOneUser(form.user).then((res2: any) => {
              if (res2.code == 200) {
                ElMessage.success({ message: "修改成功", duration: 1000 });
                editVisible.value = false;
                getData();
              }
            });
          }
        }
      );
    } else {
      ElMessage.error("数据格式不规范");
    }
  });
};
// 通过审核
const handleExamineAccess = (workerId: any) => {
  // 二次确认通过审核
  ElMessageBox.confirm(`确定通过维修工${workerId}的审请吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append(
        "maintenanceWorker",
        JSON.stringify({ id: workerId, status: "1" })
      );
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
// 审核不通过
const handleExamineRefuse = (workerId: any) => {
  // 二次确认审核不通过
  ElMessageBox.confirm(`确定拒绝维修工${workerId}的审请吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      const data = new FormData();
      data.append(
        "maintenanceWorker",
        JSON.stringify({ id: workerId, status: "4" })
      );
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
