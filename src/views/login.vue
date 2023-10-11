<template>
  <div class="login-wrap">
    <div class="ms-login">
      <div class="ms-title">汽车维修后台管理系统</div>
      <el-form
        :model="param"
        :rules="rules"
        ref="loginForm"
        label-width="0px"
        class="ms-content"
      >
        <el-form-item prop="username">
          <el-input v-model="param.username" placeholder="电话号码/邮箱">
            <template #prepend>
              <el-button :icon="User"></el-button>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            type="password"
            placeholder="密码"
            v-model="param.password"
            @keyup.enter="submitForm(loginForm)"
          >
            <template #prepend>
              <el-button :icon="Lock"></el-button>
            </template>
          </el-input>
        </el-form-item>
        <div class="login-btn">
          <el-button type="primary" @click="submitForm(loginForm)"
            >登录</el-button
          >
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { useTagsStore } from "../store/tags";
import { usePermissStore } from "../store/permiss";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import type { FormInstance, FormRules } from "element-plus";
import { Lock, User } from "@element-plus/icons-vue";
import { Loading } from "element-plus/es/components/loading/src/service";
import { login, userInformation } from "../api/users";

const router = useRouter();
const param = reactive({
  username: "",
  password: "",
});

const rules: FormRules = {
  username: [
    {
      required: true,
      message: "请输入用户名",
      trigger: "blur",
    },
  ],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
};
const permiss = usePermissStore();
const loginForm = ref<FormInstance>();
const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.validate((valid: boolean) => {
    if (valid) {
      let loading = Loading({
        lock: true,
        text: "登录中，请稍候...",
        spinner: "el-icon-loading",
        background: "rgba(255, 255, 255, 0.5)",
      });
      login(param)
        .then((res: any) => {
          if (["3", "4"].includes(res.data.role)) {
            ElMessage.success({ message: res.msg, duration: 1000 });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("ms_username", param.username);
            localStorage.setItem("ms_role", res.data.role);
            const keys = ref<any>();
            if (res.data.role == "4") {
              keys.value = permiss.defaultList["block_admin"];
            } else {
              keys.value = permiss.defaultList["super_admin"];
            }
            permiss.handleSet(keys.value);
            localStorage.setItem("ms_keys", JSON.stringify(keys.value));
            userInformation().then((res1: any) => {
              localStorage.setItem("avatar", res1.data.avatar);
              loading.close();
              router.push("/");
            });
          } else {
            ElMessage.error({ message: "您不是管理员", duration: 1000 });
          }
          loading.close();
        })
        .catch((eeror) => {
          loading.close();
          console.log(eeror);
        });
    }
  });
};

const tags = useTagsStore();
tags.clearTags();
</script>

<style scoped>
.login-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  background: url(../assets/img/login-bg.jpg) center center no-repeat;
  background-size: cover;
}
.ms-title {
  width: 100%;
  line-height: 50px;
  text-align: center;
  font-size: 20px;
  color: #fff;
  border-bottom: 1px solid #ddd;
}
.ms-login {
  position: absolute;
  left: 75%;
  top: 50%;
  width: 350px;
  margin: -190px 0 0 -175px;
  border-radius: 5px;
  background: rgba(0, 0, 0, 0.5);
  overflow: hidden;
}
.ms-content {
  padding: 30px 30px;
}
.login-btn {
  text-align: center;
}
.login-btn button {
  width: 100%;
  height: 36px;
  margin-bottom: 10px;
}
.login-tips {
  font-size: 12px;
  line-height: 30px;
  color: #fff;
}
</style>
