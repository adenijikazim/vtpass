const axios = require('axios')
const {v4:uuidv4} = require('uuid')
const DataTransaction = require('../model/dataModel')

const getDataVariations = async(req,res)=>{
    const {network} = req.params
    try {
        const response = axios.post("https://vtpass.com/api/service-variations", {serviceID:network},
        {headers:{
            "api-key":process.env.VTPASS_API_KEY,
            "secret-key":"process.env.VTPASS_SECRET_KEY",
            "Content-Type":"application/json"
        }}
        )
        res.json({
            message:"Data bundles list fetched",
            bundles:response.data.content.variations,
        })
    } catch (error) {
        res.status(400).json({
            message:"Could not fetch data variations",
            error:error.response?.data || error.message
        })
        
    }

}

const buyDataBundles = async (req,res)=>{
    const {phoneNumber,network,variationCode,amount} = req.body
    const requestID = uuidv4()

    try {const trx = await DataTransaction.create({
        phoneNumber,network,variationCode,amount,requestID,status:"PENDING"
    })

    const response = await axios.post("https://vtpass.com/api/pay",{
        request_id:requestID,
        serviceID:network,
        billersCode:phoneNumber,
        variation_Code:variationCode,
        amount,
        phoneNumber
    },{
        headers:{
            "api-key":process.env.VTPASS_API_KEY,
            "secret-key":process.env.VTPASS_SECRET_KEY,
            "Content-Type":"application/json",
        }
    })

    trx.status = response.data?.content?.transactions?.status || "SUCCESS";
    trx.providerRef= response.data?.requestID
    await trx.save();

    res.json({
        message:"Data purchase successful",
        providerResponse:response.data,
        transaction :trx

    })
        
    } catch (error) {
        res.status(500).json({
            message:"Data purchase failed",
            error:error.response?.data || error.message
        })
        
    }


}

module.exports =  {getDataVariations,buyDataBundles}

