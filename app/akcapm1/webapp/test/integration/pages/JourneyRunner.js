sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"akcapm1/test/integration/pages/poheadList",
	"akcapm1/test/integration/pages/poheadObjectPage",
	"akcapm1/test/integration/pages/poitemsObjectPage"
], function (JourneyRunner, poheadList, poheadObjectPage, poitemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('akcapm1') + '/test/flpSandbox.html#akcapm1-tile',
        pages: {
			onThepoheadList: poheadList,
			onThepoheadObjectPage: poheadObjectPage,
			onThepoitemsObjectPage: poitemsObjectPage
        },
        async: true
    });

    return runner;
});

