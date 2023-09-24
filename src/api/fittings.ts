import { request, CONTENT_TYPE } from '../axios/request'

// 条件分页查询配件
export function getAllFittings(data: any) {
    return request({
        url: '/fittings/selectPage',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据品牌或类型模糊查询配件
export function getFittingsLike(data: any) {
    return request({
        url: "/fittings/selectLikeAll",
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id查询配件
export function getFittingsById(data: any) {
    return request({
        url: `/fittings/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id逻辑删除配件
export function deleteFittingsById(params: any) {
    return request({
        url: '/fittings/deleteLogic',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 根据id物理删除配件
export function deleteFittingsRealById(params: any) {
    return request({
        url: '/fittings/delete',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 修改配件信息
export function updateOneFittings(data: any) {
    return request({
        url: '/fittings/update',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}
// 添加配件
export function addOneFittings(data: any) {
    return request({
        url: '/fittings/insert',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}
