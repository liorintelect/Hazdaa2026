
var myApp = angular.module('myApp', [
  'ionic',
  'localization',
  'LocalStorageModule',
  'myApp.filters',
  // 'myApp.geolocation', also removed from index.html
  'ngCordova'
  // 'angular-barcode', also removed from index.html
])
  .constant('debug', false)

myApp.run(function ($ionicPlatform, $rootScope, $window, $state, $stateParams, $filter, localStorageService, $timeout, localize,$location) {
  $ionicPlatform.ready(function () {


    if (window.gtag) {
      // Listen for state change success (which is more appropriate for Ionic)
      $rootScope.$on('$stateChangeSuccess', function(event, toState, toParams, fromState, fromParams) {
        
        // Push pageview data to Google Analytics
        gtag('event', 'page_view', {
          'page_path': $location.path(),   // Get the current path
          'page_title': document.title,    // Get the page title
          'screen_name': toState.name || 'Unknown' // Custom screen name (state name)
        });
      });
    }

    // Hide the accessory bar by default (remove this to show the accessory bar above the keyboard
    // for form inputs)
    if (window.cordova && window.cordova.plugins.Keyboard) {
      cordova.plugins.Keyboard.hideKeyboardAccessoryBar(true);
      cordova.plugins.Keyboard.disableScroll(true);

    }
    if (window.StatusBar) {
      // org.apache.cordova.statusbar required
      StatusBar.styleDefault();
    }
    if (window.cordova && window.cordova.plugins) {
      cordova.plugins.diagnostic.requestExternalStorageAuthorization(function (status) {
        console.log("Authorization request for external storage use was " + (status == cordova.plugins.diagnostic.permissionStatus.GRANTED ? "granted" : "denied"));
        //alert("Authorization request for external storage use was " + (status == cordova.plugins.diagnostic.permissionStatus.GRANTED ? "granted" : "denied"));
      }, function (error) {
        console.error(error);
        //alert(error);
      });
    }

    localStorage.setItem("distribution_approval", JSON.stringify([]));

  });

  $rootScope.online = navigator.onLine ? true : false;
  $rootScope.$apply();

  if (window.addEventListener) {
    window.addEventListener("online", function () {
      $rootScope.online = true;
      $rootScope.$apply();
    }, true);
    window.addEventListener("offline", function () {
      $rootScope.online = false;
      $rootScope.$apply();
    }, true);
  } else {
    document.body.ononline = function () {
      $rootScope.online = true;
      $rootScope.$apply();
    };
    document.body.onoffline = function () {
      $rootScope.online = false;
      $rootScope.$apply();
    };
  }




  $rootScope.appLanguage = "he";
  $rootScope.appDirection = "{direction:'rtl'}";
  $rootScope.appSide = "right";
  $rootScope.appOside = "left";
  $rootScope.appVersion = appVersion;

  // moment.locale('he');

  localize.setLanguage($rootScope.appLanguage);

  $rootScope.roleDistributer = localStorage["role"] == 2 || localStorage["role"] == 100; // admin or Distributor


  // if (localStorage["username"] !="" && localStorage["password"] !="")
  // {
  //     userService.signin(localStorage["username"], localStorage["password"]).then(
  //     function (data) {

  //           $rootScope.showMenu = true;
  //           $rootScope.roleDistributer = localStorage["role"] == 2 || localStorage["role"] == 100; // admin or Distributor
  //           $state.go('app.home');
  //     },function(error){
  //       $state.go('app.signin');
  //     })
  // }else
  // {
  //   $state.go('app.home');
  // }

  // $state.go('app.map');

  // $state.go('app.home');
})

  .config(function ($stateProvider, $urlRouterProvider, $compileProvider, $provide, $httpProvider, debug, $ionicConfigProvider) {
    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|waze|file|blob|tel):|data:image\//);
    $compileProvider.imgSrcSanitizationWhitelist(/^\s*(https?|ftp|mailto|file|blob|tel):|data:image\//);

    /******Working*********/
    $httpProvider.defaults.withCredentials = true;

    $httpProvider.defaults.useXDomain = true;
    delete $httpProvider.defaults.headers.common['X-Requested-With'];

    $httpProvider.interceptors.push('responseInterceptor');


    $stateProvider

      .state('app', { url: "/app", abstract: true, templateUrl: "templates/menu.html", controller: 'menuController' })
    
      
      // .state('app.schools', { url: "/schools/", views: { 'menuContent': { templateUrl: "templates/schools.html", controller: 'homeController', data: { title: "רישום לארוע שירות לאומי" } } } })
      // .state('app.migzar', { url: "/migzar/", views: { 'menuContent': { templateUrl: "templates/migzar.html", controller: 'homeController', data: { title: "הרשמה מציגים מגזר" } } }, cache: false })
      // .state('app.special', { url: "/special/", views: { 'menuContent': { templateUrl: "templates/special.html", controller: 'homeController', data: { title: "הרשמה מציגים מיוחדות" } } }, cache: false })
      // .state('app.event', { url: "/event/", views: { 'menuContent': { templateUrl: "templates/event.html", controller: 'homeController', data: { title: "אירוע מרכזי" } } }, cache: false })
      .state('app.organizations', { url: "/organizations/", views: { 'menuContent': { templateUrl: "templates/organizations.html", controller: 'homeController', data: { title: "דף מציגים " } } }, cache: false })
      // .state('app.home', { url: "/home/", views: { 'menuContent': { templateUrl: "templates/home.html", controller: 'invitationController', data: { title: "יריד הכוון -שירות לאומי" } } } })
      // .state('app.category', { url: "/category/:name/", views: { 'menuContent': { templateUrl: "templates/category.html", controller: 'categoryController', data: { title: "יריד הכוון -שירות לאומי" } } } })
      .state('app.events', { url: "/events/", views: { 'menuContent': { templateUrl: "templates/events.html", controller: 'homeController', data: { title: " אירועים " } } }, cache: false })
      .state('app.eharedim', { url: "/eharedim/", views: { 'menuContent': { templateUrl: "templates/eharedim.html", controller: 'homeController', data: { title: " אירועים " } } }, cache: false })
      .state('app.emain', { url: "/emain/", views: { 'menuContent': { templateUrl: "templates/emain.html", controller: 'homeController', data: { title: " אירועים " } } }, cache: false })
      .state('app.emigzar', { url: "/emigzar/", views: { 'menuContent': { templateUrl: "templates/emigzar.html", controller: 'homeController', data: { title: " אירועים " } } }, cache: false })
      .state('app.erakazot', { url: "/erakazot/", views: { 'menuContent': { templateUrl: "templates/erakazot.html", controller: 'homeController', data: { title: " אירועים " } } }, cache: false })
      .state('app.especial', { url: "/especial/", views: { 'menuContent': { templateUrl: "templates/especial.html", controller: 'homeController', data: { title: " אירועים " } } }, cache: false })

      
       //////////////////////////////////////////////////////////////////////////////////////////////////
      //  .state('app.students', { url: "/students/", views: { 'menuContent': { templateUrl: "templates/students.html", controller: 'homeController', data: { title: "רישום לארוע שירות לאומי" } } }, cache: false })
      //  .state('app.invitation', { url: "/invitation/", views: { 'menuContent': { templateUrl: "templates/invitation.html", controller: 'invitationController', data: { title: "רישום לארוע שירות לאומי" } } } })
      //.state('app.invitvc', { url: "/invitvc/", views: { 'menuContent': { templateUrl: "templates/invitvc.html", controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } } })
       .state('app.main', { url: "/main/", views: { 'menuContent': { templateUrl: "templates/main.html", controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } } })
       .state('app.registration', { url: "/registration/", views: { 'menuContent': { templateUrl: "templates/registration.html", controller: 'homeController', data: { title: "הרשמה לארוע" } } }, cache: false })
       .state('app.glilon', { url: "/glilon/", views: { 'menuContent': { templateUrl: "templates/glilon.html?v=" + new Date().getTime(), controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } }, cache: false })
       .state('app.rglilon', { url: "/rglilon/", views: { 'menuContent': { templateUrl: "templates/rglilon.html", controller: 'homeController', data: { title: "הרשמה לארוע" } } }, cache: false })
      //////////////////////////////////////////////////////////////////////////////////////////////////
      
      // .state('app.invitation59', { url: "/invitation59/", views: { 'menuContent': { templateUrl: "templates/invitation59.html", controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } } })
      // .state('app.registration59', { url: "/registration59/", views: { 'menuContent': { templateUrl: "templates/registration59.html", controller: 'homeController', data: { title: "הרשמה לארוע" } } }, cache: false })
      // .state('app.invitationvc', { url: "/invitationvc/", views: { 'menuContent': { templateUrl: "templates/invitationvc.html", controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } } })
      
      
      // .state('app.invit39', { url: "/invit39/", views: { 'menuContent': { templateUrl: "templates/invit39.html", controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } } })
      // .state('app.invit59', { url: "/invit59/", views: { 'menuContent': { templateUrl: "templates/invit59.html", controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } } })
      
      // .state('app.invit89', { url: "/invit89/", views: { 'menuContent': { templateUrl: "templates/invit89.html", controller: 'invitationController', data: { title: "הזמנה לארוע דיסקונט" } } } })

   
    

    // if none of the above states are matched, use this as the fallback
    //$urlRouterProvider.otherwise('/app/home/');

    $ionicConfigProvider.backButton.text('חזרה')
    // catch exceptions in angular
    $provide.decorator('$exceptionHandler', ['$delegate', function ($delegate) {
      return function (exception, cause) {
        $delegate(exception, cause);

        var data = {
          type: 'angular',
          url: window.location.hash,
          localtime: Date.now()
        };
        if (cause) { data.cause = cause; }
        if (exception) {
          if (exception.message) { data.message = exception.message; }
          if (exception.name) { data.name = exception.name; }
          if (exception.stack) { data.stack = exception.stack; }
        }

        if (debug) {
          console.log('exception', data);
          window.alert('Error ($exceptionHandler): ' + JSON.stringify(data));
        } else {
          console.log('exception', data);
          //track('exception', data);
        }
      };
    }]);
    // catch exceptions out of angular
    window.onerror = function (message, url, line, col, error) {
      var stopPropagation = debug ? false : true;
      var data = {
        type: 'javascript',
        url: window.location.hash,
        localtime: Date.now()
      };
      if (message) { data.message = message; }
      if (url) { data.fileName = url; }
      if (line) { data.lineNumber = line; }
      if (col) { data.columnNumber = col; }
      if (error) {
        if (error.name) { data.name = error.name; }
        if (error.stack) { data.stack = error.stack; }
      }

      if (debug) {
        console.log('exception', data);
        window.alert('Error (window.onerror): ' + JSON.stringify(data));
      } else {
        console.log('exception', data);
        //track('exception', data);
      }
      return stopPropagation;
    };

  });
