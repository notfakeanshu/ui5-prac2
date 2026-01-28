sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";
  return Controller.extend("ui5.prac2.controller.App", {
    onInvokeFunc: function () {
      MessageToast.show("Hola Windows");
    }
  });
});
