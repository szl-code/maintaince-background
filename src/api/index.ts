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

export function accounts(data: any) {
    return request({
        url: '/accounts',
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
        data,
    })
}
