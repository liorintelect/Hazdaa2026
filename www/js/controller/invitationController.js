myApp.controller('invitationController', function ($scope, $stateParams, $state, $document, $location,$anchorScroll,) {



    $scope.goToAnchor = function(anchor) {

        
        $location.hash(anchor);
        $anchorScroll();

    }

    // $scope.isSidebarOpen = false;
            
    //         // Array of objects to generate dynamic navigation links
    //         $scope.isSidebarOpen = [false, false];
            
    //         // First navigation items
    //         $scope.navItems1 = [
    //             { name: 'חינוך והדרכה', link: "app.category({ name: 'חינוך והדרכה' })" },
    //             { name: 'בריאות', link: 'app.category/בריאות' },
    //             { name: 'ביטחון וגופי הצלה',link: 'app.category/ביטחון וגופי הצלה' },
    //             { name: 'משרדי ממשלה', link: 'app.category/משרדי ממשלה' },
    //             { name: 'רווחה', link: 'app.category/רווחה' }
    //         ];

    //         // Second navigation items
    //         $scope.navItems2 = [
    //             { name: 'בת עמי', link: '#itemA' },
    //             { name: 'האגודה להתנדבות', link: '#itemB' },
    //             { name: 'שלומית', link: '#itemB' },
    //             { name: 'עמינדב', link: '#itemB' },
    //             { name: 'אופק', link: '#itemB' },
    //             { name: 'שילה', link: '#itemB' },
    //             { name: 'חבור חדש', link: '#itemB' }
    //         ];

    //         // Toggle sidebar function for each menu
    //         $scope.toggleSidebar = function(event, index) {

    //             event.stopPropagation();
    //             $scope.isSidebarOpen[index] = !$scope.isSidebarOpen[index];
    //             if (index==0)
    //             {
    //                 $scope.isSidebarOpen[1]=false;
    //             }else
    //             {
    //                 $scope.isSidebarOpen[0]=false;
    //             }
    //         };
    //         // Listen for clicks outside of the sidebar to close it
    //         $document.on('click', function(event) {
    //             var sidebarElement = document.querySelector('.sidebar');
    //             if (sidebarElement && !sidebarElement.contains(event.target)) {
    //                 $scope.$apply(function() {
    //                     $scope.isSidebarOpen[0]=false;
    //                     $scope.isSidebarOpen[1]=false;
    //                 });
    //             }
    //         });

})






