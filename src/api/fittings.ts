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
            'Content-Type': CONTENT_TYPE.fileData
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


// 条件分页查询配件品牌
export function getAllFittingsBrand(data: any) {
    return request({
        url: '/fittingsBrand/selectPage',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 条件不分页查询配件品牌
export function getAllFittingsBrandNoPage(data: any) {
    return request({
        url: '/fittingsBrand/selectAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据id查询配件品牌
export function getFittingsBrandById(data: any) {
    return request({
        url: `/fittingsBrand/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id逻辑删除配件品牌
export function deleteFittingsBrandById(params: any) {
    return request({
        url: '/fittingsBrand/deleteLogic',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 根据id物理删除配件品牌
export function deleteFittingsBrandRealById(params: any) {
    return request({
        url: '/fittingsBrand/delete',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 修改配件品牌信息
export function updateOneFittingsBrand(data: any) {
    return request({
        url: '/fittingsBrand/update',
        method: 'put',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}
// 添加配件品牌
export function addOneFittingsBrand(data: any) {
    return request({
        url: '/fittingsBrand/insert',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}



// 条件分页查询配件分类
export function getAllFittingsType(data: any) {
    return request({
        url: '/fittingsType/selectPage',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 条件不分页查询配件分类
export function getAllFittingsTypeNoPage(data: any) {
    return request({
        url: '/fittingsType/selectAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据id查询配件分类
export function getFittingsTypeById(data: any) {
    return request({
        url: `/fittingsType/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id逻辑删除配件分类
export function deleteFittingsTypeById(params: any) {
    return request({
        url: '/fittingsType/deleteLogic',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 根据id物理删除配件分类
export function deleteFittingsTypeRealById(params: any) {
    return request({
        url: '/fittingsType/delete',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 修改配件分类信息
export function updateOneFittingsType(data: any) {
    return request({
        url: '/fittingsType/update',
        method: 'put',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}
// 添加配件分类
export function addOneFittingsType(data: any) {
    return request({
        url: '/fittingsType/insert',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}


// 条件不分页查询工单所用配件
export function getOrderAllFitting(data: any) {
    return request({
        url: '/fitting/selectAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}