module.exports = app => {

    const Api = require("../controllers/admin.termsandconditions.controllers");
    // const CompanyApi = require("../../../Admin/TermsandConditions/controllers/admin.termsandconditions.controllers");

    // const filter = require('../../../../lib/upload_Image')
    // const storage = require('../../../../lib/upload_Image')
    // upload Image -- to S3 bubket
    // var multer = require('multer');

    // const upload = multer({
    //   fileFilter: filter.imageFilter,
    //   storage: storage.Storage,
    // });

 
    // const uploadfile = multer({
    //   fileFilter: filter.resumeimageFilter,
    //   storage: storage.Storage
    // })




  /********************************** Use to get list of users that added company while clicking the company in admin page ******************** */

app.post("/api/terms_conditions", Api.GetTermsConditions);
/**
  * @swagger
  *
  * /api/terms_conditions:
  *   post:
  *     description:
  *       - Use to get the terms & conditions
  *     summary:
  *       - Use to get the terms & conditions
  *     tags:
  *       - Admin Terms_Conditions Module
  *     produces:
  *       - application/json
  *     parameters:
  *       - in: header
  *         name: Content-Type
  *         type: string
  *         value: multipart/form-data
  *         required: true
  *
  *       - name: V_Key
  *         in: formData
  *         required: true
  *         type: string
  *         example:
  *            V_Key: TC
  *    
  * 
  *     responses:
  *         200:
  *           description:Success
  */

}
