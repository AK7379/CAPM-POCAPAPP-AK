//const { transaction, default: cds } = require("@sap/cds");
//const { where } = require("@sap/cds/lib/ql/cds-ql");
//const { response, request } = require("express");

module.exports = cds.service.impl(async function () {
    // Step - 1 : Get the object of our ODATA Entities
    const { employee, pohead } = this.entities;
    const { uuid } = cds.utils;
    // Step - 2 : Develop a generic handler for validation of Employees Set
    this.before('UPDATE', employee, (request, response) => {
        console.log("--------Salary Amount -------" + request.data.salaryAmount);
        if (parseFloat(request.data.salaryAmount) >= 150000) {
            request.error(500, "Salary must not be more than 150K");
        }
    });

    this.on('increasePrice', async (request, response) => {
        try {
            // Step 1
            const ID = Request.PARAMS[0];

            const transaction = cds.Tx(request);

            await transaction.update(pohead).with({
                GROSS_AMOUNT: { '+=': 2200 },
                NET_AMOUNT: { "+=": 2000 },
                TAX_AMOUNT: { "+=": 200 },
            }).where(ID);
// test
            response = await transaction.run(SELECT.from(pohead).where(ID));

            return response;
        } catch (error) {
            return "Error : " + error.toString();
        }
    });
    this.on('largestOrder', async (request, response) => {
        try {
            const ID = request.params[0];

            //Step 1: Declare the transaction component
            const transaction = cds.tx(request);

            //Step 2: Read the highest oredr using PO Details
            const response = await transaction.read(pohead).orderBy({
                GROSS_AMOUNT: 'desc'
            }).limit(1);

            //Step 3: Return response
            return response;

        } catch (error) {
            return "Error" + error.toString();
        }
    });
    this.on('largestOrder', async (request, response) => {
        try {
            const ID = request.params[0];

            //Step 1: Declare the transaction component
            const transaction = cds.tx(request);

            //Step 2: Read the highest oredr using PO Details
            const response = await transaction.read(pohead).orderBy({
                GROSS_AMOUNT: 'desc'
            }).limit(1);

            //Step 3: Return response
            return response;

        } catch (error) {
            return "Error" + error.toString();
        }
    });
    this.on('largestOrder', async (request, response) => {
        try {
            const ID = request.params[0];

            //Step 1: Declare the transaction component
            const transaction = cds.tx(request);

            //Step 2: Read the highest oredr using PO Details
            const response = await transaction.read(pohead).orderBy({
                GROSS_AMOUNT: 'desc'
            }).limit(1);

            //Step 3: Return response
            return response;

        } catch (error) {
            return "Error" + error.toString();
        }
    });
    this.on('largestOrder', async (request, response) => {
        try {
            const ID = request.params[0];

            //Step 1: Declare the transaction component
            const transaction = cds.tx(request);

            //Step 2: Read the highest oredr using PO Details
            const response = await transaction.read(pohead).orderBy({
                GROSS_AMOUNT: 'desc'
            }).limit(1);

            //Step 3: Return response
            return response;

        } catch (error) {
            return "Error" + error.toString();
        }
    });
    this.on('createEmployee', async (request, resopnse) => {
        try {
            const employeeData = {
                nameFirst,
                nameMiddle,
                nameLast,
                nameInitials,
                gender,
                language,
                phone,
                email,
                loginName,
                salaryAmount,
                accountNumber,
                bankId,
                bankName
            } = request.data, id = uuid();
            // let or var - to declare a variable
            let finalResponse = undefined;
            let entryToBeCreated = {
                ID: id,
                nameFirst: employeeData.nameFirst,
                nameMiddle: nameMiddle,
                nameLast: nameLast,
                nameInitials: nameInitials,
                gender: gender,
                language: language,
                phone: phone,
                email: email,
                loginName: loginName,
                salaryAmount: salaryAmount,
                accountNumber: accountNumber,
                bankId: bankId,
                bankName: bankName
            }

            let insertedData = await cds.run(INSERT.into('POCAP_DB_MASTER_EMPLOYEES').entries([entryToBeCreated]));

            let createdData = await cds.run(SELECT.from('POCAP_DB_MASTER_EMPLOYEES').where({ ID: { '=': id } }));

            finalResponse = {
                statusCode: '200',
                message: 'Employee record has been created',
                data: createdData
            };

            return finalResponse;
        } catch (error) {
            return "Error " + error.toString();
        }
    });
    this.on('getProducts', async(request, response) => {
        try {
            let tempCode = request.req.params[0];
            console.log(tempCode);
            tempCode = tempCode.split("'")[1];
            console.log(tempCode);
            let finalResponse = undefined;

            finalResponse = await cds.run(SELECT.from('POCAP_DB_MASTER_PRODUCT').columns('PRODUCT_ID','TYPE_CODE','CATEGORY','DESCRIPTION','PRICE','CURRENCY_CODE').where({ CURRENCY_CODE: { '=': tempCode } }));

            return {
                response : finalResponse
            };
        } catch (error) {
            return "Error" + error.toString();
        }
    })
})