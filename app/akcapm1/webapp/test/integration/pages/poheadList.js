sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'akcapm1',
            componentId: 'poheadList',
            contextPath: '/pohead'
        },
        CustomPageDefinitions
    );
});