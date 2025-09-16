export const config = {
    // serviceUrl: 'http://localhost:8001',
    serviceUrl: 'https://eiwqak3tpd.execute-api.ap-south-1.amazonaws.com/prod',
    shopifyServiceUrl: `https://idaa-apparels.myshopify.com/api/2023-07/graphql.json`
}
export const api = {
    retrieveSingleSizeChart: 'getSingleSizeChart',
    updateSizeChart: 'updateSizeChart',
    retrieveAllSizeChart: 'getAllSizeChartWithSearchPagination',
    createSizeCart: 'createsizechart',
    updateSettingsDisplay: 'updateSettingsDisplay',
    retrieveSingleSetting: 'getSingleSettingsSizeChartWithClientId',
    deleteSizeChart: 'deleteSizeChart'
}

export const routerConfig = {
    editPage: '/app/updateSizeChart',
    viewAllPage: '/app/viewAllSizeChart',
    createPage: '/app/createSizeChart',
    imageUploadServiceUrl: 'https://benujc5aea.execute-api.ap-south-1.amazonaws.com/qa/',
    homepageImageUrl: `https://toautomation-image.s3.ap-south-1.amazonaws.com/homepageSetting/`,
    settingsPage:'/app/settings',
    videoUploadServiceUrl:'https://toautomation-image.s3.ap-south-1.amazonaws.com/erp/video/asset/',
    assetVideoUrl:'https://toautomation-image.s3.ap-south-1.amazonaws.com/erp/video/asset/'

}
