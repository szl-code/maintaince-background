import { request, CONTENT_TYPE } from '../axios/request'

// 条件分页查询维修厂
export function getAllRepairShop(data: any) {
    return request({
        url: '/repairShop/selectPage',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据id查询维修厂
export function getRepairShopById(data: any) {
    return request({
        url: `/repairShop/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id逻辑删除维修厂
export function deleteRepairShopById(params: any) {
    return request({
        url: '/repairShop/deleteLogic',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 根据id物理删除维修厂
export function deleteRepairShopRealById(params: any) {
    return request({
        url: '/repairShop/delete',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 修改维修厂信息
export function updateOneRepairShop(data: any) {
    return request({
        url: '/repairShop/update',
        method: 'put',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}
// 添加维修厂
export function addOneRepairShop(data: any) {
    return request({
        url: '/repairShop/insert',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}
