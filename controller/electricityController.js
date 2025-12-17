const axios = require('axios')
const {v4:uuidv4} = require('uuid')
const ElectricityBill = require('../model/electricityModel')


const verifyCustomer = async(req,res)=>{
    const {meterNumber, disco} = req.body

    try {
        const response = await axios.post('https://vtpass.com/api/mercahnt-verify',{
            billerCode:meterNumber,
            serviceID:disco,
            type:'prepaid',
        },
        {headers:{
            "api-key":process.env.VTPASS_API_KEY,
            "secret_key":process.env.VTPASS_API_KEY,
            "Content-Type":"application/json"
        }} )
        res.json({
            message:"customer verified",
            data:response.data
        })
        
    } catch (error) {
        res.status(400).json({
            message:"Verification failed",
            error:error.response.data || error.message
        })
        
    }


    
}


    //PAY ELECTRICITY BILL
const payElectricity = async(req,res)=>{
    const {meterNumber,disco,amount,phoneNumber}= req.body
    const requestId = uuidv4()

    try {
        const trx = await ElectricityBill.create({phoneNumber,meterNumber,disco,requestId,amount,status:"PENDING"})
        const response = await axios.post("https://vtpass.com/api/pay",{
            requestId,serviceID:disco,billersCode:meterNumber,variationCode:"",phoneNumber,amount
        },{
            headers:{"api-key":process.env.VTPASS_API_KEY,
        "secret-key":process.env.VTPASS_SECRET_KEY,
    "Content-Type":"application/json"}
        })

        // extract token from response for prepaid meter
        const token = response.data?.purchased_code || null
        trx.status = response.data?.content?.transactions?.status || "SUCCESS";
        trx.token = token
        await trx.save()

        res.json({
            message:"Electricity payment successful",token,
            providerResponse:response.data,
            transaction:trx
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Eelectricity payment failed",
            error:error.response?.data || error.message
        })
        
    }



}
module.exports = {verifyCustomer,payElectricity}