sap.ui.define([], function () {
    "use strict";
    return {
        formatStatus: function (status) {
            switch (status) {
                case "A" : return "New";
                case "B" : return "In Progress";
                case "C" : return "Done";
                default  : return "unknown";
            }
        },
        formatColor: function (status) {
            switch (status) {
                case "A" : return "Information";
                case "B" : return "Error";
                case "C" : return "Success";
                default  : return "None";
            }
        }
    };
});