import { cyan, getJstParts, green, SQL_KEYWORDS, yellow } from '@/database/logger/helper'
import fs from 'fs'
import path from 'path'
import { Logger, QueryRunner } from 'typeorm'
import util from 'util'

const LogLevel = {
  Query: 'query',
  Error: 'error',
  Slow: 'slow',
  Schema: 'schema',
  Migration: 'migration',
  Log: 'log',
  Info: 'info',
  Warn: 'warn',
} as const
type LogLevelType = (typeof LogLevel)[keyof typeof LogLevel]

const LOG_FILENAME = 'server-db'
const ROTATE_TIME = Number(process.env.LOG_FILE_ROTATE_DAYS ?? 7) * 24 * 60 * 60 * 1000

export class DBLogger implements Logger {
  private logDir: string
  private logFile: string
  private stream: fs.WriteStream
  private consoleLoggings: LogLevelType[]
  private fileLoggings: LogLevelType[]
  private birthtime: Date

  constructor() {
    this.logDir = this.resolvePath(import.meta.dirname)
    this.logFile = path.join(this.logDir, `${LOG_FILENAME}.log`)
    this.stream = fs.createWriteStream(this.logFile, { flags: 'a' })
    this.consoleLoggings = process.env.CONSOLE_LOGGINGS
      ? (process.env.CONSOLE_LOGGINGS.split(',') as LogLevelType[])
      : [LogLevel.Query, LogLevel.Schema, LogLevel.Error, LogLevel.Warn, LogLevel.Log, LogLevel.Migration]
    this.fileLoggings = process.env.FILE_LOGGINGS
      ? (process.env.FILE_LOGGINGS.split(',') as LogLevelType[])
      : [LogLevel.Query, LogLevel.Schema, LogLevel.Error, LogLevel.Warn, LogLevel.Log, LogLevel.Migration]
    if (fs.existsSync(this.logFile)) {
      const stats = fs.statSync(this.logFile)
      this.birthtime = stats.birthtime
    } else {
      this.birthtime = new Date()
    }
    process.on('exit', () => {
      this.stream.end()
    })
  }

  logQuery(query: string, parameters?: any[], _queryRunner?: QueryRunner) {
    this.writeLog(LogLevel.Query, query, { parameters })
  }

  logQueryError(err: string | Error, query: string, parameters?: any[], _queryRunner?: QueryRunner) {
    const error = err instanceof Error ? err.message : err
    this.writeLog(LogLevel.Error, 'Query failed', { query, parameters, error })
  }

  logQuerySlow(time: number, query: string, parameters?: any[], _queryRunner?: QueryRunner) {
    this.writeLog(LogLevel.Slow, 'Slow query', { time, query, parameters })
  }

  logSchemaBuild(message: string, _queryRunner?: QueryRunner) {
    this.writeLog(LogLevel.Schema, message)
  }

  logMigration(message: string, _queryRunner?: QueryRunner) {
    this.writeLog(LogLevel.Migration, message)
  }

  log(level: LogLevelType, message: any, _queryRunner?: QueryRunner) {
    this.writeLog(level, message)
  }

  private writeLog(level: LogLevelType, message: string, extra?: {}) {
    const now = new Date()

    // コンソール出力
    if (this.consoleLoggings.includes(level)) {
      const { year, month, day, hour, minute, second } = getJstParts(now)
      const datetime = green(`[${year}-${month}-${day} ${hour}:${minute}:${second}(+09:00)]`)
      const levelText = yellow(level.toUpperCase())
      let extraText = ''
      if (extra) {
        extraText = ` ${util.inspect(extra, { depth: null, colors: true })}`
      }
      let messageText = message
      if (level === LogLevel.Query) {
        messageText = this.formatSQL(message)
      }
      process.stdout.write(`${datetime} ${levelText}: ${messageText}${extraText}\n`)
    }

    // ファイル出力
    if (this.fileLoggings.includes(level)) {
      // ファイルローテーション
      if (this.birthtime.getFullYear() !== now.getFullYear() || this.birthtime.getMonth() !== now.getMonth() || this.birthtime.getDate() !== now.getDate()) {
        const { year, month, day } = getJstParts(this.birthtime)
        const createDate = `${year}${month}${day}`
        const rotated = path.join(this.logDir, `${LOG_FILENAME}-${createDate}.log`)
        fs.renameSync(this.logFile, rotated)
        const oldDate = new Date(this.birthtime.getTime() - ROTATE_TIME)
        const old = getJstParts(oldDate)
        const oldFile = path.join(this.logDir, `${LOG_FILENAME}-${old.year}${old.month}${old.day}.log`)
        if (fs.existsSync(oldFile)) {
          fs.unlinkSync(oldFile)
        }
        this.stream.end()
        this.stream = fs.createWriteStream(this.logFile, { flags: 'a' })
        this.birthtime = now
      }

      const log = {
        time: now.toISOString(),
        type: 'typeorm',
        level,
        message,
        extra,
      }
      this.stream.write(`${JSON.stringify(log)}\n`)
    }
  }

  private formatSQL(sql: string) {
    const words = sql.split(' ')
    return words.map((w) => (SQL_KEYWORDS.includes(w) ? cyan(w) : w)).join(' ')
  }

  private resolvePath(startDir: string) {
    let dir = startDir
    let prev = ''
    while (dir !== prev) {
      if (fs.existsSync(path.join(dir, 'logs'))) {
        return `${dir}/logs`
      }
      prev = dir
      dir = path.dirname(dir)
    }
    throw new Error('Could not find logs directory')
  }
}
