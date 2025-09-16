import { config, api } from "./config"

export const getSingleSizeChart = async ({ setState, id, shopId }) => {
    try {
        const response = await fetch(`${config.serviceUrl}/${api.retrieveSingleSizeChart}/${id}`,{
            headers:{
                'client-id': shopId
            }
        });
        const data = await response.json();
        

        InchesConversion(data.data,data.conversionValue,setState);

        setState((prev) => ({
            ...prev,
            sizeChartData: data.data,
            sizeChartDataConversion:data.data,
            sizeChartDataDescription: data.descriptions,
            collectionName: data.collectionName,
            status: data.status,
            title: data.title,
            imageName:data.imageName,
            conversionValue:data.conversionValue,
            currentValue:data.currentValue,
            currentUnit:data.currentUnit,
            priority:data.priority
        }));
    } catch (error) {
        console.log(error);
    }
}

function InchesConversion (data,conversionValue,setState) {
    const modifiedSizeChartData = data.map((row, rowIndex) => {
        if (rowIndex === 0) {
          // Skip modification for the first row (type 1 titles)
          return row;
        }

        return row.map((cell, cellIndex) => {
          if (cellIndex === 0) {
            // Skip modification for the first column (type 1 titles)
            return cell;
          }

          if (cell.type === 2) {
            // Multiply type 2 titles with state.conversionValue
            return {
              ...cell,
              title: (parseFloat(cell.title) * conversionValue).toString(),
            };
          }

          // For type 1 titles, no change is needed
          return cell;
        });
      });
    //   console.log(modifiedSizeChartData,"modifiedSizeChartData")

      setState((prev) => ({
        ...prev,
        modifiedSizeChartData: modifiedSizeChartData,
       
    }));
}

export const updateSizeChart = async ({ body, id, setState ,shopId}) => {

    try {
        const response = await fetch(`${config.serviceUrl}/${api.updateSizeChart}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'client-id': shopId

            },
            body: JSON.stringify(body),
        });
        const updatedData = await response.json();

        setState((prevState) => ({ ...prevState, isDirty: false }));
    } catch (error) {
        console.error('Error saving data:', error);
    }
}

// export const getCollections = async ({ setCollections }) => {
//     try {

//         const response = await fetch(config.shopifyServiceUrl, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'X-Shopify-Storefront-Access-Token': "1eb2fec8340ce3b145da63c3f263771d", // Replace with your access token
//             },
//             body: JSON.stringify({ getCollectionGL }),
//         });

//         const data = await response.json();

//         const allCollections = data?.data?.collections?.edges.map(da => da.node);
//         setCollections(allCollections);


//     } catch (error) {
//         console.error('Error fetching collections:', error);
//     }
// }

export const createSizeChart = async ({ body}) => {
    fetch(`${config.serviceUrl}/${api.createSizeCart}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',

        },
        body: JSON.stringify(body)
    })
        .then(response => response.json())
        .then(result => {
            console.log('Data saved successfully:', result);

        })
        .catch(error => {
            console.error('Error saving data:', error);
        });
};

export const getAllSizeChartWithPagination = async ({ page, itemsPerPage, setData ,setTotalCount, id}) => {
    try {
        const response = await fetch(`${config.serviceUrl}/${api.retrieveAllSizeChart}/${page}/${itemsPerPage}`,{
            headers:{
                'client-id': id
            }
        });
        const data = await response.json();
        setData(data.data);
        setTotalCount(data.count)
    } catch (error) {
        console.log(error);
    }
}