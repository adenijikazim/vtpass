const axios = require("axios")
const {v4:uuidv4} = require('uuid')
const airtimeModel = require('../model/airtimeModel')



const buyAirtime = async(req,res)=>{
    const {amount,phone_Number,network} = req.body
        if(!amount || !phone_Number || !network){
            res.json('please enter all details')
        }
        const request_id = uuidv4()
    
        const createAirtime = await airtimeModel.create(req.body, {status:pending})
    
    
        const response = await axios.post('https://vtpass.com/api/pay',req.body,request_id,{
            headers:{
                "api-key":process.env.VTPASS_APIKEY,
                "secret-key":process.env.VTPASS_SECRET_KEY,
                "Content-Type":'application/json'
        }})
        createAirtime.status = response.data.status
        createAirtime.provider_Ref = response.data.request_id
        await createAirtime.save()

}


module.exports = buyAirtime