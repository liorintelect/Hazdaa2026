myApp.controller('companyController', function ($scope, $stateParams, $sce, $state, $document, userService) {



    if ($stateParams.name == '') {
        return;
    }


    $scope.youtubeVideo = null;

    $scope.imageEx = null;


    $scope.imageExeption = [
        {
            id: 1462,
            img: "/img/sherut/banner/1462.JPG"
        }
    ]




    $scope.getItem = function () {

        $scope.loading = true;

        var params = {
            Name: $stateParams.name,
            ProjectID: 2,
            EventID: 3
        }

        userService.getItemByName(params).then(
            function (data) {
                $scope.loading = false;
                $scope.company = data.Results;
                $scope.youtubeVideo = $sce.trustAsResourceUrl(data.Results.txt2);

                var matchingException = $scope.imageExeption.filter(function(exception) {
                    return exception.id === $scope.company.ID;
                });

                if (matchingException.length > 0 )
                {
                    $scope.imageEx = matchingException[0].img;
                }
                switch ($scope.company.Category) {
                        case 'חינוך והדרכה':

                            $scope.defaultImageCategory = "education.png"

                            break;
                        case 'בריאות':

                            $scope.defaultImageCategory = "health.png"

                            break;
                        case 'ביטחון וגופי הצלה':

                            $scope.defaultImageCategory = "security.png"
                            break;

                        case 'משרדי ממשלה':
                            $scope.defaultImageCategory = "gov.png"

                            break;
                        case 'רווחה':
                            $scope.defaultImageCategory = "social.png"

                            break;


                    }



            },
            function (data) {
                $scope.loading = true;
            });


    };


    $scope.getItem()


});





