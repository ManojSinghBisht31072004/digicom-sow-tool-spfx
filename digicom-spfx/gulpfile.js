// 'use strict';

// const build = require('@microsoft/sp-build-web');

// build.addSuppression(`Warning - [sass] The local CSS class 'ms-Grid' is not camelCase and will not be type-safe.`);

// var getTasks = build.rig.getTasks;
// build.rig.getTasks = function () {
//   var result = getTasks.call(build.rig);

//   result.set('serve', result.get('serve-deprecated'));

//   return result;
// };

// build.initialize(require('gulp'));

const gulp = require('gulp');
const build = require('@microsoft/sp-build-web');
const Dotenv = require('dotenv-webpack');

build.configureWebpack.mergeConfig({
  additionalConfiguration: (generatedConfiguration) => {
    generatedConfiguration.plugins.push(
      new Dotenv({
        path: './.env',
        systemvars: true // Allows system environment variables if needed
      })
    );
    return generatedConfiguration;
  }
});

build.initialize(gulp);