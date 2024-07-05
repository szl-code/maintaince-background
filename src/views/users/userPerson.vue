<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="12">
        <el-card
          shadow="hover"
          :body-style="{
            height: '240px',
          }"
        >
          <template #header>
            <div class="clearfix">
              <span>基础信息</span>
            </div>
          </template>
          <div class="info">
            <div class="info-image" @click="showDialog">
              <el-avatar :size="100" :src="avatarImg" />
              <span class="info-edit">
                <i class="el-icon-lx-camerafill"></i>
              </span>
            </div>
            <div class="info-name">{{ name }}</div>
            <div style="font-size: 18px">{{ role }}</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>
            <div class="clearfix">
              <span>账户编辑</span>
            </div>
          </template>
          <el-form
            label-width="100px"
            ref="ruleFormRef"
            :model="form"
            :rules="rules"
          >
            <el-form-item label="ID">
              <el-input readonly v-model="form.id"></el-input>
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
            <el-form-item label="旧区域">
              <el-input readonly v-model="form.oldRegion"></el-input>
            </el-form-item>
            <el-form-item label="新区域">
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
            <el-form-item>
              <el-button type="primary" @click="onSubmit(ruleFormRef)"
                >保存</el-button
              >
              <el-button type="warning" @click="resetForm(ruleFormRef)"
                >重置</el-button
              >
              <el-button type="primary" @click="updatePassword"
                >修改密码</el-button
              >
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog title="设置头像" v-model="dialogVisible" width="600px">
      <vue-cropper
        ref="cropper"
        :src="imgSrc"
        :ready="cropImage"
        :zoom="cropImage"
        :cropmove="cropImage"
        style="width: 100%; height: 400px"
      ></vue-cropper>

      <template #footer>
        <span class="dialog-footer">
          <el-button class="crop-demo-btn" type="primary"
            >选择图片
            <input
              class="crop-input"
              type="file"
              name="image"
              accept="image/*"
              @change="setImage"
            />
          </el-button>
          <el-button type="primary" @click="saveAvatar">上传并保存</el-button>
        </span>
      </template>
    </el-dialog>
    <el-dialog title="修改密码" v-model="updatePasswordVisible" width="600px">
      <el-form
        label-width="100px"
        ref="ruleFormRef2"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="form.newPassword" clearable />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="updatePasswordVisible = false">取 消</el-button>
          <el-button type="primary" @click="savePassword(ruleFormRef2)"
            >保 存</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="user">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import VueCropper from "vue-cropperjs";
import "cropperjs/dist/cropper.css";
import { ElMessage, FormInstance } from "element-plus";
import { rules } from "../../utils/rules";
import {
  updateImage,
  updateOneUser,
  userInformation,
  updateUserPassword,
  logout,
} from "../../api/users";

const ms_role = localStorage.getItem("ms_role");
const role: string = ms_role === "4" ? "超级管理员" : "区域经理";
const name = localStorage.getItem("ms_username");
// 暂存图片数据
const imgData = ref();
// 最终展示的图片
const avatarImg = ref(localStorage.getItem("avatar"));
// 展示选中的图片
const imgSrc = ref();
// 展示裁剪的图片
const cropImg = ref();
const dialogVisible = ref(false);
const cropper: any = ref();
// 展示头像修改界面
const showDialog = () => {
  dialogVisible.value = true;
  imgSrc.value = avatarImg.value;
};
// 头像选中后操作
const setImage = (e: any) => {
  const file = e.target.files[0];
  // 判断上传的文件是否为图片
  if (!file.type.includes("image/")) {
    return;
  }
  const reader = new FileReader();
  reader.onload = (event: any) => {
    dialogVisible.value = true;
    imgSrc.value = event.target.result;
    cropper.value && cropper.value.replace(event.target.result);
  };
  reader.readAsDataURL(file);
};
// 裁剪图片
const cropImage = () => {
  cropImg.value = cropper.value.getCroppedCanvas().toDataURL();
  imgData.value = base64toFile(
    cropper.value.getCroppedCanvas().toDataURL(),
    "croppedImage.png"
  );
};
// base64转file方法
const base64toFile = (urlData: any, fileName: string) => {
  let arr = urlData.split(",");
  let mime = arr[0].match(/:(.*?);/)[1];
  let bytes = atob(arr[1]); // 解码base64
  let n = bytes.length;
  let ia = new Uint8Array(n);
  while (n--) {
    ia[n] = bytes.charCodeAt(n);
  }
  return new File([ia], fileName, { type: mime });
};

