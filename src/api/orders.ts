import { request, CONTENT_TYPE } from '../axios/request'
// 分页条件查询维修工单数据
export function getAllMaintenanceOrders(data: any) {
    return request({
        url: '/maintenance/selectAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 通过主键id查询单条维修工单数据
export function getMaintenanceOrdersById(data: any) {
    return request({
        url: `/maintenance/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}

// 分页查询区域经理所在区域维修工单
export function getMaintenanceAdmin(data: any) {
    return request({
        url: "/maintenance/selectMaintenanceAdmin",
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据主键id逻辑删除维修工单
export function deleteMaintenanceOrdersById(params: any) {
    return request({
        url: '/maintenance/deleteLogic',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 根据主键id物理删除维修工单
export function deleteMaintenanceOrdersRealById(params: any) {
    return request({
        url: '/maintenance/delete',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 修改维修工单信息
export function updateOneMaintenanceOrders(data: any) {
    return request({
        url: '/maintenance/update',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}
// 添加维修工单信息
export function addOneMaintenanceOrders(data: any) {
    return request({
        url: '/maintenance/insert',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}


