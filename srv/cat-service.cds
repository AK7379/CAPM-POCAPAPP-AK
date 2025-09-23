using {
    pocap.db.master      as master,
    pocap.db.transaction as tranx
} from '../db/datamodel';
using {pocap.common as common} from '../db/common';

//using { cuid, Currency } from '@sap/cds/common';
service CatalogAKserv @(path: 'AKservice') {
    entity bp      as projection on master.businesspartner;

    //entity address  as projection on master.address;
    entity address @(restrict: [
        {
            grant: ['READ'],
            to   : 'Viewer',
            where: 'Country = $user.myCountry'
        },
        {
            grant: ['WRITE'],
            to   : 'Admin'
        }
    ])
                   as projection on master.address;
    //entity employee as projection on master.employees;

    entity product as projection on master.product;

    entity employee @(restrict: [
        {
            grant: ['READ'],
            to   : 'Viewer',
            where: 'bankName = $user.bankName'
        },
        {
            grant: ['WRITE'],
            to   : 'Admin'
        }
    ])             as projection on master.employees;

    entity poitems as projection on tranx.purchaseitems;

    entity pohead  as
        projection on tranx.purchaseorder {
            *,
            Items : redirected to poitems
        }
        actions {
            action   increasedPrice() returns array of pohead;
            function largestOrder()   returns array of pohead;
        };

    action   createEmployee(nameFirst: String(40),
                            nameMiddle: String(40),
                            nameLast: String(40),
                            nameInitials: String(40),
                            gender: common.Gender,
                            language: String(2),
                            phone: common.phoneNumber,
                            email: common.Email,
                            loginName: String(15),
                            salaryAmount: common.AmountT,
                            accountNumber: String(16),
                            bankId: String(12),
                            bankName: String(64), ) returns array of String;

    function getProducts(Currency: String(3))       returns product;
}
