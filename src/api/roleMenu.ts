import { request, CONTENT_TYPE } from '../axios/request'

// 查询全部角色
export function getAllRole(data: any) {
    return request({
        url: "/role/selectAll",
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        data
    })
}
// 根据id查询角色
export function getRoleById(data: any) {
    return request({
        url: `/role/selectOne/${data}`,
        method: 'get',
    })
}
// 添加角色
export function addOneRole(data: any) {
    return request({
        url: "/role/insert",
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据id删除角色
export function deleteRoleRealById(params: any) {
    return request({
        url: "/role/delete",
        method: 'delete',
        params
    })
}
// 为用户修改角色
export function changeOneRole2User(data: any) {
    return request({
        url: "/userRole/update",
        method: 'put',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}



// 查询全部用户角色
export function getAllUserRole(formData: any, body: any) {
    return request.post('/userRole/selectAll', body, {
        params: formData,
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        }
    })
}
// 根据id查询用户角色
export function getUserRoleById(data: any) {
    return request({
        url: `/userRole/selectOne/${data}`,
        method: 'get',
    })
}




// 添加角色以权限
export function addOneRoleMenu(data: any) {
    return request({
        url: "/roleMenu/insert",
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}




// 查询全部权限
export function getAllPermission(formData: any, body: any) {
    return request.post('/menu/selectAll', body, {
        params: formData,
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        }
    })
}
// 根据id查询权限
export function getPermissionById(data: any) {
    return request({
        url: `/menu/selectOne/${data}`,
        method: 'get',
    })
}
// 根据id删除权限
export function deleteMenuRealById(params: any) {
    return request({
        url: "/menu/delete",
        method: 'delete',
        params
    })
}
// 添加权限
export function addOneMenu(data: any) {
    return request({
        url: "/menu/insert",
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 编辑权限
export function updateOneMenu(data: any) {
    return request({
        url: "/menu/update",
        method: 'put',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 为角色添加权限
export function addOneMenu2Role(data: any) {
    return request({
        url: "/roleMenu/insert",
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
