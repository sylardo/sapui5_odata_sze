/*global QUnit*/

sap.ui.define([
	"ui5project/odataproject/controller/PersonsView.controller"
], function (Controller) {
	"use strict";

	QUnit.module("PersonsView Controller");

	QUnit.test("I should test the PersonsView controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
