sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],function (Controller,JSONModel,Filter,FilterOperator) {
    "use strict";
    return Controller.extend("ui5.prac2.controller.shoppingList",{
        onInit: function(){
            const oViewModel = new JSONModel({
                currency: "INR"
            });
            this.getView().setModel(oViewModel,"view");
        },

        onItemSearch: function (oEvent) {
            const oList = this.byId("sList");
            if(!oList) { return; }
            // newValue gives us current while typing
            // query when we press search icon or enter
            const searchTxt = (
                oEvent.getParameter("newValue") || 
                oEvent.getParameter("query") || 
                ""
            ).trim();
            const oBinding  = oList.getBinding("items");
            //items: aggregation bound to the model
            if(!searchTxt) {
                oBinding.filter([]);
                return;
            } 
            const oFilter = new Filter("Name",FilterOperator.Contains,searchTxt);
            oBinding.filter([oFilter]);

        },      
        calculateTotal: function (quantity,price,currencyTheySay) {
            const fq = Number(quantity);
            const fp = Number(price);

            if(isNaN(fq) || isNaN(fp)){
                return 0;
            }
            const ftotal = fq * fp;
            return ftotal;
        }
    });
});