import { request, CONTENT_TYPE } from '../axios/request'

// 修改用户角色
export function updateUserRole(data: any) {
    return request({
        url: "/userRole/update",
        method: 'put',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}

// 添加用户角色
export function addUserRole(data: any) {
    return request({
        url: "/userRole/insert",
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}