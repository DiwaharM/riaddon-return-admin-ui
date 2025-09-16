import { useState } from "react";
import { client } from "../../config/graphql.configuration"
import { getGeneralDetails } from "../../graphql/navbar"

export let generalSetting;


// export const getGenerSettingServerCall = () => {
//     return client.query({
//         query: getGeneralDetails,
//         fetchPolicy: "network-only"
//     })
// }