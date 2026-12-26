/**
 * @module not-node
 */
/** Environment variables */
module.exports.Env = require("./src/env.js");
/** getter/setter shortcuts */
module.exports.getEnv = module.exports.Env.get;
module.exports.setEnv = module.exports.Env.set;

/** Error module
 * @type {not-node/Error}
 */
module.exports.Error = require("./src/error.js");
/** Authentication module */
module.exports.Auth = require("./src/auth");
/** Manifest infrastructure */
module.exports.Manifest = require("./src/manifest/manifest");
/** Request result properties filtering */
module.exports.notManifestRouteResultFilter = require("./src/manifest/result.filter");
/** Web Application */
module.exports.notApp = require("./src/app");
/** Application User Identity */
module.exports.notAppIdentity = require("./src/identity");
/** Application User Identity */
module.exports.Identity = require("./src/identity/identity");
/** General Application */
module.exports.notDomain = require("./src/domain");
/** Mongoose Documents versioning */
module.exports.Versioning = require("./src/model/versioning");
/** Mongoose Model autoincrement field */
module.exports.Increment = require("./src/model/increment");
/** Mongoose Model prototype */
module.exports.Proto = require("./src/model/proto");
/** Mongoose Model additional features enricher */
module.exports.Enrich = require("./src/model/enrich");
/** Mongoose Documents routine operation*/
module.exports.Routine = require("./src/model/routine");
/** Common functions */
module.exports.Common = require("./src/common");
/** Task Runner */
module.exports.TaskRunner = require("./src/task.runner.js");
/** Fields library manager */
module.exports.Fields = require("./src/fields");
/** Application generic helpers */
module.exports.notFieldsFilter = require("./src/fields/filter.js");
module.exports.Forms = require("./src/form");
/** Form validation template **/
module.exports.Form = require("./src/form").Form;
/** Form validation template fabric **/
module.exports.FormFabric = require("./src/form").FormFabric;
/** Application initialization procedures */
module.exports.Init = require("./src/init").Init;
/** Application object */
module.exports.Application = null;
/** Application bootstrap helpers */
module.exports.Bootstrap = require("./src/bootstrap");
/** Application generic helpers */
module.exports.Generic = require("./src/generic/index.js");
/** Logic infrastructure: proxy-based logic with before/after action pipes */
module.exports.Logic = require("./src/logic/index.js");

/** Application stylers */
//for page's meta information
module.exports.notMetasStyler = require("./src/metas.js");
//for http headers files, web pages, XHR etc
module.exports.notHeadersStyler = require("./src/headers.js");

/** Interconnect between instances */
//static interface
module.exports.notCluster = require("./src/cluster");
//static provider
module.exports.notClusterRedisProvider = require("./src/cluster/cluster.redis");
