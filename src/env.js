const { objHas } = require("./common");

/**
 * Ключи, значения которых являются секретами и не должны попадать в логи
 */
const SECRET_KEY_PATTERN =
    /secret|password|passwd|token|credential|private|auth/i;

const ENVS = {
    process: process.env.NODE_ENV || "development",
};

module.exports = class notEnv {
    static LOG_STRING_ASSIGNMENTS = true;
    /**
     * Obsolete!
     * Wrapper for 'get'
     * @static
     *  @param   {string}      key  name of var
     *  @return {object|undefined}    value or undefined
     */
    static getEnv(key) {
        console.error("Obsolete: use Env.get instead!");
        return this.get(key);
    }

    /**
     *  Returns application environment variable
     * @static
     *  @param   {string}      key  name of var
     *  @return {object|undefined}    value or undefined
     */
    static get(key) {
        if (objHas(ENVS, key)) {
            return ENVS[key];
        } else {
            return undefined;
        }
    }

    /**
     * Obsolete!
     * Wrapper for 'set'
     * @static
     *  @param   {string}      key  name of var
     *  @param   {object}      val  value
     *  @return     {notEnv}      chainable
     */
    static setEnv(key, val) {
        console.error("Obsolete: use Env.set instead!");
        return this.set(key, val);
    }

    /**
     *  Setting application environment variable
     * @static
     *  @param   {string}      key  name of var
     *  @param   {object}      val  value
     *  @return     {notEnv}      chainable
     */
    static set(key, val) {
        if (notEnv.LOG_STRING_ASSIGNMENTS && typeof val === "string") {
            const masked =
                typeof key === "string" && SECRET_KEY_PATTERN.test(key)
                    ? "[hidden]"
                    : val;
            console.log("ENV SET ", key, " = ", masked);
        }
        ENVS[key] = val;
        return notEnv;
    }
};
