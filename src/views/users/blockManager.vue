<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <!-- 搜索输入框，可输入区域经理ID查询区域经理的信息 -->
        <el-input
          clearable
          v-model="query.id"
          placeholder="区域经理ID"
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
      <!-- 顶部菜单导航，默认展示全部数据 -->
      <top-menu :activeIndex="activeIndex" @select="handleSelect" />
      <el-button
        v-if="activeIndex != '4'"
        style="margin-bottom: 10px"
        type="primary"
        @click="handleDeleteSelected"
        >批量删除</el-button
      >
      <el-button
        v-if="activeIndex == '4'"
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
          prop="id"
          label="ID"
          width="180"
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
        <el-table-column width="60" label="性别" :align="'center'">
          <template #default="scope">
            <div v-if="scope.row.sex == '0'">男</div>
            <div v-else-if="scope.row.sex == '1'">女</div>
            <div v-else>未知</div>
          </template>
        </el-table-column>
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
        <el-table-column min-width="100" label="真实姓名" :align="'center'"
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
        <el-table-column width="70" label="状态" :align="'center'">
          <template #default="scope">
            <el-tag v-if="scope.row.status === '0'" :type="'success'"
              >正常</el-tag
            ><el-tag v-else :type="'danger'">停用</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          width="180"
          prop="region"
          label="管理区域"
          :align="'center'"
        ></el-table-column>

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
                  @click="handleUnlockOne(scope.row.id)"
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
                    @click="handleLockOne(scope.row.id)"
                  >
                    冻结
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
    <el-dialog title="编辑" v-model="editVisible" width="45%">
      <el-form
        label-width="100px"
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="ID">
          <el-input readonly v-model="form.id"></el-input>
        </el-form-item>
        <el-form-item label="头像">
          <el-upload
            :limit="num"
            :before-upload="beforeUploadForm"
            :list-type="'picture'"
            :http-request="arrangeData"
            accept=".jpg,.jpeg,.png"
            :show-file-list="false"
            :on-exceed="formHandleExceed"
          >
            <el-avatar :size="80" :src="form.avatar" />
            <span slot="tip" class="el-upload__tip" style="margin: 0 10px"
              >只能上传jpg/jpeg/png文件，且不超过{{ formMaxSize }}M</span
            >
          </el-upload>
        </el-form-item>
        <el-form-item label="手机号" prop="tel">
          <el-input v-model="form.tel"></el-input>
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
        <el-form-item label="旧管理区域">
          <el-input readonly v-model="form.oldRegion"></el-input>
        </el-form-item>
        <el-form-item label="新管理区域">
          <region-selects v-if="isShow" @change="regionChange" />
          <el-icon
            v-if="form.region"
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
        <el-form-item label="管理区域" required>
          <region-selects v-if="isShow" @change="regionChange" />
          <el-icon
            v-if="form.region"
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
import { ElMessage, ElMessageBox, FormInstance } from "element-plus";
import {
  getAllUser,
  deleteUserById,
  deleteUserRealById,
  updateOneUser,
  getUserById,
  addOneUser,
  updateImage,
} from "../../api/users";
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
  Plus,
} from "@element-plus/icons-vue";
import { timeFormate } from "../../utils/timeFormat";
import { rules } from "../../utils/rules";
import TopMenu from "../../components/topMenu.vue";
import { addUserRole } from "../../api/userRole";

// 展示数据的结构
interface TableItem {
  id: string | null;
  nickName: string | null;
  region: string | null;
  status: string | null;
  email: string | null;
  tel: string | null;
  sex: string | null;
  avatar: string | null;
  realName: string | null;
  userType: string | null;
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
  region: null,
  delFlag: null,
  userType: "3",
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
  getAllUser(query).then((res) => {
    tableData.value = res.data.records;
    pageTotal.value = res.data.total || 0;
  });
};

