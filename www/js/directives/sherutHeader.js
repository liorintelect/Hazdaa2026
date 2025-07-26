myApp.directive('sherutHeader', function ($timeout, $document) {
    return {
        restrict: 'A',
        templateUrl: 'templates/directives/sherutHeader.html',
        controller: function ($scope, $state) {


            $scope.searchQuery = '';


            $scope.performSearch = function (query) {


                $timeout(function () {
                    $scope.searchQuery = query; // Safe update to the scope
                    $state.go('app.results', { name: query });
                });

            };



            $scope.isSidebarOpen = false;

            // Array of objects to generate dynamic navigation links
            $scope.isSidebarOpen = [false, false];

            // First navigation items
            $scope.navItems1 = [
                { name: 'חינוך והדרכה', link: "app.category({ name: 'חינוך והדרכה' })" },
                { name: 'בריאות', link: "app.category({ name: 'בריאות' })" },
                { name: 'ביטחון וגופי הצלה', link: "app.category({ name: 'ביטחון וגופי הצלה' })" },
                { name: 'משרדי ממשלה', link: "app.category({ name: 'משרדי ממשלה' })" },
                { name: 'רווחה', link: "app.category({ name: 'רווחה' })" }
            ];

            // Second navigation items

            
            $scope.navItems2 = [
                { name: 'בת עמי', link:"app.company({ name: 'בת עמי' })" },
                { name: 'האגודה להתנדבות', link: "app.company({ name: 'האגודה להתנדבות' })" },
                { name: 'שלומית', link:  "app.company({ name: 'שלומית' })"  },
                { name: 'עמינדב', link: "app.company({ name: 'עמינדב' })"  },
                { name: 'אופק', link: "app.company({ name: 'אופק' })" },
                { name: 'ש"ל שילה', link: "app.company({ name: 'ש\"ל שילה' })" },
                { name: 'חיבור חדש', link: "app.company({ name: 'חיבור חדש' })" }
            ];

            // Toggle sidebar function for each menu
            $scope.toggleSidebar = function (event, index) {

                event.stopPropagation();
                $scope.isSidebarOpen[index] = !$scope.isSidebarOpen[index];
                if (index == 0) {
                    $scope.isSidebarOpen[1] = false;
                } else {
                    $scope.isSidebarOpen[0] = false;
                }
            };
            // Listen for clicks outside of the sidebar to close it
            $document.on('click', function (event) {
                var sidebarElement = document.querySelector('.sidebar');
                if (sidebarElement && !sidebarElement.contains(event.target)) {
                    $scope.$apply(function () {
                        $scope.isSidebarOpen[0] = false;
                        $scope.isSidebarOpen[1] = false;
                    });
                }
            });


        },
        link: function (scope, elem, attrs) {
            //scope.$watch(function () { return locationsService.data.selectedLocation; }, function (data) {
            //    scope.location = data;
            //    $scope.apply();
            //}, true);

        }
    }
});