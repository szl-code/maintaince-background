import { request, CONTENT_TYPE } from '../axios/request'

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

export function logout() {
    return request({
        url: '/logout',
        method: 'get',
    })
}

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

export function getUserById(data: any) {
    return request({
        url: `/user/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}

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


export function test(data: any) {
    return request({
        url: '/maintenance/update',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.fileData
        },
        data,
    })
}
