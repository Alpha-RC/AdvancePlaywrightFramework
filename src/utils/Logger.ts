/**
 * logger — Winston-backed logging for the TTACart framework.
 *
 * Two ways to use it:
 *   - `logger`              -> the shared root logger (framework-wide messages)
 *   - `createLogger(scope)` -> a child logger tagged with a scope label, so
 *                              every line shows WHERE it came from. Page Objects
 *                              pass their class name as the scope, e.g.
 *                              `createLogger('LoginPage')`.
 *
 * Level is driven by the LOG_LEVEL env var (default 'info'). Output goes to the
 * console (pretty, colourised) and to `logs/combined.log` (plain text) so CI
 * runs leave an artifact behind.
 */

import winston from 'winston';

const { combine, timestamp, printf, colorize, errors } = winston.format;

/* 
    in above statement winson.format contains a object like below
   
    winston.format = {
    combine: function() {},
    timestamp: function() {},
    printf: function() {},
    colorize: function() {},
    errors: function() {}

    and { combine, timestamp, printf, colorize, errors } is nothing but we are destructuring this object and getting each of these keys 
    as a variable from this winston.format object.

    meaning we are doing something like: let combine = function() {};
};
*/


const LOG_LEVEL = process.env.LOG_LEVEL ?? 'info';
// In above code, LOG_LEVEL is from process.env. which is populated with .env variables
// but when does dotenv.config() called to load LOG_LEVEL from .env?
// it is when dotenv.config() executes in playwright.config.ts before the logger is initialized then all the keys which are present in 
// .env file loaded into process.env.
// dotenv.config() is also called in src/config/env.ts. but first playwright.confg.ts is executed so we can access process.env.LOG_LEVEL
// without importing dotev module and calling dotenv.config() method in this Logger.js file to load them again.
// Defaults to 'info' if LOG_LEVEL is undefined or null.




const lineFormat = printf(( { level, message, timestamp: ts, scope } )=> {
    const tag = scope?`[${scope as string}]`:'';
    return `${ts as string} [${level}] ${tag} ${message as string}`;
});

// above function returns something like: /* 2026-06-02 07:40:01 [info] [LoginPage] clicked #login-button */

export const logger = winston.createLogger({
    level: LOG_LEVEL,
    format: combine( 
        errors({ stack: true }),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        lineFormat,
    ),
    transports: [
        new winston.transports.Console({
            format: combine(
                colorize({ level: true }),
                timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                lineFormat,
            ),
        }),
        new winston.transports.File({ filename: 'logs/combined.log' }),
    ],
});

/**
 * Build a scoped child logger. Every line it emits carries the `scope` label.
 * Use the calling class name as the scope.
 */
export function createLogger(scope: string): winston.Logger {
    return logger.child({ scope });
}

export type Logger = winston.Logger;

export default logger;