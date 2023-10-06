import { request, CONTENT_TYPE } from '../axios/request'
// 分页条件查询账目数据
export function getAllAccounts(data: any) {
    return request({
        url: '/accounts/selectPage',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 条件查询账目数据（不分页）
export function getAllAccountsNoPage(data: any) {
    return request({
        url: '/accounts/selectAll',
        method: 'post',
        headers: {
            'Content-Type': CONTENT_TYPE.jsonData
        },
        data
    })
}
// 根据id逻辑查询账目数据
export function getAccountsById(data: any) {
    return request({
        url: `/accounts/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}