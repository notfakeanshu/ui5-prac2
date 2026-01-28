sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
],function(UIComponent,JSONModel){
    "use strict";
    return UIComponent.extend("ui5.prac2.Component",{
        metadata: {
            interfaces: ["sap.ui.core.IAsyncContentCreation"],
            manifest: "json"
        },
        init(){
            UIComponent.prototype.init.apply(this,arguments);
            const oData = {
                recipient: {
                    name: ""
                }
            };
            const oModel = new JSONModel(oData);
            this.setModel(oModel);
        }
    });
});