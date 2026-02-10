sap.ui.define(() => {
    "use strict";
    return {
        name: "QUnit test suite for UI5 prac2",
        defaults: {
            page: "ui5://test-resources/ui5/prac2/Test.qunit.html?testsuite={suite}&test={name}",
            qunit: {
                version: 2
            },
            ui5: {
                theme: "sap_horizon"
            },
            loader: {
                paths: {
                    "ui5/prac2": "../"
                }
            }
        },
        tests: {
            "unit/unitTests": {
                title: "UI5 prac2 - Unit Tests"
            }
        }
    };
});