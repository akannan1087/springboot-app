var app = angular.module('app', []);

function requestError(response) {
    if (response.status <= 0) {
        return "Unable to reach the application API.";
    }

    return "Request failed: HTTP " + response.status +
        (response.statusText ? " " + response.statusText : "");
}

app.controller('postcontroller', function($scope, $http) {

    $scope.submitForm = function() {

        if ($scope.submitting) {
            return;
        }

        var data = {
            firstname: ($scope.firstname || "").trim(),
            lastname: ($scope.lastname || "").trim()
        };

        if (!data.firstname || !data.lastname) {
            $scope.postResultMessage =
                "Please enter both first and last names.";
            return;
        }

        $scope.submitting = true;
        $scope.postResultMessage = "";

        $http.post("/postcustomer", data, {
            headers: {
                'Accept': 'text/plain'
            }
        }).then(function(response) {

            $scope.postResultMessage = response.data;
            $scope.firstname = "";
            $scope.lastname = "";

        }, function(response) {

            $scope.postResultMessage = requestError(response);

        }).finally(function() {

            $scope.submitting = false;

        });
    };
});

app.controller('getcontroller', function($scope, $http) {

    $scope.getfunction = function() {

        $http.get("/getallcustomer").then(function(response) {

            $scope.response = response.data;
            $scope.getResultMessage = "";

        }, function(response) {

            $scope.response = [];
            $scope.getResultMessage = requestError(response);

        });
    };
});
