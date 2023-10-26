// 维修表数据结构
export interface MaintenanceItem {
    id: string | null;
    vehicle: string | null;
    image: string | null;
    text: string | null;
    happendAddress: string | null;
    towingFees: number | null;
    maintenanceFees: number | null;
    fittingFees: number | null;
    workerId: string | null;
    shopName: string | null;
    shopAddress: string | null;
    shopTel: string | null;
    status: string | null;
    comment: string | null;
    commentStar: number | null;
    createBy: string | null;
    createTime: string | null;
    updateBy: string | null;
    updateTime: string | null;
    delFlag: number | null;
}
// 配件表部分字段（维修工单管理使用）
export interface FittingItem {
    id: string | null;
    name: string | null;
    model: string | null;
    num: number | 0;
    shop: string | null;
    price: number | 0;
    unitPrice: number | 0;
}
// 工程师表部分字段（维修工单管理使用）
export interface MaintenanceWorkerItem {
    id: string | null;
    realName: string | null;
    sex: string | null;
    avatar: string | null;
    level: string | null;
}
// 汽车表部分字段（维修工单管理使用）
export interface VehicleInformationItem {
    id: string | null;
    models: string | null;
    licensePlate: string | null;
    vehicleIdNumber: string | null;
    brand: string | null;
    color: string | null;
    fuelType: string | null;
    year: string | null;
    image: string | null
}
// 工程师管理使用，工程师绑定的用户部分信息
export interface User {
    id: string | null;
    nickName: string | null;
    region: string | null;
    email: null,
    tel: string | null;
}
// 工程师管理使用，工程师信息
export interface MaintenanceWorkers {
    id: string | null;
    status: string | null;
    idCard: string | null;
    realName: null | string;
    sex: string | null;
    avatar: string | null;
    certificate: string | null;
    level: string | null;
    deposit: number | null;
    commentStar: number | null;
    commentNum: number | null;
    createBy: null,
    createTime: string | null;
    updateBy: string | null;
    updateTim: string | null;
    delFlag: number | null;
}

// 权限字段
export interface MenuItem {
    id: string | null;
    menuName: string | null;
    path: string | null;
    visible: string | null;
    status: string | null;
    createBy: string | null;
    createTime: string | null;
    updateBy: string | null;
    updateTime: string | null;
    delFlag: number | null;
    remark: string | null;
}
// 角色字段
export interface RoleItem {
    id: string | null;
    name: string | null;
    roleKey: string | null;
    status: string | null;
    delFlag: number | null;
    createBy: string | null;
    createTime: string | null;
    updateBy: string | null;
    updateTime: string | null;
    remark: string | null;
}