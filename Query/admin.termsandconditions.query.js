var connection = require('../../../../config/db.config').connection;
const { log } = require('console');
var util = require('util');
const query = util.promisify(connection.query).bind(connection);


/*...............................get the terms & conditions...............................*/

exports.gettermsconditions = async (info) => {
   
     try {
          
            
            let users  = await query('call SP_GetGenericData(?)',[info.V_Key]);
            
            let result = JSON.parse(JSON.stringify(users[0]));
            
            if(result.length>0){
                return ({
                    success_status: true,
                    status_code: 200,
                    response: 'List of Terms and Conditions',
                    info: result
                    
                });
            }
            else{
                return ({
                    success_status: false,
                    status_code: 200,
                    response: 'No List of Terms and Conditions',
                    info: []
                    
                }); 
            }
    
    
          
        } catch (error) {
            console.error(error);
            return ({
                success_status: false, status_code: 400, response: error
            });
        } finally {
            await util.promisify(connection.end).bind(connection);
    
        }

};
