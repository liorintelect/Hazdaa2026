myApp.directive('iFooter', function ($timeout, $document, $location, $anchorScroll,$state) {
    return {
        restrict: 'A',
        templateUrl: 'templates/directives/iFooter.html',
        controller: function ($scope, $state) {


        },
        link: function (scope, elem, attrs) {
            elem.on('click', 'a', function (event) {
                var target = this.getAttribute('href'); // Get the href attribute
                if (target && target.indexOf('#') !== -1) {
                    event.preventDefault(); // Prevent the default navigation behavior
                    
                    // Extract the hash from the href (e.g., #homeInfoblock)
                    var targetHash = target.split('#')[1];
                    
                    // Check if we're on the home page
                    if ($state.current.name === 'app.home') {
                        // If we're already on the home page, update the hash and scroll
                        $location.hash(targetHash);  // Set the hash
                        $anchorScroll();  // Scroll to the element
                    } else {
                        // If we're not on the home page, navigate to it first, then scroll
                        $state.go('app.home').then(function () {
                            $location.hash(targetHash);  // Set the hash
                            $anchorScroll();  // Scroll to the element
                        });
                    }
                }
            });

        }
    }
});


myApp.directive('footerLink', ['$location', '$anchorScroll', function ($location, $anchorScroll) {
    return {
      restrict: 'A', // or 'E' if the directive is used as an element
      link: function (scope, element, attrs) {

        debugger;
        var x=1
        // Listen for click events on the link
        element.on('click', function (event) {
          // Prevent default behavior to avoid the default navigation
          event.preventDefault();

          // Set the location hash to the target anchor
          var target = attrs.href.split('#')[1]; // Extract the target from the href
          if (target) {
            // If the target is "homeInfoblock", set it as the hash
            $location.hash(target);
            $anchorScroll(); // Scroll to the target element
          }
        });
      }
    };
  }]);