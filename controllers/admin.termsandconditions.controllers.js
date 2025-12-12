
const Service = require("../services/admin.termsandconditions.services");

/************************************list of company users********************************** */



exports.GetTermsConditions = async (req, res) => {

    try {
    
            const result = await Service.GetTermsConditions(req)
            res.status(result.status_code).send(result);
    
        } catch (error) {
            console.error(error);
            res.status(400).send({
                success_status: false, response: error
            });
        }
    
};