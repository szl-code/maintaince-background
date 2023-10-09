import { request, CONTENT_TYPE } from '../axios/request'

// 登录
export function login(data: any) {
    return request({
        url: '/login',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 退出登录
export function logout() {
    return request({
        url: '/logout',
        method: 'get',
    })
}
// 条件分页查询用户
export function getAllUser(data: any) {
    return request({
        url: '/user/getAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 条件不分页查询用户
export function getAllUserNoPage(data: any) {
    return request({
        url: '/user/selectAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据id查询用户
export function getUserById(data: any) {
    return request({
        url: `/user/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}
// 根据id逻辑删除用户
export function deleteUserById(params: any) {
    return request({
        url: '/user/deleteLogic',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 根据id物理删除用户
export function deleteUserRealById(params: any) {
    return request({
        url: '/user/delete',
        method: 'delete',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
// 修改用户信息
export function updateOneUser(data: any) {
    return request({
        url: '/user/update',
        method: 'put',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}
// 添加用户
export function addOneUser(data: any) {
    return request({
        url: '/user/insert',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data,
    })
}

// 获取当前用户信息
export function userInformation() {
    return request({
        url: '/user/userInformation',
        method: 'post',
    })
}

// 修改当前用户头像
export function updateImage(data: any) {
    return request({
        url: '/user/updateImage',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data
    })
}

// 修改用户密码
export function updateUserPassword(params: any) {
    return request({
        url: '/updatePassword',
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        params,
    })
}
