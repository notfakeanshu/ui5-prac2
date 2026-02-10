sap.ui.define([
    "../localService/mockserver"
], function (mockserver) {
    "use strict";
    // start mock server before loading the component 
    mockserver.init();
    //Load UI5 Component 
    sap.ui.require(["sap/ui/core/ComponentSupport"]);
}
);