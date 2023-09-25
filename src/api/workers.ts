import { request, CONTENT_TYPE } from '../axios/request'
// 分页条件查询维修工信息
export function getAllWorker(data: any) {
    return request({
        url: '/maintenanceWorkers/selectPage',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 条件查询维修工信息（不分页）
export function getAllWorkerNoPage(data: any) {
    return request({
        url: '/maintenanceWorkers/selectAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据id逻辑查询维修工
export function getWorkerById(data: any) {
    return request({
        url: `/maintenanceWorkers/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id逻辑删除维修工
export function deleteWorkerById(params: any) {
    return request({
        url: '/maintenanceWorkers/deleteLogic',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 根据id物理删除维修工
export function deleteWorkerRealById(params: any) {
    return request({
        url: '/maintenanceWorkers/delete',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 修改维修工信息
export function updateOneWorker(data: any) {
    return request({
        url: '/maintenanceWorkers/update',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}
// 添加维修工
export function addOneWorker(data: any) {
    return request({
        url: '/maintenanceWorkers/insert',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}

// 获取维修工及其绑定的用户信息
export function getWorkerWithUser(data: any) {
    return request({
        url: '/maintenanceWorkers/workerList',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}
