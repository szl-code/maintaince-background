import { request, CONTENT_TYPE } from '../axios/request'
// 分页条件查询工程师信息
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
// 条件查询工程师信息（不分页）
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
// 根据id逻辑查询工程师
export function getWorkerById(data: any) {
    return request({
        url: `/maintenanceWorkers/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id逻辑删除工程师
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
// 根据id物理删除工程师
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
// 修改工程师信息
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
// 添加工程师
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

// 获取工程师及其绑定的用户信息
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
