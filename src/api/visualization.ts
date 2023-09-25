import { request } from '../axios/request'
// 获取当前区域工人数量
export function getMaintenanceWorkerCounts() {
    return request({
        url: '/visualization/getMaintenanceWorkerCounts',
        method: 'get',
    })
}
// 当前区域未分配维修工单数量
export function getMaintenanceAssignmentCount() {
    return request({
        url: '/visualization/getMaintenanceAssignmentCount',
        method: 'get',
    })
}
// 当前区域高评分前五维修工
export function listMaintenanceWorker() {
    return request({
        url: "/visualization/listMaintenanceWorker",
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
// 获取今年前的月份的数据
export function selectMouthData() {
    return request({
        url: '/visualization/selectMouthData',
        method: 'get',
    })
}

