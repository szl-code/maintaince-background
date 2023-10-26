import { FormRules } from "element-plus";
import { ref } from "vue";

export const rules = ref<FormRules>({
    tel: [
        { required: true, message: "手机号不能为空", trigger: "blur" },
        { min: 11, max: 11, message: "手机号长度为11位", trigger: "blur" },
        { pattern: /^1[3-9]\d{9}$/, message: "手机号格式错误", trigger: "blur" },
    ],
    email: [
        {
            pattern:
                /^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/,
            message: "邮箱格式错误",
            trigger: "blur",
        },
    ],
    password: [
        { required: true, message: "密码不能为空", trigger: "blur" },
        { min: 3, max: 20, message: "密码长度在3~20位", trigger: "blur" },
    ],
    newPassword: [
        { required: true, message: "密码不能为空", trigger: "blur" },
        { min: 3, max: 20, message: "密码长度在3~20位", trigger: "blur" },
    ],
    nickName: [
        { required: true, message: "昵称不能为空", trigger: "blur" },
        { min: 1, max: 20, message: "昵称长度在1~20位", trigger: "blur" },
    ],
    realName: [{ min: 2, max: 30, message: "名字长度在2~30位", trigger: "blur" }],
    region: [{ required: true, message: "管理区域无效", trigger: "blur" }],
    idCard: [
        { required: true, message: "身份证号不能为空", trigger: "blur" },
        {
            pattern:
                /^[1-9]\d{5}(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}(\d|X|x)$/,
            message: "无效的身份证号",
            trigger: "blur",
        },
    ],

    name: [{ required: true, message: "该字段不能为空", trigger: "blur" }],
    model: [{ required: true, message: "该字段不能为空", trigger: "blur" }],
    num: [{ required: true, message: "该字段不能为空", trigger: "blur" }],
    unitPrice: [{ required: true, message: "该字段不能为空", trigger: "blur" }],
    shop: [{ required: true, message: "该字段不能为空", trigger: "blur" }],
    description: [{ required: true, message: "该字段不能为空", trigger: "blur" }],
    brand: [{ required: true, message: "该字段不能为空", trigger: "blur" }],
    type: [{ required: true, message: "该字段不能为空", trigger: "blur" }],

    "user.tel": [
        { required: true, message: "手机号不能为空", trigger: "blur" },
        { min: 11, max: 11, message: "手机号长度为11位", trigger: "blur" },
        { pattern: /^1[3-9]\d{9}$/, message: "手机号格式错误", trigger: "blur" },
    ],
    "user.email": [
        {
            pattern:
                /^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/,
            message: "邮箱格式错误",
            trigger: "blur",
        },
    ],
    "worker.realName": [{ required: true, message: "姓名不能为空", trigger: "blur" }],
    "user.nickName": [{ required: true, message: "昵称不能为空", trigger: "blur" }],
    "worker.deposit": [{ required: true, message: "保证金不能为空", trigger: "blur" }],
    "worker.commentNum": [{ required: true, message: "评论人数不能为空", trigger: "blur" }],
    "worker.idCard": [
        { required: true, message: "身份证号不能为空", trigger: "blur" },
        {
            pattern:
                /^[1-9]\d{5}(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}(\d|X|x)$/,
            message: "无效的身份证号",
            trigger: "blur",
        },
    ],


    menuName: [{ required: true, message: "权限名称不能为空", trigger: "blur" }],
    path: [{ required: true, message: "权限路径不能为空", trigger: "blur" }],
    status: [{ required: true, message: "状态不能为空", trigger: "blur" }],


});