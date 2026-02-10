sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/Fragment"
], function (Controller,Fragment) {
  "use strict";

  return Controller.extend("ui5.prac2.controller.App", {
    goToPageTwo: function () {
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("shoppingList");
    },

    goToPageOne: function () {
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("home");
      // let oControl = this.getView();
      // while (oControl && !oControl.isA("sap.m.App")) {
      //   oControl = oControl.getParent();
      // }

      // if (!oControl) {
      //   console.error("App control not found in parent chain.");
      //   return;
      // }
      // oControl.back();
    },

    openDialog: function () {
      const oView = this.getView();
      if(!this._pDialog){ // p = promise 
        this._pDialog = Fragment.load({
          id: oView.getId(),
          name: "ui5.prac2.view.HelloDialog",
          controller: this
        }).then(function (oDialog){
          oView.addDependent(oDialog);
          return oDialog;
        });
      }
      this._pDialog.then(function (oDialog){
        oDialog.open();
      });
    },

    onCloseDialog: function () { 
      const oDialog = this.getView().byId("helloDialog");
      if(oDialog){
        oDialog.close();
      }
    }
  });
});


