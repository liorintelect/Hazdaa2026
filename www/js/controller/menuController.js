myApp.controller('menuController', function ($scope, $state, $rootScope, userService,  $interval, $cordovaVibration) {

    $rootScope.showMenu = true;
    $scope.allowCreateDeliveryPoint = true;


    $scope.vibrate = function () {

        $scope.vib = $interval($cordovaVibration.vibrate(3000), 1000);

    };

    $scope.stopVibrate = function () {

        $interval.cancel($scope.vib);
    };

    $scope.signout = function () {

        userService.signout();
        //localStorage["username"] = "";
        // $ionicViewService.nextViewOptions({
        //     disableBack: true
        // });
        $scope.isSignedIn = false;
        localStorage["role"] = "";
        localStorage["isTeamLeader"] = "";

        $state.go('app.signin', { signout: true });
    };


    var checkDayalZiboriValidation = function () {
        if (localStorage["role"] == "2" && localStorage["isTeamLeader"] == "false") {
            console.log(moment().format('LT'))
            console.log("hour", moment().hour());  // 6 is friday

            var currentHour = moment().hour();
            if (currentHour >= 6 && currentHour < 12) {
                $scope.allowCreateDeliveryPoint = false;
                console.log('NOT Allow DeliveryPoint');

            } else {
                $scope.allowCreateDeliveryPoint = true;
                console.log('Time Allowed DeliveryPoint');
            }

        }
        else {
            $scope.allowCreateDeliveryPoint = true;
            console.log('Allow DeliveryPoint');
        }

    }
    $interval(checkDayalZiboriValidation, 10000);


})