// 初始化加载要展示的区域管理员数据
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
  if (query.id == null) {
    ElMessage.error({ message: "请输入搜索内容", duration: 1500 });
    return;
  } else if (query.id == "") {
    ElMessage.error({ message: "搜索内容为空，请重置", duration: 1500 });
    return;
  }
  query.pageNum = 1;
  activeIndex.value = "1";
  getUserById(query.id).then((res) => {
    if (res.data && res.data.userType == query.userType) {
      ElMessage.success({ message: "查询成功", duration: 1000 });
      tableData.value = [res.data];
    } else {
      ElMessage.error({ message: "区域管理员ID不存在", duration: 1000 });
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

// 保存被选中的区域管理员的id
const selectedBlockManagerIds = ref<any[]>([]);

// 多选操作变化时执行的方法
const handleSelectionChange = (val: TableItem[]) => {
  selectedBlockManagerIds.value = [];
  // 将当前选中的id添加到selectedBlockManagerIds中
  val.forEach(({ id }) => {
    selectedBlockManagerIds.value.push(id);
  });
};

// 调用后端逻辑删除api
const deleteUser = (idList: any) => {
  deleteUserById({ idList: idList })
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
  deleteUserRealById({ idList: idList })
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

// 彻底删除单个区域管理员操作
const handleDeleteOneReal = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(
    `彻底删除后无法恢复，确定要删除区域管理员 ${id} 吗？`,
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

// 彻底删除多个区域管理员操作
const handleDeleteSelectedReal = () => {
  if (selectedBlockManagerIds.value.length <= 0) {
    ElMessage.error("请选择要彻底删除的区域管理员");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm(
    "彻底删除后无法恢复，确定要删除这些区域管理员吗？",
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

// 逻辑删除单个区域管理员操作
const handleDeleteOne = (id: string) => {
  // 二次确认删除
  ElMessageBox.confirm(`确定要删除区域管理员 ${id} 吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(id);
    })
    .catch(() => {});
};

// 逻辑删除多个区域管理员操作
const handleDeleteSelected = () => {
  if (selectedBlockManagerIds.value.length <= 0) {
    ElMessage.error("请选择要删除的区域管理员");
    return;
  }
  // 二次确认删除
  ElMessageBox.confirm("确定要删除这些区域管理员吗？", "提示", {
    type: "warning",
  })
    .then(() => {
      deleteUser(selectedBlockManagerIds.value);
    })
    .catch(() => {});
};

// 冻结区域管理员
const handleLockOne = (id: string) => {
  // 二次确认冻结
  ElMessageBox.confirm(`确定要冻结区域管理员${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      updateOneUser({ id: id, status: 1 })
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({
              message: "冻结区域管理员成功",
              duration: 1000,
            });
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

// 解冻区域管理员
const handleUnlockOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定要解冻区域管理员${id}吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      updateOneUser({ id: id, status: 0 })
        .then((res: any) => {
          if (res.code == 200) {
            ElMessage.success({
              message: "解冻区域管理员成功",
              duration: 1000,
            });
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

// 还原区域管理员为未删除状态
const handleRestoreOne = (id: string) => {
  // 二次确认解冻
  ElMessageBox.confirm(`确定将区域管理员${id}移出回收站吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      updateOneUser({ id: id, delFlag: 0 })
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

// 表格新增区域管理员时弹窗和保存
const addVisible = ref(false);

// 编辑和新增表格的数据
const form = reactive<any>({
  id: null,
  nickName: null,
  password: null,
  region: null,
  oldRegion: null,
  email: null,
  tel: null,
  sex: null,
  avatar: null,
  realName: null,
  userType: null,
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

// 新增区域管理员
const handleAdd = () => {
  form.id = null;
  form.nickName = null;
  form.email = null;
  form.password = null;
  form.region = null;
  form.oldRegion = null;
  form.tel = null;
  form.sex = "0";
  form.userType = "3";
  form.avatar = null;
  form.realName = null;
  flag.value = false;
  isShow.value = false;
  setTimeout(() => {
    isShow.value = true;
    addVisible.value = true;
  }, 100);
};

// 提交新增的区域管理员信息
const addUser = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid && form.region) {
      form.email = form.email ? form.email : null;
      addOneUser(form).then((res: any) => {
        if (res.code == 200) {
          addUserRole({ userId: res.data, roleId: "4" }).then((res1: any) => {
            if (res1.code == 200) {
              ElMessage.success({ message: "新增成功", duration: 500 });
              addVisible.value = false;
              setTimeout(() => {
                location.reload();
              }, 500);
            }
          });
        }
      });
    } else if (valid) {
      flag.value = true;
    }
  });
};

// 用户头像修改相关
const num = 1; // 上传文件数量
const formMaxSize = 10; // 上传文件大小
function arrangeData(param: any) {
  let file: any;
  if (param.file) {
    file = param.file;
  } else {
    file = param;
  }
  updateImage({ id: form.id, file: file }).then((res: any) => {
    if (res.code == 200) {
      localStorage.setItem("avatar", res.msg);
      form.avatar = res.msg;
      getData();
    }
  });
}
// 允许上传文件个数验证，将要上传的文件替换为最新选择的图片
function formHandleExceed(files: any, formFileList: any) {
  arrangeData(files[0]);
}
// 开始上传前验证
function beforeUploadForm(file: any) {
  // 验证文件大小
  if (file.size / 1024 / 1024 > formMaxSize) {
    ElMessage.warning(`上传文件大小不能超过${formMaxSize}M!`);
    return false;
  }
  // 验证文件类型
  var testmsg = file.name.substring(file.name.lastIndexOf(".") + 1);
  const extension =
    testmsg === "jpg" || testmsg === "jpeg" || testmsg === "png";
  if (!extension) {
    ElMessage.warning("上传文件只能是jpeg/jpg/png格式!");
  }
  return extension;
}

// 编辑区域管理员
const handleEdit = (row: any) => {
  form.oldRegion = row.region;
  form.region = null;
  form.id = row.id;
  form.nickName = row.nickName;
  form.email = row.email;
  form.userType = null;
  form.tel = row.tel;
  form.sex = row.sex;
  form.avatar = row.avatar;
  form.realName = row.realName;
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
    form.region = null;
    flag.value = false;
  } else if (data.area && data.area.value) {
    form.region = data.province.value + data.city.value + data.area.value;
    flag.value = false;
  } else {
    form.region = null;
    flag.value = true;
  }
}

// 提交修改后的区域管理员信息
const saveEdit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid && !flag.value) {
      form.email = form.email ? form.email : null;
      form.region = form.region ? form.region : null;
      form.avatar = null;
      updateOneUser(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success({ message: "修改成功", duration: 1000 });
          editVisible.value = false;
          getData();
        }
      });
    } else {
      ElMessage.error("数据格式不规范");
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
