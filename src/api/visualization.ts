import { request } from '../axios/request'
// 获取工人数量
export function getMaintenanceWorkerCounts() {
    return request({
        url: '/visualization/getMaintenanceWorkerCounts',
        method: 'get',
    })
}
// 维修厂数量
export function getRepairShopCount() {
    return request({
        url: '/visualization/getRepairShopCount',
        method: 'get',
    })
}
// 获取今年前的月份的数据（维修）
export function selectMaintenanceMouthData() {
    return request({
        url: '/visualization/selectMaintenanceMouthData',
        method: 'get',
    })
}
// 获取今年前的月份的数据（保养）
export function selectUpKeepMouthData() {
    return request({
        url: '/visualization/selectUpKeepMouthData',
        method: 'get',
    })
}

// 获取未分配工单数据（维修）
export function blockManagerMaintenance() {
    return request({
        url: '/visualization/blockManagerMaintenance',
        method: 'get',
    })
}
// 获取未分配工单数据（保养）
export function blockManagerUpKeep() {
    return request({
        url: '/visualization/blockManagerUpKeep',
        method: 'get',
    })
}

// 获取维修工前五
export function listMaintenanceWorker() {
    return request({
        url: '/visualization/listMaintenanceWorker',
        method: 'get',
    })
}

// 获取未分配维修工单
export function getMaintenanceAssignmentCount() {
    return request({
        url: '/visualization/getMaintenanceAssignmentCount',
        method: 'get',
    })
}

