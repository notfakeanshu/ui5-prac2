sap.ui.define([
  "sap/ui/core/mvc/Controller",
], function (Controller) {
  "use strict";

  return Controller.extend("ui5.prac2.controller.App", {
    goToPageTwo: function () {
      const oApp = this.byId("app");
      oApp.to(this.byId("pg2"));
    },

    goToPageOne: function () {
      const oParentView = this.getView().getParent();
      const oApp = oParentView.byId("app");
      oApp.to(oParentView.byId("pg1"));
      // or: oApp.back();
    }
  });
});

//solution 
// goToPageOne: function () {
//   let oControl = this.getView();
//   while (oControl && !oControl.isA("sap.m.App")) {
//     oControl = oControl.getParent();
//   }

//   if (!oControl) {
//     console.error("App control not found in parent chain.");
//     return;
//   }
//   oControl.back(); 
// }