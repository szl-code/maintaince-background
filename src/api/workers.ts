import { request, CONTENT_TYPE } from '../axios/request'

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

export function getWorkerById(data: any) {
    return request({
        url: `/maintenanceWorkers/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}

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


