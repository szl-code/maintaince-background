<template>
  <div>
    <el-empty
      v-if="tableData.length <= 0"
      description="暂无工程师申请"
      style="background-color: white; height: 80vh"
    />
    <el-row
      v-for="item in tableData"
      style="text-align: center; background-color: white; margin: 20px 5px"
    >
      <el-col :span="4">
        <template #default>
          <div
            v-if="item.level === '0'"
            class="box"
            style="background-color: rgb(255, 202, 43)"
          >
            <div>初级</div>
            <div>{{ item.id }}</div>
            <div>待审核</div>
          </div>
          <div
            v-else-if="item.level === '1'"
            class="box"
            style="background-color: rgb(127, 204, 127)"
          >
            <div>中级</div>
            <div>{{ item.id }}</div>
            <div>待审核</div>
          </div>
          <div
            v-else-if="item.level === '2'"
            class="box"
            style="background-color: rgb(84, 178, 255)"
          >
            <div>高级</div>
            <div>{{ item.id }}</div>
            <div>待审核</div>
          </div>
        </template>
      </el-col>
      <el-col :span="4">
        <div class="box">
          <el-image
            :src="item.avatar"
            fit="contain"
            :preview-src-list="[item.avatar]"
          />
        </div>
      </el-col>
      <el-col :span="4">
        <div class="box">
          <el-image
            :src="splitImg(item.certificate)[0]"
            fit="contain"
            :preview-src-list="[splitImg(item.certificate)[0]]"
          />
        </div>
      </el-col>
      <el-col :span="4">
        <div class="box">
          <el-image
            :src="splitImg(item.certificate)[1]"
            fit="contain"
            :preview-src-list="[splitImg(item.certificate)[1]]"
          />
        </div>
      </el-col>
      <el-col :span="4">
        <div class="box">
          <el-image
            :src="splitImg(item.certificate)[2]"
            fit="contain"
            :preview-src-list="[splitImg(item.certificate)[2]]"
          />
        </div>
      </el-col>
      <el-col :span="4">
        <template #default>
          <div
            style="
              height: 100%;
              display: flex;
              flex-direction: column;
              justify-content: space-evenly;
            "
          >
            <div>
              <el-button type="primary" @click="handleExamineAccess(item)"
                >同意</el-button
              >
            </div>
            <div>
              <el-button type="danger" @click="handleExamineRefuse(item.id)"
                >拒绝</el-button
              >
            </div>
          </div>
        </template>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { MaintenanceWorkers } from "../../utils/items";
import {
  getAllWorkerNoPage,
  getWorkerWithUser,
  updateOneWorker,
} from "../../api/workers";
import { ElMessage, ElMessageBox } from "element-plus";
import { userInformation, updateOneUser } from "../../api/users";
import { updateUserRole } from "../../api/userRole";

const tableData = ref<MaintenanceWorkers[]>([]);
const role = localStorage.getItem("ms_role");
const getData = () => {
  getWorkerWithUser({ status: "0", delFlag: 0 }).then((res1) => {
    userInformation().then((res) => {
      let temp = res1.data.records;
      if (role == "4") {
        let region = res.data.region;
        let result = [];
        for (let index = 0; index < temp.length; index++) {
          const element = temp[index];
          if (element.user.region == region) {
            result.push(element.maintenanceWorkers);
          }
        }
        tableData.value = result;
      } else {
        let result = [];
        for (let index = 0; index < temp.length; index++) {
          const element = temp[index];
          result.push(element.maintenanceWorkers);
        }
        tableData.value = result;
      }
    });
  });
};

getData();
let intervalId: any; // 保存 setInterval 返回的定时器 ID
onMounted(() => {
  // 组件挂载时启动定时器
  intervalId = setInterval(() => {
    getData();
  }, 60000); // 每1分钟更新工程师申请数据
});
onBeforeUnmount(() => {
  // 组件卸载时清除定时器
  clearInterval(intervalId);
});

// 分离图片地址
const splitImg = (img: any) => {
  return img.split(",");
};

// 通过审核
const handleExamineAccess = (worker: any) => {
  // 二次确认通过审核
  ElMessageBox.confirm(`确定通过工程师${worker.id}的审核吗？`, "提示", {
    type: "warning",
  })
    .then(() => {
      updateOneWorker({
        maintenanceWorker: JSON.stringify({ id: worker.id, status: "1" }),
      })
        .then((res: any) => {
          if (res.code == 200) {
            updateOneUser({
              id: worker.createBy,
              userType: "2",
              maintenanceWorkerId: worker.id,
            })
              .then((res2: any) => {
                if (res2.code == 200) {
                  updateUserRole({ userId: worker.createBy, roleId: "2" }).then(
                    (res3: any) => {
                      if (res3.code == 200) {
                        ElMessage.success({ message: res.msg, duration: 1000 });
                        setTimeout(() => {
                          getData();
                        }, 1000);
                      }
                    }
                  );
                }
              })
              .catch(() => {
                ElMessage.error({
                  message: "服务器异常，请稍后再试",
                  duration: 1000,
                });
              });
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
  ElMessageBox.confirm(`确定拒绝工程师${workerId}的审核吗？`, "提示", {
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
.box {
  color: white;
  height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  margin-right: 20px;
}
</style>
