/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["ui5project/odataproject/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
