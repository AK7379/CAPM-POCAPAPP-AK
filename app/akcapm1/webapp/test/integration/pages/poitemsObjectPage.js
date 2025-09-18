sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'akcapm1',
            componentId: 'poitemsObjectPage',
            contextPath: '/pohead/Items'
        },
        CustomPageDefinitions
    );
});