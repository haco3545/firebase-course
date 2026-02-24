// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  firebase: {
    apiKey: "AIzaSyCGGNq2XOTyhoBPLOvknMSgqkXvmyDzi2s",
    authDomain: "my-test-1a1c6.firebaseapp.com",
    projectId: "my-test-1a1c6",
    storageBucket: "my-test-1a1c6.firebasestorage.app",
    messagingSenderId: "901415656782",
    appId: "1:901415656782:web:32e2be303459a98428121f",
  },
  api: {},
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
import "zone.js/plugins/zone-error"; // Included with Angular CLI.
