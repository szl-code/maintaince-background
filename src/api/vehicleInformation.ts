import { request, CONTENT_TYPE } from '../axios/request'

// 根据id逻辑查询账目数据
export function getVehicleInformationById(data: any) {
    return request({
        url: `/vehicleInformation/selectOne/${data}`,
        method: 'get',
        headers: {
            'Content-Type': CONTENT_TYPE.formData
        },
    })
}