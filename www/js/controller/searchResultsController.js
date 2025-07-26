myApp.controller('searchResultsController', function ($scope, $stateParams, $state, $document, userService) {



    if ($stateParams.name == null) {
        return;
    }


    $scope.getItems = function () {

        $scope.loading = true;

        var params = {
            searchPhrase: $stateParams.name,
            ProjectID: 2,
            EventID: 3
        }

        userService.getItemsBySearchPhrase(params).then(
            function (data) {
                $scope.loading = false;
                $scope.Results = data.Results;

            },
            function (data) {
                $scope.loading = true;
            });


    };


    $scope.getItems()


});





