/** Proxy-based logic class (new alternative to Generic.GenericLogic) */
module.exports.LogicProxied = require("./logic.js");
/** Generic logic factory: merges action sets, registers before/after pipes, returns proxy instance */
module.exports.genericLogic = require("./generic.js");
/** Named before/after action pipes manager */
module.exports.NamedActionPipes = require("./named.actions.pipes.js");
/** Action execution dispatcher */
module.exports.ActionRunner = require("./action.runner.js");
/** Library of action sets (standart, standartOwn, increment) */
module.exports.actionsSetsLibrary = require("./actions/index.js");
/** Library of before-action sets (ownage, standartQueries, populate) */
module.exports.actionsBeforeLibrary = require("./actions.before/index.js");