// 保存头像
const saveAvatar = () => {
  if (!imgData.value) {
    ElMessage.info("没有修改头像");
    return;
  }
  let formData = new FormData();
  formData.append("id", form.id);
  formData.append("file", imgData.value);
  updateImage(formData).then((res: any) => {
    if (res.code == 200) {
      ElMessage.success("修改头像成功");
      getCurrentUserInfo();
      location.reload();
    }
  });
  dialogVisible.value = false;
};
//hdjwdjj
// 校验规则
const ruleFormRef = ref<FormInstance>();
// 控制地址选择器后的CircleCloseFilled图标是否展示，false-不展示，true-展示
const flag = ref(false);
// 用于刷新地址选择器组件，true-展示组件（重置组件），false-不展示组件（销毁组件）
const isShow = ref(true);
// 编辑表格的数据
const form = reactive<any>({
  id: null,
  nickName: null,
  region: null,
  oldRegion: null,
  email: null,
  tel: null,
  sex: null,
  realName: null,
  newPassword: null,
});

// 获取当前用户信息
const getCurrentUserInfo = () => {
  userInformation().then((res: any) => {
    form.id = res.data.id;
    form.nickName = res.data.nickName;
    form.region = null;
    form.oldRegion = res.data.region;
    form.email = res.data.email;
    form.tel = res.data.tel;
    form.sex = res.data.sex;
    form.realName = res.data.realName;
    localStorage.setItem("avatar", res.data.avatar);
  });
};
getCurrentUserInfo();

// 重置用户数据
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  getCurrentUserInfo();
  isShow.value = false;
  setTimeout(() => {
    flag.value = false;
    isShow.value = true;
  }, 5);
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

// 提交修改后的个人信息
const onSubmit = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid && !flag.value) {
      form.email = form.email ? form.email : null;
      form.region = form.region ? form.region : null;
      form.newPassword = null;
      updateOneUser(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success({ message: "修改成功", duration: 1000 });
          getCurrentUserInfo();
        }
      });
    } else {
      ElMessage.error("数据格式不规范");
    }
  });
};

// 修改密码相关
const updatePasswordVisible = ref(false); // 控制是否展示密码修改页面
// 校验规则
const ruleFormRef2 = ref<FormInstance>();
const updatePassword = () => {
  form.newPassword = null;
  updatePasswordVisible.value = true;
};
// 提交新密码
const router = useRouter();
const savePassword = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      updateUserPassword({ tel: form.tel, password: form.newPassword }).then(
        (res: any) => {
          if (res.code == 200) {
            updatePasswordVisible.value = false;
            logout().then((res2: any) => {
              if (res2.code == 200) {
                ElMessage.success("密码修改成功，请重新登录");
                localStorage.clear();
                router.push("/login");
              }
            });
          }
        }
      );
    }
  });
};
</script>

<style scoped>
.info {
  text-align: center;
  padding: 35px 0;
}
.info-image {
  position: relative;
  margin: auto;
  width: 100px;
  height: 100px;
  background: #f8f8f8;
  border: 1px solid #eee;
  border-radius: 50px;
  overflow: hidden;
}

.info-edit {
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.info-edit i {
  color: #eee;
  font-size: 25px;
}
.info-image:hover .info-edit {
  opacity: 1;
}
.info-name {
  margin: 15px 0 10px;
  font-size: 24px;
  font-weight: 500;
  color: #262626;
}
.crop-demo-btn {
  position: relative;
}
.crop-input {
  position: absolute;
  width: 100px;
  height: 40px;
  left: 0;
  top: 0;
  opacity: 0;
  cursor: pointer;
}
</style>
