const bucket = 'toautomation-image';
export const configuration = {
    url: "https://htscba77a6.execute-api.ap-south-1.amazonaws.com/prod/graphql", // prod
 
    // url: "http://localhost:4000/graphql",
    imageUploadServiceUrl: 'https://benujc5aea.execute-api.ap-south-1.amazonaws.com/qa/',
    homepageImageUrl: `https://toautomation-image.s3.ap-south-1.amazonaws.com/homepageSetting/`,
    logoUrl: `https://${bucket}.s3.ap-south-1.amazonaws.com/{}/header/`
}
