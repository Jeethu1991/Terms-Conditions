const Query = require('../Query/admin.termsandconditions.query');
// const userQuery = require('../../../users/Query/query.js'); 
// const { v4: uuidv4 } = require('uuid');
// const { CompositionSettingsList } = require('twilio/lib/rest/video/v1/compositionSettings');
// const { log } = require('handlebars');
var connection = require('../../../../config/db.config').connection;

// Parse the original date-time string into a Date object
const dateObj = new Date();

// // Get the final converted date-time string in the desired format
//     let convertedDateTime  = dateObj.toISOString().replace('T', ' ').slice(0, 19);

/************************* To get the Terms & Conditions pdf file************************************* */

exports.GetTermsConditions = async (req) => {
    
    // try {
       
    //         if (req.params.V_Key == undefined || req.params.V_Key == null || req.params.V_Key == "") {
    //             return ({ status_code: 200, success_status: false, response: "V_Key is required" });    
    //         }
    //         else { 
    //             let query_builder = {
    //                 V_Key: req.params.V_Key
    //             };
    //             let data = await Query.gettermsconditions(query_builder);
    //             return data;
    //         } 
    //     } catch (error) {
    //         console.error("--- 500 error :", error);
    //         return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error }); 
    // }

     try {
       
        if(req.body){
            let data;
            let query_builder = {
                V_Key: req.body.V_Key
            };
            
            data = await Query.gettermsconditions(query_builder);
    
            return data;
        }
            
        return({
            status_code: 201, success_status: false, response: "params are missing"
        })
         
            
        } catch (error) {
            console.error("--- 500 error :", error);
            return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
        }
           
};

