
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Employee
 * 
 */
export type Employee = $Result.DefaultSelection<Prisma.$EmployeePayload>
/**
 * Model EmployeeLogs
 * 
 */
export type EmployeeLogs = $Result.DefaultSelection<Prisma.$EmployeeLogsPayload>
/**
 * Model Breaks
 * 
 */
export type Breaks = $Result.DefaultSelection<Prisma.$BreaksPayload>
/**
 * Model Visitors
 * 
 */
export type Visitors = $Result.DefaultSelection<Prisma.$VisitorsPayload>
/**
 * Model VisitorsEntries
 * 
 */
export type VisitorsEntries = $Result.DefaultSelection<Prisma.$VisitorsEntriesPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const VisitType: {
  MEETING: 'MEETING',
  DELIVERY: 'DELIVERY',
  PICKUP: 'PICKUP',
  INSPECTION: 'INSPECTION',
  AUDIT: 'AUDIT',
  MAINTENANCE: 'MAINTENANCE',
  TRAINING: 'TRAINING',
  OTHER: 'OTHER'
};

export type VisitType = (typeof VisitType)[keyof typeof VisitType]


export const LogType: {
  IN: 'IN',
  OUT: 'OUT',
  BREAK: 'BREAK'
};

export type LogType = (typeof LogType)[keyof typeof LogType]

}

export type VisitType = $Enums.VisitType

export const VisitType: typeof $Enums.VisitType

export type LogType = $Enums.LogType

export const LogType: typeof $Enums.LogType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Employees
 * const employees = await prisma.employee.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Employees
   * const employees = await prisma.employee.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.employee`: Exposes CRUD operations for the **Employee** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Employees
    * const employees = await prisma.employee.findMany()
    * ```
    */
  get employee(): Prisma.EmployeeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.employeeLogs`: Exposes CRUD operations for the **EmployeeLogs** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EmployeeLogs
    * const employeeLogs = await prisma.employeeLogs.findMany()
    * ```
    */
  get employeeLogs(): Prisma.EmployeeLogsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.breaks`: Exposes CRUD operations for the **Breaks** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Breaks
    * const breaks = await prisma.breaks.findMany()
    * ```
    */
  get breaks(): Prisma.BreaksDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.visitors`: Exposes CRUD operations for the **Visitors** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Visitors
    * const visitors = await prisma.visitors.findMany()
    * ```
    */
  get visitors(): Prisma.VisitorsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.visitorsEntries`: Exposes CRUD operations for the **VisitorsEntries** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VisitorsEntries
    * const visitorsEntries = await prisma.visitorsEntries.findMany()
    * ```
    */
  get visitorsEntries(): Prisma.VisitorsEntriesDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.10.1
   * Query Engine version: 9b628578b3b7cae625e8c927178f15a170e74a9c
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Employee: 'Employee',
    EmployeeLogs: 'EmployeeLogs',
    Breaks: 'Breaks',
    Visitors: 'Visitors',
    VisitorsEntries: 'VisitorsEntries'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "employee" | "employeeLogs" | "breaks" | "visitors" | "visitorsEntries"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Employee: {
        payload: Prisma.$EmployeePayload<ExtArgs>
        fields: Prisma.EmployeeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmployeeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmployeeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>
          }
          findFirst: {
            args: Prisma.EmployeeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmployeeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>
          }
          findMany: {
            args: Prisma.EmployeeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>[]
          }
          create: {
            args: Prisma.EmployeeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>
          }
          createMany: {
            args: Prisma.EmployeeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmployeeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>[]
          }
          delete: {
            args: Prisma.EmployeeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>
          }
          update: {
            args: Prisma.EmployeeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>
          }
          deleteMany: {
            args: Prisma.EmployeeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmployeeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmployeeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>[]
          }
          upsert: {
            args: Prisma.EmployeeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeePayload>
          }
          aggregate: {
            args: Prisma.EmployeeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmployee>
          }
          groupBy: {
            args: Prisma.EmployeeGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmployeeGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmployeeCountArgs<ExtArgs>
            result: $Utils.Optional<EmployeeCountAggregateOutputType> | number
          }
        }
      }
      EmployeeLogs: {
        payload: Prisma.$EmployeeLogsPayload<ExtArgs>
        fields: Prisma.EmployeeLogsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmployeeLogsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmployeeLogsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>
          }
          findFirst: {
            args: Prisma.EmployeeLogsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmployeeLogsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>
          }
          findMany: {
            args: Prisma.EmployeeLogsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>[]
          }
          create: {
            args: Prisma.EmployeeLogsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>
          }
          createMany: {
            args: Prisma.EmployeeLogsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmployeeLogsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>[]
          }
          delete: {
            args: Prisma.EmployeeLogsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>
          }
          update: {
            args: Prisma.EmployeeLogsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>
          }
          deleteMany: {
            args: Prisma.EmployeeLogsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmployeeLogsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmployeeLogsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>[]
          }
          upsert: {
            args: Prisma.EmployeeLogsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployeeLogsPayload>
          }
          aggregate: {
            args: Prisma.EmployeeLogsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmployeeLogs>
          }
          groupBy: {
            args: Prisma.EmployeeLogsGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmployeeLogsGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmployeeLogsCountArgs<ExtArgs>
            result: $Utils.Optional<EmployeeLogsCountAggregateOutputType> | number
          }
        }
      }
      Breaks: {
        payload: Prisma.$BreaksPayload<ExtArgs>
        fields: Prisma.BreaksFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BreaksFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BreaksFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>
          }
          findFirst: {
            args: Prisma.BreaksFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BreaksFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>
          }
          findMany: {
            args: Prisma.BreaksFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>[]
          }
          create: {
            args: Prisma.BreaksCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>
          }
          createMany: {
            args: Prisma.BreaksCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BreaksCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>[]
          }
          delete: {
            args: Prisma.BreaksDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>
          }
          update: {
            args: Prisma.BreaksUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>
          }
          deleteMany: {
            args: Prisma.BreaksDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BreaksUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BreaksUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>[]
          }
          upsert: {
            args: Prisma.BreaksUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BreaksPayload>
          }
          aggregate: {
            args: Prisma.BreaksAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBreaks>
          }
          groupBy: {
            args: Prisma.BreaksGroupByArgs<ExtArgs>
            result: $Utils.Optional<BreaksGroupByOutputType>[]
          }
          count: {
            args: Prisma.BreaksCountArgs<ExtArgs>
            result: $Utils.Optional<BreaksCountAggregateOutputType> | number
          }
        }
      }
      Visitors: {
        payload: Prisma.$VisitorsPayload<ExtArgs>
        fields: Prisma.VisitorsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VisitorsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VisitorsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>
          }
          findFirst: {
            args: Prisma.VisitorsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VisitorsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>
          }
          findMany: {
            args: Prisma.VisitorsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>[]
          }
          create: {
            args: Prisma.VisitorsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>
          }
          createMany: {
            args: Prisma.VisitorsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VisitorsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>[]
          }
          delete: {
            args: Prisma.VisitorsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>
          }
          update: {
            args: Prisma.VisitorsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>
          }
          deleteMany: {
            args: Prisma.VisitorsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VisitorsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VisitorsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>[]
          }
          upsert: {
            args: Prisma.VisitorsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsPayload>
          }
          aggregate: {
            args: Prisma.VisitorsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVisitors>
          }
          groupBy: {
            args: Prisma.VisitorsGroupByArgs<ExtArgs>
            result: $Utils.Optional<VisitorsGroupByOutputType>[]
          }
          count: {
            args: Prisma.VisitorsCountArgs<ExtArgs>
            result: $Utils.Optional<VisitorsCountAggregateOutputType> | number
          }
        }
      }
      VisitorsEntries: {
        payload: Prisma.$VisitorsEntriesPayload<ExtArgs>
        fields: Prisma.VisitorsEntriesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VisitorsEntriesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VisitorsEntriesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>
          }
          findFirst: {
            args: Prisma.VisitorsEntriesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VisitorsEntriesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>
          }
          findMany: {
            args: Prisma.VisitorsEntriesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>[]
          }
          create: {
            args: Prisma.VisitorsEntriesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>
          }
          createMany: {
            args: Prisma.VisitorsEntriesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VisitorsEntriesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>[]
          }
          delete: {
            args: Prisma.VisitorsEntriesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>
          }
          update: {
            args: Prisma.VisitorsEntriesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>
          }
          deleteMany: {
            args: Prisma.VisitorsEntriesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VisitorsEntriesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VisitorsEntriesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>[]
          }
          upsert: {
            args: Prisma.VisitorsEntriesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VisitorsEntriesPayload>
          }
          aggregate: {
            args: Prisma.VisitorsEntriesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVisitorsEntries>
          }
          groupBy: {
            args: Prisma.VisitorsEntriesGroupByArgs<ExtArgs>
            result: $Utils.Optional<VisitorsEntriesGroupByOutputType>[]
          }
          count: {
            args: Prisma.VisitorsEntriesCountArgs<ExtArgs>
            result: $Utils.Optional<VisitorsEntriesCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    employee?: EmployeeOmit
    employeeLogs?: EmployeeLogsOmit
    breaks?: BreaksOmit
    visitors?: VisitorsOmit
    visitorsEntries?: VisitorsEntriesOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type EmployeeCountOutputType
   */

  export type EmployeeCountOutputType = {
    logs: number
    breaks: number
    visitors: number
  }

  export type EmployeeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    logs?: boolean | EmployeeCountOutputTypeCountLogsArgs
    breaks?: boolean | EmployeeCountOutputTypeCountBreaksArgs
    visitors?: boolean | EmployeeCountOutputTypeCountVisitorsArgs
  }

  // Custom InputTypes
  /**
   * EmployeeCountOutputType without action
   */
  export type EmployeeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeCountOutputType
     */
    select?: EmployeeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EmployeeCountOutputType without action
   */
  export type EmployeeCountOutputTypeCountLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmployeeLogsWhereInput
  }

  /**
   * EmployeeCountOutputType without action
   */
  export type EmployeeCountOutputTypeCountBreaksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BreaksWhereInput
  }

  /**
   * EmployeeCountOutputType without action
   */
  export type EmployeeCountOutputTypeCountVisitorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VisitorsEntriesWhereInput
  }


  /**
   * Count Type VisitorsCountOutputType
   */

  export type VisitorsCountOutputType = {
    entries: number
  }

  export type VisitorsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entries?: boolean | VisitorsCountOutputTypeCountEntriesArgs
  }

  // Custom InputTypes
  /**
   * VisitorsCountOutputType without action
   */
  export type VisitorsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsCountOutputType
     */
    select?: VisitorsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VisitorsCountOutputType without action
   */
  export type VisitorsCountOutputTypeCountEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VisitorsEntriesWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Employee
   */

  export type AggregateEmployee = {
    _count: EmployeeCountAggregateOutputType | null
    _min: EmployeeMinAggregateOutputType | null
    _max: EmployeeMaxAggregateOutputType | null
  }

  export type EmployeeMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    name: string | null
    email: string | null
    phone: string | null
    department: string | null
    position: string | null
    address: string | null
    updatedAt: Date | null
    hasVisitors: boolean | null
  }

  export type EmployeeMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    name: string | null
    email: string | null
    phone: string | null
    department: string | null
    position: string | null
    address: string | null
    updatedAt: Date | null
    hasVisitors: boolean | null
  }

  export type EmployeeCountAggregateOutputType = {
    id: number
    createdAt: number
    name: number
    email: number
    phone: number
    department: number
    position: number
    address: number
    updatedAt: number
    hasVisitors: number
    _all: number
  }


  export type EmployeeMinAggregateInputType = {
    id?: true
    createdAt?: true
    name?: true
    email?: true
    phone?: true
    department?: true
    position?: true
    address?: true
    updatedAt?: true
    hasVisitors?: true
  }

  export type EmployeeMaxAggregateInputType = {
    id?: true
    createdAt?: true
    name?: true
    email?: true
    phone?: true
    department?: true
    position?: true
    address?: true
    updatedAt?: true
    hasVisitors?: true
  }

  export type EmployeeCountAggregateInputType = {
    id?: true
    createdAt?: true
    name?: true
    email?: true
    phone?: true
    department?: true
    position?: true
    address?: true
    updatedAt?: true
    hasVisitors?: true
    _all?: true
  }

  export type EmployeeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Employee to aggregate.
     */
    where?: EmployeeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employees to fetch.
     */
    orderBy?: EmployeeOrderByWithRelationInput | EmployeeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EmployeeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Employees
    **/
    _count?: true | EmployeeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmployeeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmployeeMaxAggregateInputType
  }

  export type GetEmployeeAggregateType<T extends EmployeeAggregateArgs> = {
        [P in keyof T & keyof AggregateEmployee]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmployee[P]>
      : GetScalarType<T[P], AggregateEmployee[P]>
  }




  export type EmployeeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmployeeWhereInput
    orderBy?: EmployeeOrderByWithAggregationInput | EmployeeOrderByWithAggregationInput[]
    by: EmployeeScalarFieldEnum[] | EmployeeScalarFieldEnum
    having?: EmployeeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmployeeCountAggregateInputType | true
    _min?: EmployeeMinAggregateInputType
    _max?: EmployeeMaxAggregateInputType
  }

  export type EmployeeGroupByOutputType = {
    id: string
    createdAt: Date
    name: string
    email: string | null
    phone: string | null
    department: string | null
    position: string | null
    address: string | null
    updatedAt: Date
    hasVisitors: boolean
    _count: EmployeeCountAggregateOutputType | null
    _min: EmployeeMinAggregateOutputType | null
    _max: EmployeeMaxAggregateOutputType | null
  }

  type GetEmployeeGroupByPayload<T extends EmployeeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmployeeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmployeeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmployeeGroupByOutputType[P]>
            : GetScalarType<T[P], EmployeeGroupByOutputType[P]>
        }
      >
    >


  export type EmployeeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    department?: boolean
    position?: boolean
    address?: boolean
    updatedAt?: boolean
    hasVisitors?: boolean
    logs?: boolean | Employee$logsArgs<ExtArgs>
    breaks?: boolean | Employee$breaksArgs<ExtArgs>
    visitors?: boolean | Employee$visitorsArgs<ExtArgs>
    _count?: boolean | EmployeeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["employee"]>

  export type EmployeeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    department?: boolean
    position?: boolean
    address?: boolean
    updatedAt?: boolean
    hasVisitors?: boolean
  }, ExtArgs["result"]["employee"]>

  export type EmployeeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    department?: boolean
    position?: boolean
    address?: boolean
    updatedAt?: boolean
    hasVisitors?: boolean
  }, ExtArgs["result"]["employee"]>

  export type EmployeeSelectScalar = {
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    department?: boolean
    position?: boolean
    address?: boolean
    updatedAt?: boolean
    hasVisitors?: boolean
  }

  export type EmployeeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "name" | "email" | "phone" | "department" | "position" | "address" | "updatedAt" | "hasVisitors", ExtArgs["result"]["employee"]>
  export type EmployeeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    logs?: boolean | Employee$logsArgs<ExtArgs>
    breaks?: boolean | Employee$breaksArgs<ExtArgs>
    visitors?: boolean | Employee$visitorsArgs<ExtArgs>
    _count?: boolean | EmployeeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EmployeeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type EmployeeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $EmployeePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Employee"
    objects: {
      logs: Prisma.$EmployeeLogsPayload<ExtArgs>[]
      breaks: Prisma.$BreaksPayload<ExtArgs>[]
      visitors: Prisma.$VisitorsEntriesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      name: string
      email: string | null
      phone: string | null
      department: string | null
      position: string | null
      address: string | null
      updatedAt: Date
      hasVisitors: boolean
    }, ExtArgs["result"]["employee"]>
    composites: {}
  }

  type EmployeeGetPayload<S extends boolean | null | undefined | EmployeeDefaultArgs> = $Result.GetResult<Prisma.$EmployeePayload, S>

  type EmployeeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmployeeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmployeeCountAggregateInputType | true
    }

  export interface EmployeeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Employee'], meta: { name: 'Employee' } }
    /**
     * Find zero or one Employee that matches the filter.
     * @param {EmployeeFindUniqueArgs} args - Arguments to find a Employee
     * @example
     * // Get one Employee
     * const employee = await prisma.employee.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmployeeFindUniqueArgs>(args: SelectSubset<T, EmployeeFindUniqueArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Employee that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmployeeFindUniqueOrThrowArgs} args - Arguments to find a Employee
     * @example
     * // Get one Employee
     * const employee = await prisma.employee.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmployeeFindUniqueOrThrowArgs>(args: SelectSubset<T, EmployeeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Employee that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeFindFirstArgs} args - Arguments to find a Employee
     * @example
     * // Get one Employee
     * const employee = await prisma.employee.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmployeeFindFirstArgs>(args?: SelectSubset<T, EmployeeFindFirstArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Employee that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeFindFirstOrThrowArgs} args - Arguments to find a Employee
     * @example
     * // Get one Employee
     * const employee = await prisma.employee.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmployeeFindFirstOrThrowArgs>(args?: SelectSubset<T, EmployeeFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Employees that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Employees
     * const employees = await prisma.employee.findMany()
     * 
     * // Get first 10 Employees
     * const employees = await prisma.employee.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const employeeWithIdOnly = await prisma.employee.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EmployeeFindManyArgs>(args?: SelectSubset<T, EmployeeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Employee.
     * @param {EmployeeCreateArgs} args - Arguments to create a Employee.
     * @example
     * // Create one Employee
     * const Employee = await prisma.employee.create({
     *   data: {
     *     // ... data to create a Employee
     *   }
     * })
     * 
     */
    create<T extends EmployeeCreateArgs>(args: SelectSubset<T, EmployeeCreateArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Employees.
     * @param {EmployeeCreateManyArgs} args - Arguments to create many Employees.
     * @example
     * // Create many Employees
     * const employee = await prisma.employee.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EmployeeCreateManyArgs>(args?: SelectSubset<T, EmployeeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Employees and returns the data saved in the database.
     * @param {EmployeeCreateManyAndReturnArgs} args - Arguments to create many Employees.
     * @example
     * // Create many Employees
     * const employee = await prisma.employee.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Employees and only return the `id`
     * const employeeWithIdOnly = await prisma.employee.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EmployeeCreateManyAndReturnArgs>(args?: SelectSubset<T, EmployeeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Employee.
     * @param {EmployeeDeleteArgs} args - Arguments to delete one Employee.
     * @example
     * // Delete one Employee
     * const Employee = await prisma.employee.delete({
     *   where: {
     *     // ... filter to delete one Employee
     *   }
     * })
     * 
     */
    delete<T extends EmployeeDeleteArgs>(args: SelectSubset<T, EmployeeDeleteArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Employee.
     * @param {EmployeeUpdateArgs} args - Arguments to update one Employee.
     * @example
     * // Update one Employee
     * const employee = await prisma.employee.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EmployeeUpdateArgs>(args: SelectSubset<T, EmployeeUpdateArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Employees.
     * @param {EmployeeDeleteManyArgs} args - Arguments to filter Employees to delete.
     * @example
     * // Delete a few Employees
     * const { count } = await prisma.employee.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EmployeeDeleteManyArgs>(args?: SelectSubset<T, EmployeeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Employees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Employees
     * const employee = await prisma.employee.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EmployeeUpdateManyArgs>(args: SelectSubset<T, EmployeeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Employees and returns the data updated in the database.
     * @param {EmployeeUpdateManyAndReturnArgs} args - Arguments to update many Employees.
     * @example
     * // Update many Employees
     * const employee = await prisma.employee.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Employees and only return the `id`
     * const employeeWithIdOnly = await prisma.employee.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EmployeeUpdateManyAndReturnArgs>(args: SelectSubset<T, EmployeeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Employee.
     * @param {EmployeeUpsertArgs} args - Arguments to update or create a Employee.
     * @example
     * // Update or create a Employee
     * const employee = await prisma.employee.upsert({
     *   create: {
     *     // ... data to create a Employee
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Employee we want to update
     *   }
     * })
     */
    upsert<T extends EmployeeUpsertArgs>(args: SelectSubset<T, EmployeeUpsertArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Employees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeCountArgs} args - Arguments to filter Employees to count.
     * @example
     * // Count the number of Employees
     * const count = await prisma.employee.count({
     *   where: {
     *     // ... the filter for the Employees we want to count
     *   }
     * })
    **/
    count<T extends EmployeeCountArgs>(
      args?: Subset<T, EmployeeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmployeeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Employee.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmployeeAggregateArgs>(args: Subset<T, EmployeeAggregateArgs>): Prisma.PrismaPromise<GetEmployeeAggregateType<T>>

    /**
     * Group by Employee.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EmployeeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmployeeGroupByArgs['orderBy'] }
        : { orderBy?: EmployeeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmployeeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmployeeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Employee model
   */
  readonly fields: EmployeeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Employee.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmployeeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    logs<T extends Employee$logsArgs<ExtArgs> = {}>(args?: Subset<T, Employee$logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    breaks<T extends Employee$breaksArgs<ExtArgs> = {}>(args?: Subset<T, Employee$breaksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    visitors<T extends Employee$visitorsArgs<ExtArgs> = {}>(args?: Subset<T, Employee$visitorsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Employee model
   */
  interface EmployeeFieldRefs {
    readonly id: FieldRef<"Employee", 'String'>
    readonly createdAt: FieldRef<"Employee", 'DateTime'>
    readonly name: FieldRef<"Employee", 'String'>
    readonly email: FieldRef<"Employee", 'String'>
    readonly phone: FieldRef<"Employee", 'String'>
    readonly department: FieldRef<"Employee", 'String'>
    readonly position: FieldRef<"Employee", 'String'>
    readonly address: FieldRef<"Employee", 'String'>
    readonly updatedAt: FieldRef<"Employee", 'DateTime'>
    readonly hasVisitors: FieldRef<"Employee", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Employee findUnique
   */
  export type EmployeeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * Filter, which Employee to fetch.
     */
    where: EmployeeWhereUniqueInput
  }

  /**
   * Employee findUniqueOrThrow
   */
  export type EmployeeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * Filter, which Employee to fetch.
     */
    where: EmployeeWhereUniqueInput
  }

  /**
   * Employee findFirst
   */
  export type EmployeeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * Filter, which Employee to fetch.
     */
    where?: EmployeeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employees to fetch.
     */
    orderBy?: EmployeeOrderByWithRelationInput | EmployeeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Employees.
     */
    cursor?: EmployeeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Employees.
     */
    distinct?: EmployeeScalarFieldEnum | EmployeeScalarFieldEnum[]
  }

  /**
   * Employee findFirstOrThrow
   */
  export type EmployeeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * Filter, which Employee to fetch.
     */
    where?: EmployeeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employees to fetch.
     */
    orderBy?: EmployeeOrderByWithRelationInput | EmployeeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Employees.
     */
    cursor?: EmployeeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Employees.
     */
    distinct?: EmployeeScalarFieldEnum | EmployeeScalarFieldEnum[]
  }

  /**
   * Employee findMany
   */
  export type EmployeeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * Filter, which Employees to fetch.
     */
    where?: EmployeeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employees to fetch.
     */
    orderBy?: EmployeeOrderByWithRelationInput | EmployeeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Employees.
     */
    cursor?: EmployeeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employees.
     */
    skip?: number
    distinct?: EmployeeScalarFieldEnum | EmployeeScalarFieldEnum[]
  }

  /**
   * Employee create
   */
  export type EmployeeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * The data needed to create a Employee.
     */
    data: XOR<EmployeeCreateInput, EmployeeUncheckedCreateInput>
  }

  /**
   * Employee createMany
   */
  export type EmployeeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Employees.
     */
    data: EmployeeCreateManyInput | EmployeeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Employee createManyAndReturn
   */
  export type EmployeeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * The data used to create many Employees.
     */
    data: EmployeeCreateManyInput | EmployeeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Employee update
   */
  export type EmployeeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * The data needed to update a Employee.
     */
    data: XOR<EmployeeUpdateInput, EmployeeUncheckedUpdateInput>
    /**
     * Choose, which Employee to update.
     */
    where: EmployeeWhereUniqueInput
  }

  /**
   * Employee updateMany
   */
  export type EmployeeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Employees.
     */
    data: XOR<EmployeeUpdateManyMutationInput, EmployeeUncheckedUpdateManyInput>
    /**
     * Filter which Employees to update
     */
    where?: EmployeeWhereInput
    /**
     * Limit how many Employees to update.
     */
    limit?: number
  }

  /**
   * Employee updateManyAndReturn
   */
  export type EmployeeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * The data used to update Employees.
     */
    data: XOR<EmployeeUpdateManyMutationInput, EmployeeUncheckedUpdateManyInput>
    /**
     * Filter which Employees to update
     */
    where?: EmployeeWhereInput
    /**
     * Limit how many Employees to update.
     */
    limit?: number
  }

  /**
   * Employee upsert
   */
  export type EmployeeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * The filter to search for the Employee to update in case it exists.
     */
    where: EmployeeWhereUniqueInput
    /**
     * In case the Employee found by the `where` argument doesn't exist, create a new Employee with this data.
     */
    create: XOR<EmployeeCreateInput, EmployeeUncheckedCreateInput>
    /**
     * In case the Employee was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmployeeUpdateInput, EmployeeUncheckedUpdateInput>
  }

  /**
   * Employee delete
   */
  export type EmployeeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
    /**
     * Filter which Employee to delete.
     */
    where: EmployeeWhereUniqueInput
  }

  /**
   * Employee deleteMany
   */
  export type EmployeeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Employees to delete
     */
    where?: EmployeeWhereInput
    /**
     * Limit how many Employees to delete.
     */
    limit?: number
  }

  /**
   * Employee.logs
   */
  export type Employee$logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    where?: EmployeeLogsWhereInput
    orderBy?: EmployeeLogsOrderByWithRelationInput | EmployeeLogsOrderByWithRelationInput[]
    cursor?: EmployeeLogsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmployeeLogsScalarFieldEnum | EmployeeLogsScalarFieldEnum[]
  }

  /**
   * Employee.breaks
   */
  export type Employee$breaksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    where?: BreaksWhereInput
    orderBy?: BreaksOrderByWithRelationInput | BreaksOrderByWithRelationInput[]
    cursor?: BreaksWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BreaksScalarFieldEnum | BreaksScalarFieldEnum[]
  }

  /**
   * Employee.visitors
   */
  export type Employee$visitorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    where?: VisitorsEntriesWhereInput
    orderBy?: VisitorsEntriesOrderByWithRelationInput | VisitorsEntriesOrderByWithRelationInput[]
    cursor?: VisitorsEntriesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VisitorsEntriesScalarFieldEnum | VisitorsEntriesScalarFieldEnum[]
  }

  /**
   * Employee without action
   */
  export type EmployeeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employee
     */
    select?: EmployeeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employee
     */
    omit?: EmployeeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeInclude<ExtArgs> | null
  }


  /**
   * Model EmployeeLogs
   */

  export type AggregateEmployeeLogs = {
    _count: EmployeeLogsCountAggregateOutputType | null
    _min: EmployeeLogsMinAggregateOutputType | null
    _max: EmployeeLogsMaxAggregateOutputType | null
  }

  export type EmployeeLogsMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    employeeId: string | null
    LogType: $Enums.LogType | null
    details: string | null
    updatedAt: Date | null
  }

  export type EmployeeLogsMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    employeeId: string | null
    LogType: $Enums.LogType | null
    details: string | null
    updatedAt: Date | null
  }

  export type EmployeeLogsCountAggregateOutputType = {
    id: number
    createdAt: number
    employeeId: number
    LogType: number
    details: number
    updatedAt: number
    _all: number
  }


  export type EmployeeLogsMinAggregateInputType = {
    id?: true
    createdAt?: true
    employeeId?: true
    LogType?: true
    details?: true
    updatedAt?: true
  }

  export type EmployeeLogsMaxAggregateInputType = {
    id?: true
    createdAt?: true
    employeeId?: true
    LogType?: true
    details?: true
    updatedAt?: true
  }

  export type EmployeeLogsCountAggregateInputType = {
    id?: true
    createdAt?: true
    employeeId?: true
    LogType?: true
    details?: true
    updatedAt?: true
    _all?: true
  }

  export type EmployeeLogsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmployeeLogs to aggregate.
     */
    where?: EmployeeLogsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployeeLogs to fetch.
     */
    orderBy?: EmployeeLogsOrderByWithRelationInput | EmployeeLogsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EmployeeLogsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployeeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployeeLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EmployeeLogs
    **/
    _count?: true | EmployeeLogsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmployeeLogsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmployeeLogsMaxAggregateInputType
  }

  export type GetEmployeeLogsAggregateType<T extends EmployeeLogsAggregateArgs> = {
        [P in keyof T & keyof AggregateEmployeeLogs]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmployeeLogs[P]>
      : GetScalarType<T[P], AggregateEmployeeLogs[P]>
  }




  export type EmployeeLogsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmployeeLogsWhereInput
    orderBy?: EmployeeLogsOrderByWithAggregationInput | EmployeeLogsOrderByWithAggregationInput[]
    by: EmployeeLogsScalarFieldEnum[] | EmployeeLogsScalarFieldEnum
    having?: EmployeeLogsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmployeeLogsCountAggregateInputType | true
    _min?: EmployeeLogsMinAggregateInputType
    _max?: EmployeeLogsMaxAggregateInputType
  }

  export type EmployeeLogsGroupByOutputType = {
    id: string
    createdAt: Date
    employeeId: string
    LogType: $Enums.LogType
    details: string | null
    updatedAt: Date
    _count: EmployeeLogsCountAggregateOutputType | null
    _min: EmployeeLogsMinAggregateOutputType | null
    _max: EmployeeLogsMaxAggregateOutputType | null
  }

  type GetEmployeeLogsGroupByPayload<T extends EmployeeLogsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmployeeLogsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmployeeLogsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmployeeLogsGroupByOutputType[P]>
            : GetScalarType<T[P], EmployeeLogsGroupByOutputType[P]>
        }
      >
    >


  export type EmployeeLogsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    employeeId?: boolean
    LogType?: boolean
    details?: boolean
    updatedAt?: boolean
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["employeeLogs"]>

  export type EmployeeLogsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    employeeId?: boolean
    LogType?: boolean
    details?: boolean
    updatedAt?: boolean
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["employeeLogs"]>

  export type EmployeeLogsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    employeeId?: boolean
    LogType?: boolean
    details?: boolean
    updatedAt?: boolean
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["employeeLogs"]>

  export type EmployeeLogsSelectScalar = {
    id?: boolean
    createdAt?: boolean
    employeeId?: boolean
    LogType?: boolean
    details?: boolean
    updatedAt?: boolean
  }

  export type EmployeeLogsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "employeeId" | "LogType" | "details" | "updatedAt", ExtArgs["result"]["employeeLogs"]>
  export type EmployeeLogsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }
  export type EmployeeLogsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }
  export type EmployeeLogsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }

  export type $EmployeeLogsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EmployeeLogs"
    objects: {
      employee: Prisma.$EmployeePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      employeeId: string
      LogType: $Enums.LogType
      details: string | null
      updatedAt: Date
    }, ExtArgs["result"]["employeeLogs"]>
    composites: {}
  }

  type EmployeeLogsGetPayload<S extends boolean | null | undefined | EmployeeLogsDefaultArgs> = $Result.GetResult<Prisma.$EmployeeLogsPayload, S>

  type EmployeeLogsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmployeeLogsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmployeeLogsCountAggregateInputType | true
    }

  export interface EmployeeLogsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EmployeeLogs'], meta: { name: 'EmployeeLogs' } }
    /**
     * Find zero or one EmployeeLogs that matches the filter.
     * @param {EmployeeLogsFindUniqueArgs} args - Arguments to find a EmployeeLogs
     * @example
     * // Get one EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmployeeLogsFindUniqueArgs>(args: SelectSubset<T, EmployeeLogsFindUniqueArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EmployeeLogs that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmployeeLogsFindUniqueOrThrowArgs} args - Arguments to find a EmployeeLogs
     * @example
     * // Get one EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmployeeLogsFindUniqueOrThrowArgs>(args: SelectSubset<T, EmployeeLogsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmployeeLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeLogsFindFirstArgs} args - Arguments to find a EmployeeLogs
     * @example
     * // Get one EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmployeeLogsFindFirstArgs>(args?: SelectSubset<T, EmployeeLogsFindFirstArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmployeeLogs that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeLogsFindFirstOrThrowArgs} args - Arguments to find a EmployeeLogs
     * @example
     * // Get one EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmployeeLogsFindFirstOrThrowArgs>(args?: SelectSubset<T, EmployeeLogsFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EmployeeLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeLogsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.findMany()
     * 
     * // Get first 10 EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const employeeLogsWithIdOnly = await prisma.employeeLogs.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EmployeeLogsFindManyArgs>(args?: SelectSubset<T, EmployeeLogsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EmployeeLogs.
     * @param {EmployeeLogsCreateArgs} args - Arguments to create a EmployeeLogs.
     * @example
     * // Create one EmployeeLogs
     * const EmployeeLogs = await prisma.employeeLogs.create({
     *   data: {
     *     // ... data to create a EmployeeLogs
     *   }
     * })
     * 
     */
    create<T extends EmployeeLogsCreateArgs>(args: SelectSubset<T, EmployeeLogsCreateArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EmployeeLogs.
     * @param {EmployeeLogsCreateManyArgs} args - Arguments to create many EmployeeLogs.
     * @example
     * // Create many EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EmployeeLogsCreateManyArgs>(args?: SelectSubset<T, EmployeeLogsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EmployeeLogs and returns the data saved in the database.
     * @param {EmployeeLogsCreateManyAndReturnArgs} args - Arguments to create many EmployeeLogs.
     * @example
     * // Create many EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EmployeeLogs and only return the `id`
     * const employeeLogsWithIdOnly = await prisma.employeeLogs.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EmployeeLogsCreateManyAndReturnArgs>(args?: SelectSubset<T, EmployeeLogsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EmployeeLogs.
     * @param {EmployeeLogsDeleteArgs} args - Arguments to delete one EmployeeLogs.
     * @example
     * // Delete one EmployeeLogs
     * const EmployeeLogs = await prisma.employeeLogs.delete({
     *   where: {
     *     // ... filter to delete one EmployeeLogs
     *   }
     * })
     * 
     */
    delete<T extends EmployeeLogsDeleteArgs>(args: SelectSubset<T, EmployeeLogsDeleteArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EmployeeLogs.
     * @param {EmployeeLogsUpdateArgs} args - Arguments to update one EmployeeLogs.
     * @example
     * // Update one EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EmployeeLogsUpdateArgs>(args: SelectSubset<T, EmployeeLogsUpdateArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EmployeeLogs.
     * @param {EmployeeLogsDeleteManyArgs} args - Arguments to filter EmployeeLogs to delete.
     * @example
     * // Delete a few EmployeeLogs
     * const { count } = await prisma.employeeLogs.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EmployeeLogsDeleteManyArgs>(args?: SelectSubset<T, EmployeeLogsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmployeeLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeLogsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EmployeeLogsUpdateManyArgs>(args: SelectSubset<T, EmployeeLogsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmployeeLogs and returns the data updated in the database.
     * @param {EmployeeLogsUpdateManyAndReturnArgs} args - Arguments to update many EmployeeLogs.
     * @example
     * // Update many EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EmployeeLogs and only return the `id`
     * const employeeLogsWithIdOnly = await prisma.employeeLogs.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EmployeeLogsUpdateManyAndReturnArgs>(args: SelectSubset<T, EmployeeLogsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EmployeeLogs.
     * @param {EmployeeLogsUpsertArgs} args - Arguments to update or create a EmployeeLogs.
     * @example
     * // Update or create a EmployeeLogs
     * const employeeLogs = await prisma.employeeLogs.upsert({
     *   create: {
     *     // ... data to create a EmployeeLogs
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmployeeLogs we want to update
     *   }
     * })
     */
    upsert<T extends EmployeeLogsUpsertArgs>(args: SelectSubset<T, EmployeeLogsUpsertArgs<ExtArgs>>): Prisma__EmployeeLogsClient<$Result.GetResult<Prisma.$EmployeeLogsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EmployeeLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeLogsCountArgs} args - Arguments to filter EmployeeLogs to count.
     * @example
     * // Count the number of EmployeeLogs
     * const count = await prisma.employeeLogs.count({
     *   where: {
     *     // ... the filter for the EmployeeLogs we want to count
     *   }
     * })
    **/
    count<T extends EmployeeLogsCountArgs>(
      args?: Subset<T, EmployeeLogsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmployeeLogsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EmployeeLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeLogsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmployeeLogsAggregateArgs>(args: Subset<T, EmployeeLogsAggregateArgs>): Prisma.PrismaPromise<GetEmployeeLogsAggregateType<T>>

    /**
     * Group by EmployeeLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployeeLogsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EmployeeLogsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmployeeLogsGroupByArgs['orderBy'] }
        : { orderBy?: EmployeeLogsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmployeeLogsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmployeeLogsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EmployeeLogs model
   */
  readonly fields: EmployeeLogsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EmployeeLogs.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmployeeLogsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    employee<T extends EmployeeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EmployeeDefaultArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EmployeeLogs model
   */
  interface EmployeeLogsFieldRefs {
    readonly id: FieldRef<"EmployeeLogs", 'String'>
    readonly createdAt: FieldRef<"EmployeeLogs", 'DateTime'>
    readonly employeeId: FieldRef<"EmployeeLogs", 'String'>
    readonly LogType: FieldRef<"EmployeeLogs", 'LogType'>
    readonly details: FieldRef<"EmployeeLogs", 'String'>
    readonly updatedAt: FieldRef<"EmployeeLogs", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * EmployeeLogs findUnique
   */
  export type EmployeeLogsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * Filter, which EmployeeLogs to fetch.
     */
    where: EmployeeLogsWhereUniqueInput
  }

  /**
   * EmployeeLogs findUniqueOrThrow
   */
  export type EmployeeLogsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * Filter, which EmployeeLogs to fetch.
     */
    where: EmployeeLogsWhereUniqueInput
  }

  /**
   * EmployeeLogs findFirst
   */
  export type EmployeeLogsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * Filter, which EmployeeLogs to fetch.
     */
    where?: EmployeeLogsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployeeLogs to fetch.
     */
    orderBy?: EmployeeLogsOrderByWithRelationInput | EmployeeLogsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmployeeLogs.
     */
    cursor?: EmployeeLogsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployeeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployeeLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmployeeLogs.
     */
    distinct?: EmployeeLogsScalarFieldEnum | EmployeeLogsScalarFieldEnum[]
  }

  /**
   * EmployeeLogs findFirstOrThrow
   */
  export type EmployeeLogsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * Filter, which EmployeeLogs to fetch.
     */
    where?: EmployeeLogsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployeeLogs to fetch.
     */
    orderBy?: EmployeeLogsOrderByWithRelationInput | EmployeeLogsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmployeeLogs.
     */
    cursor?: EmployeeLogsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployeeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployeeLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmployeeLogs.
     */
    distinct?: EmployeeLogsScalarFieldEnum | EmployeeLogsScalarFieldEnum[]
  }

  /**
   * EmployeeLogs findMany
   */
  export type EmployeeLogsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * Filter, which EmployeeLogs to fetch.
     */
    where?: EmployeeLogsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployeeLogs to fetch.
     */
    orderBy?: EmployeeLogsOrderByWithRelationInput | EmployeeLogsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EmployeeLogs.
     */
    cursor?: EmployeeLogsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployeeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployeeLogs.
     */
    skip?: number
    distinct?: EmployeeLogsScalarFieldEnum | EmployeeLogsScalarFieldEnum[]
  }

  /**
   * EmployeeLogs create
   */
  export type EmployeeLogsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * The data needed to create a EmployeeLogs.
     */
    data: XOR<EmployeeLogsCreateInput, EmployeeLogsUncheckedCreateInput>
  }

  /**
   * EmployeeLogs createMany
   */
  export type EmployeeLogsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EmployeeLogs.
     */
    data: EmployeeLogsCreateManyInput | EmployeeLogsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmployeeLogs createManyAndReturn
   */
  export type EmployeeLogsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * The data used to create many EmployeeLogs.
     */
    data: EmployeeLogsCreateManyInput | EmployeeLogsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmployeeLogs update
   */
  export type EmployeeLogsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * The data needed to update a EmployeeLogs.
     */
    data: XOR<EmployeeLogsUpdateInput, EmployeeLogsUncheckedUpdateInput>
    /**
     * Choose, which EmployeeLogs to update.
     */
    where: EmployeeLogsWhereUniqueInput
  }

  /**
   * EmployeeLogs updateMany
   */
  export type EmployeeLogsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EmployeeLogs.
     */
    data: XOR<EmployeeLogsUpdateManyMutationInput, EmployeeLogsUncheckedUpdateManyInput>
    /**
     * Filter which EmployeeLogs to update
     */
    where?: EmployeeLogsWhereInput
    /**
     * Limit how many EmployeeLogs to update.
     */
    limit?: number
  }

  /**
   * EmployeeLogs updateManyAndReturn
   */
  export type EmployeeLogsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * The data used to update EmployeeLogs.
     */
    data: XOR<EmployeeLogsUpdateManyMutationInput, EmployeeLogsUncheckedUpdateManyInput>
    /**
     * Filter which EmployeeLogs to update
     */
    where?: EmployeeLogsWhereInput
    /**
     * Limit how many EmployeeLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmployeeLogs upsert
   */
  export type EmployeeLogsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * The filter to search for the EmployeeLogs to update in case it exists.
     */
    where: EmployeeLogsWhereUniqueInput
    /**
     * In case the EmployeeLogs found by the `where` argument doesn't exist, create a new EmployeeLogs with this data.
     */
    create: XOR<EmployeeLogsCreateInput, EmployeeLogsUncheckedCreateInput>
    /**
     * In case the EmployeeLogs was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmployeeLogsUpdateInput, EmployeeLogsUncheckedUpdateInput>
  }

  /**
   * EmployeeLogs delete
   */
  export type EmployeeLogsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
    /**
     * Filter which EmployeeLogs to delete.
     */
    where: EmployeeLogsWhereUniqueInput
  }

  /**
   * EmployeeLogs deleteMany
   */
  export type EmployeeLogsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmployeeLogs to delete
     */
    where?: EmployeeLogsWhereInput
    /**
     * Limit how many EmployeeLogs to delete.
     */
    limit?: number
  }

  /**
   * EmployeeLogs without action
   */
  export type EmployeeLogsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployeeLogs
     */
    select?: EmployeeLogsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployeeLogs
     */
    omit?: EmployeeLogsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployeeLogsInclude<ExtArgs> | null
  }


  /**
   * Model Breaks
   */

  export type AggregateBreaks = {
    _count: BreaksCountAggregateOutputType | null
    _min: BreaksMinAggregateOutputType | null
    _max: BreaksMaxAggregateOutputType | null
  }

  export type BreaksMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    startTime: Date | null
    endTime: Date | null
    employeeId: string | null
    details: string | null
    updatedAt: Date | null
  }

  export type BreaksMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    startTime: Date | null
    endTime: Date | null
    employeeId: string | null
    details: string | null
    updatedAt: Date | null
  }

  export type BreaksCountAggregateOutputType = {
    id: number
    createdAt: number
    startTime: number
    endTime: number
    employeeId: number
    details: number
    updatedAt: number
    _all: number
  }


  export type BreaksMinAggregateInputType = {
    id?: true
    createdAt?: true
    startTime?: true
    endTime?: true
    employeeId?: true
    details?: true
    updatedAt?: true
  }

  export type BreaksMaxAggregateInputType = {
    id?: true
    createdAt?: true
    startTime?: true
    endTime?: true
    employeeId?: true
    details?: true
    updatedAt?: true
  }

  export type BreaksCountAggregateInputType = {
    id?: true
    createdAt?: true
    startTime?: true
    endTime?: true
    employeeId?: true
    details?: true
    updatedAt?: true
    _all?: true
  }

  export type BreaksAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Breaks to aggregate.
     */
    where?: BreaksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Breaks to fetch.
     */
    orderBy?: BreaksOrderByWithRelationInput | BreaksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BreaksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Breaks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Breaks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Breaks
    **/
    _count?: true | BreaksCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BreaksMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BreaksMaxAggregateInputType
  }

  export type GetBreaksAggregateType<T extends BreaksAggregateArgs> = {
        [P in keyof T & keyof AggregateBreaks]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBreaks[P]>
      : GetScalarType<T[P], AggregateBreaks[P]>
  }




  export type BreaksGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BreaksWhereInput
    orderBy?: BreaksOrderByWithAggregationInput | BreaksOrderByWithAggregationInput[]
    by: BreaksScalarFieldEnum[] | BreaksScalarFieldEnum
    having?: BreaksScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BreaksCountAggregateInputType | true
    _min?: BreaksMinAggregateInputType
    _max?: BreaksMaxAggregateInputType
  }

  export type BreaksGroupByOutputType = {
    id: string
    createdAt: Date
    startTime: Date
    endTime: Date
    employeeId: string
    details: string | null
    updatedAt: Date
    _count: BreaksCountAggregateOutputType | null
    _min: BreaksMinAggregateOutputType | null
    _max: BreaksMaxAggregateOutputType | null
  }

  type GetBreaksGroupByPayload<T extends BreaksGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BreaksGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BreaksGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BreaksGroupByOutputType[P]>
            : GetScalarType<T[P], BreaksGroupByOutputType[P]>
        }
      >
    >


  export type BreaksSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    startTime?: boolean
    endTime?: boolean
    employeeId?: boolean
    details?: boolean
    updatedAt?: boolean
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["breaks"]>

  export type BreaksSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    startTime?: boolean
    endTime?: boolean
    employeeId?: boolean
    details?: boolean
    updatedAt?: boolean
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["breaks"]>

  export type BreaksSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    startTime?: boolean
    endTime?: boolean
    employeeId?: boolean
    details?: boolean
    updatedAt?: boolean
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["breaks"]>

  export type BreaksSelectScalar = {
    id?: boolean
    createdAt?: boolean
    startTime?: boolean
    endTime?: boolean
    employeeId?: boolean
    details?: boolean
    updatedAt?: boolean
  }

  export type BreaksOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "startTime" | "endTime" | "employeeId" | "details" | "updatedAt", ExtArgs["result"]["breaks"]>
  export type BreaksInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }
  export type BreaksIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }
  export type BreaksIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }

  export type $BreaksPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Breaks"
    objects: {
      employee: Prisma.$EmployeePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      startTime: Date
      endTime: Date
      employeeId: string
      details: string | null
      updatedAt: Date
    }, ExtArgs["result"]["breaks"]>
    composites: {}
  }

  type BreaksGetPayload<S extends boolean | null | undefined | BreaksDefaultArgs> = $Result.GetResult<Prisma.$BreaksPayload, S>

  type BreaksCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BreaksFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BreaksCountAggregateInputType | true
    }

  export interface BreaksDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Breaks'], meta: { name: 'Breaks' } }
    /**
     * Find zero or one Breaks that matches the filter.
     * @param {BreaksFindUniqueArgs} args - Arguments to find a Breaks
     * @example
     * // Get one Breaks
     * const breaks = await prisma.breaks.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BreaksFindUniqueArgs>(args: SelectSubset<T, BreaksFindUniqueArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Breaks that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BreaksFindUniqueOrThrowArgs} args - Arguments to find a Breaks
     * @example
     * // Get one Breaks
     * const breaks = await prisma.breaks.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BreaksFindUniqueOrThrowArgs>(args: SelectSubset<T, BreaksFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Breaks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BreaksFindFirstArgs} args - Arguments to find a Breaks
     * @example
     * // Get one Breaks
     * const breaks = await prisma.breaks.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BreaksFindFirstArgs>(args?: SelectSubset<T, BreaksFindFirstArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Breaks that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BreaksFindFirstOrThrowArgs} args - Arguments to find a Breaks
     * @example
     * // Get one Breaks
     * const breaks = await prisma.breaks.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BreaksFindFirstOrThrowArgs>(args?: SelectSubset<T, BreaksFindFirstOrThrowArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Breaks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BreaksFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Breaks
     * const breaks = await prisma.breaks.findMany()
     * 
     * // Get first 10 Breaks
     * const breaks = await prisma.breaks.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const breaksWithIdOnly = await prisma.breaks.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BreaksFindManyArgs>(args?: SelectSubset<T, BreaksFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Breaks.
     * @param {BreaksCreateArgs} args - Arguments to create a Breaks.
     * @example
     * // Create one Breaks
     * const Breaks = await prisma.breaks.create({
     *   data: {
     *     // ... data to create a Breaks
     *   }
     * })
     * 
     */
    create<T extends BreaksCreateArgs>(args: SelectSubset<T, BreaksCreateArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Breaks.
     * @param {BreaksCreateManyArgs} args - Arguments to create many Breaks.
     * @example
     * // Create many Breaks
     * const breaks = await prisma.breaks.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BreaksCreateManyArgs>(args?: SelectSubset<T, BreaksCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Breaks and returns the data saved in the database.
     * @param {BreaksCreateManyAndReturnArgs} args - Arguments to create many Breaks.
     * @example
     * // Create many Breaks
     * const breaks = await prisma.breaks.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Breaks and only return the `id`
     * const breaksWithIdOnly = await prisma.breaks.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BreaksCreateManyAndReturnArgs>(args?: SelectSubset<T, BreaksCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Breaks.
     * @param {BreaksDeleteArgs} args - Arguments to delete one Breaks.
     * @example
     * // Delete one Breaks
     * const Breaks = await prisma.breaks.delete({
     *   where: {
     *     // ... filter to delete one Breaks
     *   }
     * })
     * 
     */
    delete<T extends BreaksDeleteArgs>(args: SelectSubset<T, BreaksDeleteArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Breaks.
     * @param {BreaksUpdateArgs} args - Arguments to update one Breaks.
     * @example
     * // Update one Breaks
     * const breaks = await prisma.breaks.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BreaksUpdateArgs>(args: SelectSubset<T, BreaksUpdateArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Breaks.
     * @param {BreaksDeleteManyArgs} args - Arguments to filter Breaks to delete.
     * @example
     * // Delete a few Breaks
     * const { count } = await prisma.breaks.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BreaksDeleteManyArgs>(args?: SelectSubset<T, BreaksDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Breaks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BreaksUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Breaks
     * const breaks = await prisma.breaks.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BreaksUpdateManyArgs>(args: SelectSubset<T, BreaksUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Breaks and returns the data updated in the database.
     * @param {BreaksUpdateManyAndReturnArgs} args - Arguments to update many Breaks.
     * @example
     * // Update many Breaks
     * const breaks = await prisma.breaks.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Breaks and only return the `id`
     * const breaksWithIdOnly = await prisma.breaks.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BreaksUpdateManyAndReturnArgs>(args: SelectSubset<T, BreaksUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Breaks.
     * @param {BreaksUpsertArgs} args - Arguments to update or create a Breaks.
     * @example
     * // Update or create a Breaks
     * const breaks = await prisma.breaks.upsert({
     *   create: {
     *     // ... data to create a Breaks
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Breaks we want to update
     *   }
     * })
     */
    upsert<T extends BreaksUpsertArgs>(args: SelectSubset<T, BreaksUpsertArgs<ExtArgs>>): Prisma__BreaksClient<$Result.GetResult<Prisma.$BreaksPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Breaks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BreaksCountArgs} args - Arguments to filter Breaks to count.
     * @example
     * // Count the number of Breaks
     * const count = await prisma.breaks.count({
     *   where: {
     *     // ... the filter for the Breaks we want to count
     *   }
     * })
    **/
    count<T extends BreaksCountArgs>(
      args?: Subset<T, BreaksCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BreaksCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Breaks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BreaksAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BreaksAggregateArgs>(args: Subset<T, BreaksAggregateArgs>): Prisma.PrismaPromise<GetBreaksAggregateType<T>>

    /**
     * Group by Breaks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BreaksGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BreaksGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BreaksGroupByArgs['orderBy'] }
        : { orderBy?: BreaksGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BreaksGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBreaksGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Breaks model
   */
  readonly fields: BreaksFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Breaks.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BreaksClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    employee<T extends EmployeeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EmployeeDefaultArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Breaks model
   */
  interface BreaksFieldRefs {
    readonly id: FieldRef<"Breaks", 'String'>
    readonly createdAt: FieldRef<"Breaks", 'DateTime'>
    readonly startTime: FieldRef<"Breaks", 'DateTime'>
    readonly endTime: FieldRef<"Breaks", 'DateTime'>
    readonly employeeId: FieldRef<"Breaks", 'String'>
    readonly details: FieldRef<"Breaks", 'String'>
    readonly updatedAt: FieldRef<"Breaks", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Breaks findUnique
   */
  export type BreaksFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * Filter, which Breaks to fetch.
     */
    where: BreaksWhereUniqueInput
  }

  /**
   * Breaks findUniqueOrThrow
   */
  export type BreaksFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * Filter, which Breaks to fetch.
     */
    where: BreaksWhereUniqueInput
  }

  /**
   * Breaks findFirst
   */
  export type BreaksFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * Filter, which Breaks to fetch.
     */
    where?: BreaksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Breaks to fetch.
     */
    orderBy?: BreaksOrderByWithRelationInput | BreaksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Breaks.
     */
    cursor?: BreaksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Breaks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Breaks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Breaks.
     */
    distinct?: BreaksScalarFieldEnum | BreaksScalarFieldEnum[]
  }

  /**
   * Breaks findFirstOrThrow
   */
  export type BreaksFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * Filter, which Breaks to fetch.
     */
    where?: BreaksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Breaks to fetch.
     */
    orderBy?: BreaksOrderByWithRelationInput | BreaksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Breaks.
     */
    cursor?: BreaksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Breaks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Breaks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Breaks.
     */
    distinct?: BreaksScalarFieldEnum | BreaksScalarFieldEnum[]
  }

  /**
   * Breaks findMany
   */
  export type BreaksFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * Filter, which Breaks to fetch.
     */
    where?: BreaksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Breaks to fetch.
     */
    orderBy?: BreaksOrderByWithRelationInput | BreaksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Breaks.
     */
    cursor?: BreaksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Breaks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Breaks.
     */
    skip?: number
    distinct?: BreaksScalarFieldEnum | BreaksScalarFieldEnum[]
  }

  /**
   * Breaks create
   */
  export type BreaksCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * The data needed to create a Breaks.
     */
    data: XOR<BreaksCreateInput, BreaksUncheckedCreateInput>
  }

  /**
   * Breaks createMany
   */
  export type BreaksCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Breaks.
     */
    data: BreaksCreateManyInput | BreaksCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Breaks createManyAndReturn
   */
  export type BreaksCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * The data used to create many Breaks.
     */
    data: BreaksCreateManyInput | BreaksCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Breaks update
   */
  export type BreaksUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * The data needed to update a Breaks.
     */
    data: XOR<BreaksUpdateInput, BreaksUncheckedUpdateInput>
    /**
     * Choose, which Breaks to update.
     */
    where: BreaksWhereUniqueInput
  }

  /**
   * Breaks updateMany
   */
  export type BreaksUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Breaks.
     */
    data: XOR<BreaksUpdateManyMutationInput, BreaksUncheckedUpdateManyInput>
    /**
     * Filter which Breaks to update
     */
    where?: BreaksWhereInput
    /**
     * Limit how many Breaks to update.
     */
    limit?: number
  }

  /**
   * Breaks updateManyAndReturn
   */
  export type BreaksUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * The data used to update Breaks.
     */
    data: XOR<BreaksUpdateManyMutationInput, BreaksUncheckedUpdateManyInput>
    /**
     * Filter which Breaks to update
     */
    where?: BreaksWhereInput
    /**
     * Limit how many Breaks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Breaks upsert
   */
  export type BreaksUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * The filter to search for the Breaks to update in case it exists.
     */
    where: BreaksWhereUniqueInput
    /**
     * In case the Breaks found by the `where` argument doesn't exist, create a new Breaks with this data.
     */
    create: XOR<BreaksCreateInput, BreaksUncheckedCreateInput>
    /**
     * In case the Breaks was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BreaksUpdateInput, BreaksUncheckedUpdateInput>
  }

  /**
   * Breaks delete
   */
  export type BreaksDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
    /**
     * Filter which Breaks to delete.
     */
    where: BreaksWhereUniqueInput
  }

  /**
   * Breaks deleteMany
   */
  export type BreaksDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Breaks to delete
     */
    where?: BreaksWhereInput
    /**
     * Limit how many Breaks to delete.
     */
    limit?: number
  }

  /**
   * Breaks without action
   */
  export type BreaksDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Breaks
     */
    select?: BreaksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Breaks
     */
    omit?: BreaksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BreaksInclude<ExtArgs> | null
  }


  /**
   * Model Visitors
   */

  export type AggregateVisitors = {
    _count: VisitorsCountAggregateOutputType | null
    _min: VisitorsMinAggregateOutputType | null
    _max: VisitorsMaxAggregateOutputType | null
  }

  export type VisitorsMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    name: string | null
    email: string | null
    details: string | null
    company: string | null
    updatedAt: Date | null
  }

  export type VisitorsMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    name: string | null
    email: string | null
    details: string | null
    company: string | null
    updatedAt: Date | null
  }

  export type VisitorsCountAggregateOutputType = {
    id: number
    createdAt: number
    name: number
    email: number
    details: number
    company: number
    updatedAt: number
    _all: number
  }


  export type VisitorsMinAggregateInputType = {
    id?: true
    createdAt?: true
    name?: true
    email?: true
    details?: true
    company?: true
    updatedAt?: true
  }

  export type VisitorsMaxAggregateInputType = {
    id?: true
    createdAt?: true
    name?: true
    email?: true
    details?: true
    company?: true
    updatedAt?: true
  }

  export type VisitorsCountAggregateInputType = {
    id?: true
    createdAt?: true
    name?: true
    email?: true
    details?: true
    company?: true
    updatedAt?: true
    _all?: true
  }

  export type VisitorsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Visitors to aggregate.
     */
    where?: VisitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Visitors to fetch.
     */
    orderBy?: VisitorsOrderByWithRelationInput | VisitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VisitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Visitors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Visitors
    **/
    _count?: true | VisitorsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VisitorsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VisitorsMaxAggregateInputType
  }

  export type GetVisitorsAggregateType<T extends VisitorsAggregateArgs> = {
        [P in keyof T & keyof AggregateVisitors]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVisitors[P]>
      : GetScalarType<T[P], AggregateVisitors[P]>
  }




  export type VisitorsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VisitorsWhereInput
    orderBy?: VisitorsOrderByWithAggregationInput | VisitorsOrderByWithAggregationInput[]
    by: VisitorsScalarFieldEnum[] | VisitorsScalarFieldEnum
    having?: VisitorsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VisitorsCountAggregateInputType | true
    _min?: VisitorsMinAggregateInputType
    _max?: VisitorsMaxAggregateInputType
  }

  export type VisitorsGroupByOutputType = {
    id: string
    createdAt: Date
    name: string
    email: string | null
    details: string | null
    company: string | null
    updatedAt: Date
    _count: VisitorsCountAggregateOutputType | null
    _min: VisitorsMinAggregateOutputType | null
    _max: VisitorsMaxAggregateOutputType | null
  }

  type GetVisitorsGroupByPayload<T extends VisitorsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VisitorsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VisitorsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VisitorsGroupByOutputType[P]>
            : GetScalarType<T[P], VisitorsGroupByOutputType[P]>
        }
      >
    >


  export type VisitorsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    details?: boolean
    company?: boolean
    updatedAt?: boolean
    entries?: boolean | Visitors$entriesArgs<ExtArgs>
    _count?: boolean | VisitorsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["visitors"]>

  export type VisitorsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    details?: boolean
    company?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["visitors"]>

  export type VisitorsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    details?: boolean
    company?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["visitors"]>

  export type VisitorsSelectScalar = {
    id?: boolean
    createdAt?: boolean
    name?: boolean
    email?: boolean
    details?: boolean
    company?: boolean
    updatedAt?: boolean
  }

  export type VisitorsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "name" | "email" | "details" | "company" | "updatedAt", ExtArgs["result"]["visitors"]>
  export type VisitorsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entries?: boolean | Visitors$entriesArgs<ExtArgs>
    _count?: boolean | VisitorsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VisitorsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type VisitorsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $VisitorsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Visitors"
    objects: {
      entries: Prisma.$VisitorsEntriesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      name: string
      email: string | null
      details: string | null
      company: string | null
      updatedAt: Date
    }, ExtArgs["result"]["visitors"]>
    composites: {}
  }

  type VisitorsGetPayload<S extends boolean | null | undefined | VisitorsDefaultArgs> = $Result.GetResult<Prisma.$VisitorsPayload, S>

  type VisitorsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VisitorsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VisitorsCountAggregateInputType | true
    }

  export interface VisitorsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Visitors'], meta: { name: 'Visitors' } }
    /**
     * Find zero or one Visitors that matches the filter.
     * @param {VisitorsFindUniqueArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VisitorsFindUniqueArgs>(args: SelectSubset<T, VisitorsFindUniqueArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Visitors that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VisitorsFindUniqueOrThrowArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VisitorsFindUniqueOrThrowArgs>(args: SelectSubset<T, VisitorsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Visitors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsFindFirstArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VisitorsFindFirstArgs>(args?: SelectSubset<T, VisitorsFindFirstArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Visitors that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsFindFirstOrThrowArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VisitorsFindFirstOrThrowArgs>(args?: SelectSubset<T, VisitorsFindFirstOrThrowArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Visitors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Visitors
     * const visitors = await prisma.visitors.findMany()
     * 
     * // Get first 10 Visitors
     * const visitors = await prisma.visitors.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const visitorsWithIdOnly = await prisma.visitors.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VisitorsFindManyArgs>(args?: SelectSubset<T, VisitorsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Visitors.
     * @param {VisitorsCreateArgs} args - Arguments to create a Visitors.
     * @example
     * // Create one Visitors
     * const Visitors = await prisma.visitors.create({
     *   data: {
     *     // ... data to create a Visitors
     *   }
     * })
     * 
     */
    create<T extends VisitorsCreateArgs>(args: SelectSubset<T, VisitorsCreateArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Visitors.
     * @param {VisitorsCreateManyArgs} args - Arguments to create many Visitors.
     * @example
     * // Create many Visitors
     * const visitors = await prisma.visitors.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VisitorsCreateManyArgs>(args?: SelectSubset<T, VisitorsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Visitors and returns the data saved in the database.
     * @param {VisitorsCreateManyAndReturnArgs} args - Arguments to create many Visitors.
     * @example
     * // Create many Visitors
     * const visitors = await prisma.visitors.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Visitors and only return the `id`
     * const visitorsWithIdOnly = await prisma.visitors.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VisitorsCreateManyAndReturnArgs>(args?: SelectSubset<T, VisitorsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Visitors.
     * @param {VisitorsDeleteArgs} args - Arguments to delete one Visitors.
     * @example
     * // Delete one Visitors
     * const Visitors = await prisma.visitors.delete({
     *   where: {
     *     // ... filter to delete one Visitors
     *   }
     * })
     * 
     */
    delete<T extends VisitorsDeleteArgs>(args: SelectSubset<T, VisitorsDeleteArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Visitors.
     * @param {VisitorsUpdateArgs} args - Arguments to update one Visitors.
     * @example
     * // Update one Visitors
     * const visitors = await prisma.visitors.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VisitorsUpdateArgs>(args: SelectSubset<T, VisitorsUpdateArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Visitors.
     * @param {VisitorsDeleteManyArgs} args - Arguments to filter Visitors to delete.
     * @example
     * // Delete a few Visitors
     * const { count } = await prisma.visitors.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VisitorsDeleteManyArgs>(args?: SelectSubset<T, VisitorsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Visitors
     * const visitors = await prisma.visitors.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VisitorsUpdateManyArgs>(args: SelectSubset<T, VisitorsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Visitors and returns the data updated in the database.
     * @param {VisitorsUpdateManyAndReturnArgs} args - Arguments to update many Visitors.
     * @example
     * // Update many Visitors
     * const visitors = await prisma.visitors.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Visitors and only return the `id`
     * const visitorsWithIdOnly = await prisma.visitors.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VisitorsUpdateManyAndReturnArgs>(args: SelectSubset<T, VisitorsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Visitors.
     * @param {VisitorsUpsertArgs} args - Arguments to update or create a Visitors.
     * @example
     * // Update or create a Visitors
     * const visitors = await prisma.visitors.upsert({
     *   create: {
     *     // ... data to create a Visitors
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Visitors we want to update
     *   }
     * })
     */
    upsert<T extends VisitorsUpsertArgs>(args: SelectSubset<T, VisitorsUpsertArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsCountArgs} args - Arguments to filter Visitors to count.
     * @example
     * // Count the number of Visitors
     * const count = await prisma.visitors.count({
     *   where: {
     *     // ... the filter for the Visitors we want to count
     *   }
     * })
    **/
    count<T extends VisitorsCountArgs>(
      args?: Subset<T, VisitorsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VisitorsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VisitorsAggregateArgs>(args: Subset<T, VisitorsAggregateArgs>): Prisma.PrismaPromise<GetVisitorsAggregateType<T>>

    /**
     * Group by Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VisitorsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VisitorsGroupByArgs['orderBy'] }
        : { orderBy?: VisitorsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VisitorsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVisitorsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Visitors model
   */
  readonly fields: VisitorsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Visitors.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VisitorsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    entries<T extends Visitors$entriesArgs<ExtArgs> = {}>(args?: Subset<T, Visitors$entriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Visitors model
   */
  interface VisitorsFieldRefs {
    readonly id: FieldRef<"Visitors", 'String'>
    readonly createdAt: FieldRef<"Visitors", 'DateTime'>
    readonly name: FieldRef<"Visitors", 'String'>
    readonly email: FieldRef<"Visitors", 'String'>
    readonly details: FieldRef<"Visitors", 'String'>
    readonly company: FieldRef<"Visitors", 'String'>
    readonly updatedAt: FieldRef<"Visitors", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Visitors findUnique
   */
  export type VisitorsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * Filter, which Visitors to fetch.
     */
    where: VisitorsWhereUniqueInput
  }

  /**
   * Visitors findUniqueOrThrow
   */
  export type VisitorsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * Filter, which Visitors to fetch.
     */
    where: VisitorsWhereUniqueInput
  }

  /**
   * Visitors findFirst
   */
  export type VisitorsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * Filter, which Visitors to fetch.
     */
    where?: VisitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Visitors to fetch.
     */
    orderBy?: VisitorsOrderByWithRelationInput | VisitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Visitors.
     */
    cursor?: VisitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Visitors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Visitors.
     */
    distinct?: VisitorsScalarFieldEnum | VisitorsScalarFieldEnum[]
  }

  /**
   * Visitors findFirstOrThrow
   */
  export type VisitorsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * Filter, which Visitors to fetch.
     */
    where?: VisitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Visitors to fetch.
     */
    orderBy?: VisitorsOrderByWithRelationInput | VisitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Visitors.
     */
    cursor?: VisitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Visitors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Visitors.
     */
    distinct?: VisitorsScalarFieldEnum | VisitorsScalarFieldEnum[]
  }

  /**
   * Visitors findMany
   */
  export type VisitorsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * Filter, which Visitors to fetch.
     */
    where?: VisitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Visitors to fetch.
     */
    orderBy?: VisitorsOrderByWithRelationInput | VisitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Visitors.
     */
    cursor?: VisitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Visitors.
     */
    skip?: number
    distinct?: VisitorsScalarFieldEnum | VisitorsScalarFieldEnum[]
  }

  /**
   * Visitors create
   */
  export type VisitorsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * The data needed to create a Visitors.
     */
    data: XOR<VisitorsCreateInput, VisitorsUncheckedCreateInput>
  }

  /**
   * Visitors createMany
   */
  export type VisitorsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Visitors.
     */
    data: VisitorsCreateManyInput | VisitorsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Visitors createManyAndReturn
   */
  export type VisitorsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * The data used to create many Visitors.
     */
    data: VisitorsCreateManyInput | VisitorsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Visitors update
   */
  export type VisitorsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * The data needed to update a Visitors.
     */
    data: XOR<VisitorsUpdateInput, VisitorsUncheckedUpdateInput>
    /**
     * Choose, which Visitors to update.
     */
    where: VisitorsWhereUniqueInput
  }

  /**
   * Visitors updateMany
   */
  export type VisitorsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Visitors.
     */
    data: XOR<VisitorsUpdateManyMutationInput, VisitorsUncheckedUpdateManyInput>
    /**
     * Filter which Visitors to update
     */
    where?: VisitorsWhereInput
    /**
     * Limit how many Visitors to update.
     */
    limit?: number
  }

  /**
   * Visitors updateManyAndReturn
   */
  export type VisitorsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * The data used to update Visitors.
     */
    data: XOR<VisitorsUpdateManyMutationInput, VisitorsUncheckedUpdateManyInput>
    /**
     * Filter which Visitors to update
     */
    where?: VisitorsWhereInput
    /**
     * Limit how many Visitors to update.
     */
    limit?: number
  }

  /**
   * Visitors upsert
   */
  export type VisitorsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * The filter to search for the Visitors to update in case it exists.
     */
    where: VisitorsWhereUniqueInput
    /**
     * In case the Visitors found by the `where` argument doesn't exist, create a new Visitors with this data.
     */
    create: XOR<VisitorsCreateInput, VisitorsUncheckedCreateInput>
    /**
     * In case the Visitors was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VisitorsUpdateInput, VisitorsUncheckedUpdateInput>
  }

  /**
   * Visitors delete
   */
  export type VisitorsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
    /**
     * Filter which Visitors to delete.
     */
    where: VisitorsWhereUniqueInput
  }

  /**
   * Visitors deleteMany
   */
  export type VisitorsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Visitors to delete
     */
    where?: VisitorsWhereInput
    /**
     * Limit how many Visitors to delete.
     */
    limit?: number
  }

  /**
   * Visitors.entries
   */
  export type Visitors$entriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    where?: VisitorsEntriesWhereInput
    orderBy?: VisitorsEntriesOrderByWithRelationInput | VisitorsEntriesOrderByWithRelationInput[]
    cursor?: VisitorsEntriesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VisitorsEntriesScalarFieldEnum | VisitorsEntriesScalarFieldEnum[]
  }

  /**
   * Visitors without action
   */
  export type VisitorsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Visitors
     */
    select?: VisitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Visitors
     */
    omit?: VisitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsInclude<ExtArgs> | null
  }


  /**
   * Model VisitorsEntries
   */

  export type AggregateVisitorsEntries = {
    _count: VisitorsEntriesCountAggregateOutputType | null
    _min: VisitorsEntriesMinAggregateOutputType | null
    _max: VisitorsEntriesMaxAggregateOutputType | null
  }

  export type VisitorsEntriesMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    visitorId: string | null
    visitpurpose: $Enums.VisitType | null
    employeeId: string | null
    visitDate: Date | null
    details: string | null
    updatedAt: Date | null
    documentUrl1: string | null
    documentUrl2: string | null
    signatureImage: string | null
  }

  export type VisitorsEntriesMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    visitorId: string | null
    visitpurpose: $Enums.VisitType | null
    employeeId: string | null
    visitDate: Date | null
    details: string | null
    updatedAt: Date | null
    documentUrl1: string | null
    documentUrl2: string | null
    signatureImage: string | null
  }

  export type VisitorsEntriesCountAggregateOutputType = {
    id: number
    createdAt: number
    visitorId: number
    visitpurpose: number
    employeeId: number
    visitDate: number
    details: number
    updatedAt: number
    documentUrl1: number
    documentUrl2: number
    signatureImage: number
    _all: number
  }


  export type VisitorsEntriesMinAggregateInputType = {
    id?: true
    createdAt?: true
    visitorId?: true
    visitpurpose?: true
    employeeId?: true
    visitDate?: true
    details?: true
    updatedAt?: true
    documentUrl1?: true
    documentUrl2?: true
    signatureImage?: true
  }

  export type VisitorsEntriesMaxAggregateInputType = {
    id?: true
    createdAt?: true
    visitorId?: true
    visitpurpose?: true
    employeeId?: true
    visitDate?: true
    details?: true
    updatedAt?: true
    documentUrl1?: true
    documentUrl2?: true
    signatureImage?: true
  }

  export type VisitorsEntriesCountAggregateInputType = {
    id?: true
    createdAt?: true
    visitorId?: true
    visitpurpose?: true
    employeeId?: true
    visitDate?: true
    details?: true
    updatedAt?: true
    documentUrl1?: true
    documentUrl2?: true
    signatureImage?: true
    _all?: true
  }

  export type VisitorsEntriesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VisitorsEntries to aggregate.
     */
    where?: VisitorsEntriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VisitorsEntries to fetch.
     */
    orderBy?: VisitorsEntriesOrderByWithRelationInput | VisitorsEntriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VisitorsEntriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VisitorsEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VisitorsEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VisitorsEntries
    **/
    _count?: true | VisitorsEntriesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VisitorsEntriesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VisitorsEntriesMaxAggregateInputType
  }

  export type GetVisitorsEntriesAggregateType<T extends VisitorsEntriesAggregateArgs> = {
        [P in keyof T & keyof AggregateVisitorsEntries]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVisitorsEntries[P]>
      : GetScalarType<T[P], AggregateVisitorsEntries[P]>
  }




  export type VisitorsEntriesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VisitorsEntriesWhereInput
    orderBy?: VisitorsEntriesOrderByWithAggregationInput | VisitorsEntriesOrderByWithAggregationInput[]
    by: VisitorsEntriesScalarFieldEnum[] | VisitorsEntriesScalarFieldEnum
    having?: VisitorsEntriesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VisitorsEntriesCountAggregateInputType | true
    _min?: VisitorsEntriesMinAggregateInputType
    _max?: VisitorsEntriesMaxAggregateInputType
  }

  export type VisitorsEntriesGroupByOutputType = {
    id: string
    createdAt: Date
    visitorId: string
    visitpurpose: $Enums.VisitType
    employeeId: string
    visitDate: Date
    details: string | null
    updatedAt: Date
    documentUrl1: string | null
    documentUrl2: string | null
    signatureImage: string | null
    _count: VisitorsEntriesCountAggregateOutputType | null
    _min: VisitorsEntriesMinAggregateOutputType | null
    _max: VisitorsEntriesMaxAggregateOutputType | null
  }

  type GetVisitorsEntriesGroupByPayload<T extends VisitorsEntriesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VisitorsEntriesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VisitorsEntriesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VisitorsEntriesGroupByOutputType[P]>
            : GetScalarType<T[P], VisitorsEntriesGroupByOutputType[P]>
        }
      >
    >


  export type VisitorsEntriesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    visitorId?: boolean
    visitpurpose?: boolean
    employeeId?: boolean
    visitDate?: boolean
    details?: boolean
    updatedAt?: boolean
    documentUrl1?: boolean
    documentUrl2?: boolean
    signatureImage?: boolean
    visitor?: boolean | VisitorsDefaultArgs<ExtArgs>
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["visitorsEntries"]>

  export type VisitorsEntriesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    visitorId?: boolean
    visitpurpose?: boolean
    employeeId?: boolean
    visitDate?: boolean
    details?: boolean
    updatedAt?: boolean
    documentUrl1?: boolean
    documentUrl2?: boolean
    signatureImage?: boolean
    visitor?: boolean | VisitorsDefaultArgs<ExtArgs>
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["visitorsEntries"]>

  export type VisitorsEntriesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    visitorId?: boolean
    visitpurpose?: boolean
    employeeId?: boolean
    visitDate?: boolean
    details?: boolean
    updatedAt?: boolean
    documentUrl1?: boolean
    documentUrl2?: boolean
    signatureImage?: boolean
    visitor?: boolean | VisitorsDefaultArgs<ExtArgs>
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["visitorsEntries"]>

  export type VisitorsEntriesSelectScalar = {
    id?: boolean
    createdAt?: boolean
    visitorId?: boolean
    visitpurpose?: boolean
    employeeId?: boolean
    visitDate?: boolean
    details?: boolean
    updatedAt?: boolean
    documentUrl1?: boolean
    documentUrl2?: boolean
    signatureImage?: boolean
  }

  export type VisitorsEntriesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "visitorId" | "visitpurpose" | "employeeId" | "visitDate" | "details" | "updatedAt" | "documentUrl1" | "documentUrl2" | "signatureImage", ExtArgs["result"]["visitorsEntries"]>
  export type VisitorsEntriesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    visitor?: boolean | VisitorsDefaultArgs<ExtArgs>
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }
  export type VisitorsEntriesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    visitor?: boolean | VisitorsDefaultArgs<ExtArgs>
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }
  export type VisitorsEntriesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    visitor?: boolean | VisitorsDefaultArgs<ExtArgs>
    employee?: boolean | EmployeeDefaultArgs<ExtArgs>
  }

  export type $VisitorsEntriesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VisitorsEntries"
    objects: {
      visitor: Prisma.$VisitorsPayload<ExtArgs>
      employee: Prisma.$EmployeePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      visitorId: string
      visitpurpose: $Enums.VisitType
      employeeId: string
      visitDate: Date
      details: string | null
      updatedAt: Date
      documentUrl1: string | null
      documentUrl2: string | null
      signatureImage: string | null
    }, ExtArgs["result"]["visitorsEntries"]>
    composites: {}
  }

  type VisitorsEntriesGetPayload<S extends boolean | null | undefined | VisitorsEntriesDefaultArgs> = $Result.GetResult<Prisma.$VisitorsEntriesPayload, S>

  type VisitorsEntriesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VisitorsEntriesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VisitorsEntriesCountAggregateInputType | true
    }

  export interface VisitorsEntriesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VisitorsEntries'], meta: { name: 'VisitorsEntries' } }
    /**
     * Find zero or one VisitorsEntries that matches the filter.
     * @param {VisitorsEntriesFindUniqueArgs} args - Arguments to find a VisitorsEntries
     * @example
     * // Get one VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VisitorsEntriesFindUniqueArgs>(args: SelectSubset<T, VisitorsEntriesFindUniqueArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VisitorsEntries that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VisitorsEntriesFindUniqueOrThrowArgs} args - Arguments to find a VisitorsEntries
     * @example
     * // Get one VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VisitorsEntriesFindUniqueOrThrowArgs>(args: SelectSubset<T, VisitorsEntriesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VisitorsEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsEntriesFindFirstArgs} args - Arguments to find a VisitorsEntries
     * @example
     * // Get one VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VisitorsEntriesFindFirstArgs>(args?: SelectSubset<T, VisitorsEntriesFindFirstArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VisitorsEntries that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsEntriesFindFirstOrThrowArgs} args - Arguments to find a VisitorsEntries
     * @example
     * // Get one VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VisitorsEntriesFindFirstOrThrowArgs>(args?: SelectSubset<T, VisitorsEntriesFindFirstOrThrowArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VisitorsEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsEntriesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.findMany()
     * 
     * // Get first 10 VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const visitorsEntriesWithIdOnly = await prisma.visitorsEntries.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VisitorsEntriesFindManyArgs>(args?: SelectSubset<T, VisitorsEntriesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VisitorsEntries.
     * @param {VisitorsEntriesCreateArgs} args - Arguments to create a VisitorsEntries.
     * @example
     * // Create one VisitorsEntries
     * const VisitorsEntries = await prisma.visitorsEntries.create({
     *   data: {
     *     // ... data to create a VisitorsEntries
     *   }
     * })
     * 
     */
    create<T extends VisitorsEntriesCreateArgs>(args: SelectSubset<T, VisitorsEntriesCreateArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VisitorsEntries.
     * @param {VisitorsEntriesCreateManyArgs} args - Arguments to create many VisitorsEntries.
     * @example
     * // Create many VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VisitorsEntriesCreateManyArgs>(args?: SelectSubset<T, VisitorsEntriesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VisitorsEntries and returns the data saved in the database.
     * @param {VisitorsEntriesCreateManyAndReturnArgs} args - Arguments to create many VisitorsEntries.
     * @example
     * // Create many VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VisitorsEntries and only return the `id`
     * const visitorsEntriesWithIdOnly = await prisma.visitorsEntries.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VisitorsEntriesCreateManyAndReturnArgs>(args?: SelectSubset<T, VisitorsEntriesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VisitorsEntries.
     * @param {VisitorsEntriesDeleteArgs} args - Arguments to delete one VisitorsEntries.
     * @example
     * // Delete one VisitorsEntries
     * const VisitorsEntries = await prisma.visitorsEntries.delete({
     *   where: {
     *     // ... filter to delete one VisitorsEntries
     *   }
     * })
     * 
     */
    delete<T extends VisitorsEntriesDeleteArgs>(args: SelectSubset<T, VisitorsEntriesDeleteArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VisitorsEntries.
     * @param {VisitorsEntriesUpdateArgs} args - Arguments to update one VisitorsEntries.
     * @example
     * // Update one VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VisitorsEntriesUpdateArgs>(args: SelectSubset<T, VisitorsEntriesUpdateArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VisitorsEntries.
     * @param {VisitorsEntriesDeleteManyArgs} args - Arguments to filter VisitorsEntries to delete.
     * @example
     * // Delete a few VisitorsEntries
     * const { count } = await prisma.visitorsEntries.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VisitorsEntriesDeleteManyArgs>(args?: SelectSubset<T, VisitorsEntriesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VisitorsEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsEntriesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VisitorsEntriesUpdateManyArgs>(args: SelectSubset<T, VisitorsEntriesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VisitorsEntries and returns the data updated in the database.
     * @param {VisitorsEntriesUpdateManyAndReturnArgs} args - Arguments to update many VisitorsEntries.
     * @example
     * // Update many VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VisitorsEntries and only return the `id`
     * const visitorsEntriesWithIdOnly = await prisma.visitorsEntries.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VisitorsEntriesUpdateManyAndReturnArgs>(args: SelectSubset<T, VisitorsEntriesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VisitorsEntries.
     * @param {VisitorsEntriesUpsertArgs} args - Arguments to update or create a VisitorsEntries.
     * @example
     * // Update or create a VisitorsEntries
     * const visitorsEntries = await prisma.visitorsEntries.upsert({
     *   create: {
     *     // ... data to create a VisitorsEntries
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VisitorsEntries we want to update
     *   }
     * })
     */
    upsert<T extends VisitorsEntriesUpsertArgs>(args: SelectSubset<T, VisitorsEntriesUpsertArgs<ExtArgs>>): Prisma__VisitorsEntriesClient<$Result.GetResult<Prisma.$VisitorsEntriesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VisitorsEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsEntriesCountArgs} args - Arguments to filter VisitorsEntries to count.
     * @example
     * // Count the number of VisitorsEntries
     * const count = await prisma.visitorsEntries.count({
     *   where: {
     *     // ... the filter for the VisitorsEntries we want to count
     *   }
     * })
    **/
    count<T extends VisitorsEntriesCountArgs>(
      args?: Subset<T, VisitorsEntriesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VisitorsEntriesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VisitorsEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsEntriesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VisitorsEntriesAggregateArgs>(args: Subset<T, VisitorsEntriesAggregateArgs>): Prisma.PrismaPromise<GetVisitorsEntriesAggregateType<T>>

    /**
     * Group by VisitorsEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsEntriesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VisitorsEntriesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VisitorsEntriesGroupByArgs['orderBy'] }
        : { orderBy?: VisitorsEntriesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VisitorsEntriesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVisitorsEntriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VisitorsEntries model
   */
  readonly fields: VisitorsEntriesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VisitorsEntries.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VisitorsEntriesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    visitor<T extends VisitorsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VisitorsDefaultArgs<ExtArgs>>): Prisma__VisitorsClient<$Result.GetResult<Prisma.$VisitorsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    employee<T extends EmployeeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EmployeeDefaultArgs<ExtArgs>>): Prisma__EmployeeClient<$Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VisitorsEntries model
   */
  interface VisitorsEntriesFieldRefs {
    readonly id: FieldRef<"VisitorsEntries", 'String'>
    readonly createdAt: FieldRef<"VisitorsEntries", 'DateTime'>
    readonly visitorId: FieldRef<"VisitorsEntries", 'String'>
    readonly visitpurpose: FieldRef<"VisitorsEntries", 'VisitType'>
    readonly employeeId: FieldRef<"VisitorsEntries", 'String'>
    readonly visitDate: FieldRef<"VisitorsEntries", 'DateTime'>
    readonly details: FieldRef<"VisitorsEntries", 'String'>
    readonly updatedAt: FieldRef<"VisitorsEntries", 'DateTime'>
    readonly documentUrl1: FieldRef<"VisitorsEntries", 'String'>
    readonly documentUrl2: FieldRef<"VisitorsEntries", 'String'>
    readonly signatureImage: FieldRef<"VisitorsEntries", 'String'>
  }
    

  // Custom InputTypes
  /**
   * VisitorsEntries findUnique
   */
  export type VisitorsEntriesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * Filter, which VisitorsEntries to fetch.
     */
    where: VisitorsEntriesWhereUniqueInput
  }

  /**
   * VisitorsEntries findUniqueOrThrow
   */
  export type VisitorsEntriesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * Filter, which VisitorsEntries to fetch.
     */
    where: VisitorsEntriesWhereUniqueInput
  }

  /**
   * VisitorsEntries findFirst
   */
  export type VisitorsEntriesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * Filter, which VisitorsEntries to fetch.
     */
    where?: VisitorsEntriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VisitorsEntries to fetch.
     */
    orderBy?: VisitorsEntriesOrderByWithRelationInput | VisitorsEntriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VisitorsEntries.
     */
    cursor?: VisitorsEntriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VisitorsEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VisitorsEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VisitorsEntries.
     */
    distinct?: VisitorsEntriesScalarFieldEnum | VisitorsEntriesScalarFieldEnum[]
  }

  /**
   * VisitorsEntries findFirstOrThrow
   */
  export type VisitorsEntriesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * Filter, which VisitorsEntries to fetch.
     */
    where?: VisitorsEntriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VisitorsEntries to fetch.
     */
    orderBy?: VisitorsEntriesOrderByWithRelationInput | VisitorsEntriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VisitorsEntries.
     */
    cursor?: VisitorsEntriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VisitorsEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VisitorsEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VisitorsEntries.
     */
    distinct?: VisitorsEntriesScalarFieldEnum | VisitorsEntriesScalarFieldEnum[]
  }

  /**
   * VisitorsEntries findMany
   */
  export type VisitorsEntriesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * Filter, which VisitorsEntries to fetch.
     */
    where?: VisitorsEntriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VisitorsEntries to fetch.
     */
    orderBy?: VisitorsEntriesOrderByWithRelationInput | VisitorsEntriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VisitorsEntries.
     */
    cursor?: VisitorsEntriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VisitorsEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VisitorsEntries.
     */
    skip?: number
    distinct?: VisitorsEntriesScalarFieldEnum | VisitorsEntriesScalarFieldEnum[]
  }

  /**
   * VisitorsEntries create
   */
  export type VisitorsEntriesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * The data needed to create a VisitorsEntries.
     */
    data: XOR<VisitorsEntriesCreateInput, VisitorsEntriesUncheckedCreateInput>
  }

  /**
   * VisitorsEntries createMany
   */
  export type VisitorsEntriesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VisitorsEntries.
     */
    data: VisitorsEntriesCreateManyInput | VisitorsEntriesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VisitorsEntries createManyAndReturn
   */
  export type VisitorsEntriesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * The data used to create many VisitorsEntries.
     */
    data: VisitorsEntriesCreateManyInput | VisitorsEntriesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VisitorsEntries update
   */
  export type VisitorsEntriesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * The data needed to update a VisitorsEntries.
     */
    data: XOR<VisitorsEntriesUpdateInput, VisitorsEntriesUncheckedUpdateInput>
    /**
     * Choose, which VisitorsEntries to update.
     */
    where: VisitorsEntriesWhereUniqueInput
  }

  /**
   * VisitorsEntries updateMany
   */
  export type VisitorsEntriesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VisitorsEntries.
     */
    data: XOR<VisitorsEntriesUpdateManyMutationInput, VisitorsEntriesUncheckedUpdateManyInput>
    /**
     * Filter which VisitorsEntries to update
     */
    where?: VisitorsEntriesWhereInput
    /**
     * Limit how many VisitorsEntries to update.
     */
    limit?: number
  }

  /**
   * VisitorsEntries updateManyAndReturn
   */
  export type VisitorsEntriesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * The data used to update VisitorsEntries.
     */
    data: XOR<VisitorsEntriesUpdateManyMutationInput, VisitorsEntriesUncheckedUpdateManyInput>
    /**
     * Filter which VisitorsEntries to update
     */
    where?: VisitorsEntriesWhereInput
    /**
     * Limit how many VisitorsEntries to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VisitorsEntries upsert
   */
  export type VisitorsEntriesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * The filter to search for the VisitorsEntries to update in case it exists.
     */
    where: VisitorsEntriesWhereUniqueInput
    /**
     * In case the VisitorsEntries found by the `where` argument doesn't exist, create a new VisitorsEntries with this data.
     */
    create: XOR<VisitorsEntriesCreateInput, VisitorsEntriesUncheckedCreateInput>
    /**
     * In case the VisitorsEntries was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VisitorsEntriesUpdateInput, VisitorsEntriesUncheckedUpdateInput>
  }

  /**
   * VisitorsEntries delete
   */
  export type VisitorsEntriesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
    /**
     * Filter which VisitorsEntries to delete.
     */
    where: VisitorsEntriesWhereUniqueInput
  }

  /**
   * VisitorsEntries deleteMany
   */
  export type VisitorsEntriesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VisitorsEntries to delete
     */
    where?: VisitorsEntriesWhereInput
    /**
     * Limit how many VisitorsEntries to delete.
     */
    limit?: number
  }

  /**
   * VisitorsEntries without action
   */
  export type VisitorsEntriesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VisitorsEntries
     */
    select?: VisitorsEntriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VisitorsEntries
     */
    omit?: VisitorsEntriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VisitorsEntriesInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const EmployeeScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    name: 'name',
    email: 'email',
    phone: 'phone',
    department: 'department',
    position: 'position',
    address: 'address',
    updatedAt: 'updatedAt',
    hasVisitors: 'hasVisitors'
  };

  export type EmployeeScalarFieldEnum = (typeof EmployeeScalarFieldEnum)[keyof typeof EmployeeScalarFieldEnum]


  export const EmployeeLogsScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    employeeId: 'employeeId',
    LogType: 'LogType',
    details: 'details',
    updatedAt: 'updatedAt'
  };

  export type EmployeeLogsScalarFieldEnum = (typeof EmployeeLogsScalarFieldEnum)[keyof typeof EmployeeLogsScalarFieldEnum]


  export const BreaksScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    startTime: 'startTime',
    endTime: 'endTime',
    employeeId: 'employeeId',
    details: 'details',
    updatedAt: 'updatedAt'
  };

  export type BreaksScalarFieldEnum = (typeof BreaksScalarFieldEnum)[keyof typeof BreaksScalarFieldEnum]


  export const VisitorsScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    name: 'name',
    email: 'email',
    details: 'details',
    company: 'company',
    updatedAt: 'updatedAt'
  };

  export type VisitorsScalarFieldEnum = (typeof VisitorsScalarFieldEnum)[keyof typeof VisitorsScalarFieldEnum]


  export const VisitorsEntriesScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    visitorId: 'visitorId',
    visitpurpose: 'visitpurpose',
    employeeId: 'employeeId',
    visitDate: 'visitDate',
    details: 'details',
    updatedAt: 'updatedAt',
    documentUrl1: 'documentUrl1',
    documentUrl2: 'documentUrl2',
    signatureImage: 'signatureImage'
  };

  export type VisitorsEntriesScalarFieldEnum = (typeof VisitorsEntriesScalarFieldEnum)[keyof typeof VisitorsEntriesScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'LogType'
   */
  export type EnumLogTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LogType'>
    


  /**
   * Reference to a field of type 'LogType[]'
   */
  export type ListEnumLogTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LogType[]'>
    


  /**
   * Reference to a field of type 'VisitType'
   */
  export type EnumVisitTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VisitType'>
    


  /**
   * Reference to a field of type 'VisitType[]'
   */
  export type ListEnumVisitTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VisitType[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    
  /**
   * Deep Input Types
   */


  export type EmployeeWhereInput = {
    AND?: EmployeeWhereInput | EmployeeWhereInput[]
    OR?: EmployeeWhereInput[]
    NOT?: EmployeeWhereInput | EmployeeWhereInput[]
    id?: StringFilter<"Employee"> | string
    createdAt?: DateTimeFilter<"Employee"> | Date | string
    name?: StringFilter<"Employee"> | string
    email?: StringNullableFilter<"Employee"> | string | null
    phone?: StringNullableFilter<"Employee"> | string | null
    department?: StringNullableFilter<"Employee"> | string | null
    position?: StringNullableFilter<"Employee"> | string | null
    address?: StringNullableFilter<"Employee"> | string | null
    updatedAt?: DateTimeFilter<"Employee"> | Date | string
    hasVisitors?: BoolFilter<"Employee"> | boolean
    logs?: EmployeeLogsListRelationFilter
    breaks?: BreaksListRelationFilter
    visitors?: VisitorsEntriesListRelationFilter
  }

  export type EmployeeOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    department?: SortOrderInput | SortOrder
    position?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    hasVisitors?: SortOrder
    logs?: EmployeeLogsOrderByRelationAggregateInput
    breaks?: BreaksOrderByRelationAggregateInput
    visitors?: VisitorsEntriesOrderByRelationAggregateInput
  }

  export type EmployeeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: EmployeeWhereInput | EmployeeWhereInput[]
    OR?: EmployeeWhereInput[]
    NOT?: EmployeeWhereInput | EmployeeWhereInput[]
    createdAt?: DateTimeFilter<"Employee"> | Date | string
    name?: StringFilter<"Employee"> | string
    phone?: StringNullableFilter<"Employee"> | string | null
    department?: StringNullableFilter<"Employee"> | string | null
    position?: StringNullableFilter<"Employee"> | string | null
    address?: StringNullableFilter<"Employee"> | string | null
    updatedAt?: DateTimeFilter<"Employee"> | Date | string
    hasVisitors?: BoolFilter<"Employee"> | boolean
    logs?: EmployeeLogsListRelationFilter
    breaks?: BreaksListRelationFilter
    visitors?: VisitorsEntriesListRelationFilter
  }, "id" | "email">

  export type EmployeeOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    department?: SortOrderInput | SortOrder
    position?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    hasVisitors?: SortOrder
    _count?: EmployeeCountOrderByAggregateInput
    _max?: EmployeeMaxOrderByAggregateInput
    _min?: EmployeeMinOrderByAggregateInput
  }

  export type EmployeeScalarWhereWithAggregatesInput = {
    AND?: EmployeeScalarWhereWithAggregatesInput | EmployeeScalarWhereWithAggregatesInput[]
    OR?: EmployeeScalarWhereWithAggregatesInput[]
    NOT?: EmployeeScalarWhereWithAggregatesInput | EmployeeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Employee"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Employee"> | Date | string
    name?: StringWithAggregatesFilter<"Employee"> | string
    email?: StringNullableWithAggregatesFilter<"Employee"> | string | null
    phone?: StringNullableWithAggregatesFilter<"Employee"> | string | null
    department?: StringNullableWithAggregatesFilter<"Employee"> | string | null
    position?: StringNullableWithAggregatesFilter<"Employee"> | string | null
    address?: StringNullableWithAggregatesFilter<"Employee"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"Employee"> | Date | string
    hasVisitors?: BoolWithAggregatesFilter<"Employee"> | boolean
  }

  export type EmployeeLogsWhereInput = {
    AND?: EmployeeLogsWhereInput | EmployeeLogsWhereInput[]
    OR?: EmployeeLogsWhereInput[]
    NOT?: EmployeeLogsWhereInput | EmployeeLogsWhereInput[]
    id?: StringFilter<"EmployeeLogs"> | string
    createdAt?: DateTimeFilter<"EmployeeLogs"> | Date | string
    employeeId?: StringFilter<"EmployeeLogs"> | string
    LogType?: EnumLogTypeFilter<"EmployeeLogs"> | $Enums.LogType
    details?: StringNullableFilter<"EmployeeLogs"> | string | null
    updatedAt?: DateTimeFilter<"EmployeeLogs"> | Date | string
    employee?: XOR<EmployeeScalarRelationFilter, EmployeeWhereInput>
  }

  export type EmployeeLogsOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    employeeId?: SortOrder
    LogType?: SortOrder
    details?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    employee?: EmployeeOrderByWithRelationInput
  }

  export type EmployeeLogsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EmployeeLogsWhereInput | EmployeeLogsWhereInput[]
    OR?: EmployeeLogsWhereInput[]
    NOT?: EmployeeLogsWhereInput | EmployeeLogsWhereInput[]
    createdAt?: DateTimeFilter<"EmployeeLogs"> | Date | string
    employeeId?: StringFilter<"EmployeeLogs"> | string
    LogType?: EnumLogTypeFilter<"EmployeeLogs"> | $Enums.LogType
    details?: StringNullableFilter<"EmployeeLogs"> | string | null
    updatedAt?: DateTimeFilter<"EmployeeLogs"> | Date | string
    employee?: XOR<EmployeeScalarRelationFilter, EmployeeWhereInput>
  }, "id">

  export type EmployeeLogsOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    employeeId?: SortOrder
    LogType?: SortOrder
    details?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: EmployeeLogsCountOrderByAggregateInput
    _max?: EmployeeLogsMaxOrderByAggregateInput
    _min?: EmployeeLogsMinOrderByAggregateInput
  }

  export type EmployeeLogsScalarWhereWithAggregatesInput = {
    AND?: EmployeeLogsScalarWhereWithAggregatesInput | EmployeeLogsScalarWhereWithAggregatesInput[]
    OR?: EmployeeLogsScalarWhereWithAggregatesInput[]
    NOT?: EmployeeLogsScalarWhereWithAggregatesInput | EmployeeLogsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EmployeeLogs"> | string
    createdAt?: DateTimeWithAggregatesFilter<"EmployeeLogs"> | Date | string
    employeeId?: StringWithAggregatesFilter<"EmployeeLogs"> | string
    LogType?: EnumLogTypeWithAggregatesFilter<"EmployeeLogs"> | $Enums.LogType
    details?: StringNullableWithAggregatesFilter<"EmployeeLogs"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"EmployeeLogs"> | Date | string
  }

  export type BreaksWhereInput = {
    AND?: BreaksWhereInput | BreaksWhereInput[]
    OR?: BreaksWhereInput[]
    NOT?: BreaksWhereInput | BreaksWhereInput[]
    id?: StringFilter<"Breaks"> | string
    createdAt?: DateTimeFilter<"Breaks"> | Date | string
    startTime?: DateTimeFilter<"Breaks"> | Date | string
    endTime?: DateTimeFilter<"Breaks"> | Date | string
    employeeId?: StringFilter<"Breaks"> | string
    details?: StringNullableFilter<"Breaks"> | string | null
    updatedAt?: DateTimeFilter<"Breaks"> | Date | string
    employee?: XOR<EmployeeScalarRelationFilter, EmployeeWhereInput>
  }

  export type BreaksOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    employeeId?: SortOrder
    details?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    employee?: EmployeeOrderByWithRelationInput
  }

  export type BreaksWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BreaksWhereInput | BreaksWhereInput[]
    OR?: BreaksWhereInput[]
    NOT?: BreaksWhereInput | BreaksWhereInput[]
    createdAt?: DateTimeFilter<"Breaks"> | Date | string
    startTime?: DateTimeFilter<"Breaks"> | Date | string
    endTime?: DateTimeFilter<"Breaks"> | Date | string
    employeeId?: StringFilter<"Breaks"> | string
    details?: StringNullableFilter<"Breaks"> | string | null
    updatedAt?: DateTimeFilter<"Breaks"> | Date | string
    employee?: XOR<EmployeeScalarRelationFilter, EmployeeWhereInput>
  }, "id">

  export type BreaksOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    employeeId?: SortOrder
    details?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: BreaksCountOrderByAggregateInput
    _max?: BreaksMaxOrderByAggregateInput
    _min?: BreaksMinOrderByAggregateInput
  }

  export type BreaksScalarWhereWithAggregatesInput = {
    AND?: BreaksScalarWhereWithAggregatesInput | BreaksScalarWhereWithAggregatesInput[]
    OR?: BreaksScalarWhereWithAggregatesInput[]
    NOT?: BreaksScalarWhereWithAggregatesInput | BreaksScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Breaks"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Breaks"> | Date | string
    startTime?: DateTimeWithAggregatesFilter<"Breaks"> | Date | string
    endTime?: DateTimeWithAggregatesFilter<"Breaks"> | Date | string
    employeeId?: StringWithAggregatesFilter<"Breaks"> | string
    details?: StringNullableWithAggregatesFilter<"Breaks"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"Breaks"> | Date | string
  }

  export type VisitorsWhereInput = {
    AND?: VisitorsWhereInput | VisitorsWhereInput[]
    OR?: VisitorsWhereInput[]
    NOT?: VisitorsWhereInput | VisitorsWhereInput[]
    id?: StringFilter<"Visitors"> | string
    createdAt?: DateTimeFilter<"Visitors"> | Date | string
    name?: StringFilter<"Visitors"> | string
    email?: StringNullableFilter<"Visitors"> | string | null
    details?: StringNullableFilter<"Visitors"> | string | null
    company?: StringNullableFilter<"Visitors"> | string | null
    updatedAt?: DateTimeFilter<"Visitors"> | Date | string
    entries?: VisitorsEntriesListRelationFilter
  }

  export type VisitorsOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    company?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    entries?: VisitorsEntriesOrderByRelationAggregateInput
  }

  export type VisitorsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VisitorsWhereInput | VisitorsWhereInput[]
    OR?: VisitorsWhereInput[]
    NOT?: VisitorsWhereInput | VisitorsWhereInput[]
    createdAt?: DateTimeFilter<"Visitors"> | Date | string
    name?: StringFilter<"Visitors"> | string
    email?: StringNullableFilter<"Visitors"> | string | null
    details?: StringNullableFilter<"Visitors"> | string | null
    company?: StringNullableFilter<"Visitors"> | string | null
    updatedAt?: DateTimeFilter<"Visitors"> | Date | string
    entries?: VisitorsEntriesListRelationFilter
  }, "id">

  export type VisitorsOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    company?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: VisitorsCountOrderByAggregateInput
    _max?: VisitorsMaxOrderByAggregateInput
    _min?: VisitorsMinOrderByAggregateInput
  }

  export type VisitorsScalarWhereWithAggregatesInput = {
    AND?: VisitorsScalarWhereWithAggregatesInput | VisitorsScalarWhereWithAggregatesInput[]
    OR?: VisitorsScalarWhereWithAggregatesInput[]
    NOT?: VisitorsScalarWhereWithAggregatesInput | VisitorsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Visitors"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Visitors"> | Date | string
    name?: StringWithAggregatesFilter<"Visitors"> | string
    email?: StringNullableWithAggregatesFilter<"Visitors"> | string | null
    details?: StringNullableWithAggregatesFilter<"Visitors"> | string | null
    company?: StringNullableWithAggregatesFilter<"Visitors"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"Visitors"> | Date | string
  }

  export type VisitorsEntriesWhereInput = {
    AND?: VisitorsEntriesWhereInput | VisitorsEntriesWhereInput[]
    OR?: VisitorsEntriesWhereInput[]
    NOT?: VisitorsEntriesWhereInput | VisitorsEntriesWhereInput[]
    id?: StringFilter<"VisitorsEntries"> | string
    createdAt?: DateTimeFilter<"VisitorsEntries"> | Date | string
    visitorId?: StringFilter<"VisitorsEntries"> | string
    visitpurpose?: EnumVisitTypeFilter<"VisitorsEntries"> | $Enums.VisitType
    employeeId?: StringFilter<"VisitorsEntries"> | string
    visitDate?: DateTimeFilter<"VisitorsEntries"> | Date | string
    details?: StringNullableFilter<"VisitorsEntries"> | string | null
    updatedAt?: DateTimeFilter<"VisitorsEntries"> | Date | string
    documentUrl1?: StringNullableFilter<"VisitorsEntries"> | string | null
    documentUrl2?: StringNullableFilter<"VisitorsEntries"> | string | null
    signatureImage?: StringNullableFilter<"VisitorsEntries"> | string | null
    visitor?: XOR<VisitorsScalarRelationFilter, VisitorsWhereInput>
    employee?: XOR<EmployeeScalarRelationFilter, EmployeeWhereInput>
  }

  export type VisitorsEntriesOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    visitpurpose?: SortOrder
    employeeId?: SortOrder
    visitDate?: SortOrder
    details?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    documentUrl1?: SortOrderInput | SortOrder
    documentUrl2?: SortOrderInput | SortOrder
    signatureImage?: SortOrderInput | SortOrder
    visitor?: VisitorsOrderByWithRelationInput
    employee?: EmployeeOrderByWithRelationInput
  }

  export type VisitorsEntriesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VisitorsEntriesWhereInput | VisitorsEntriesWhereInput[]
    OR?: VisitorsEntriesWhereInput[]
    NOT?: VisitorsEntriesWhereInput | VisitorsEntriesWhereInput[]
    createdAt?: DateTimeFilter<"VisitorsEntries"> | Date | string
    visitorId?: StringFilter<"VisitorsEntries"> | string
    visitpurpose?: EnumVisitTypeFilter<"VisitorsEntries"> | $Enums.VisitType
    employeeId?: StringFilter<"VisitorsEntries"> | string
    visitDate?: DateTimeFilter<"VisitorsEntries"> | Date | string
    details?: StringNullableFilter<"VisitorsEntries"> | string | null
    updatedAt?: DateTimeFilter<"VisitorsEntries"> | Date | string
    documentUrl1?: StringNullableFilter<"VisitorsEntries"> | string | null
    documentUrl2?: StringNullableFilter<"VisitorsEntries"> | string | null
    signatureImage?: StringNullableFilter<"VisitorsEntries"> | string | null
    visitor?: XOR<VisitorsScalarRelationFilter, VisitorsWhereInput>
    employee?: XOR<EmployeeScalarRelationFilter, EmployeeWhereInput>
  }, "id">

  export type VisitorsEntriesOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    visitpurpose?: SortOrder
    employeeId?: SortOrder
    visitDate?: SortOrder
    details?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    documentUrl1?: SortOrderInput | SortOrder
    documentUrl2?: SortOrderInput | SortOrder
    signatureImage?: SortOrderInput | SortOrder
    _count?: VisitorsEntriesCountOrderByAggregateInput
    _max?: VisitorsEntriesMaxOrderByAggregateInput
    _min?: VisitorsEntriesMinOrderByAggregateInput
  }

  export type VisitorsEntriesScalarWhereWithAggregatesInput = {
    AND?: VisitorsEntriesScalarWhereWithAggregatesInput | VisitorsEntriesScalarWhereWithAggregatesInput[]
    OR?: VisitorsEntriesScalarWhereWithAggregatesInput[]
    NOT?: VisitorsEntriesScalarWhereWithAggregatesInput | VisitorsEntriesScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VisitorsEntries"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VisitorsEntries"> | Date | string
    visitorId?: StringWithAggregatesFilter<"VisitorsEntries"> | string
    visitpurpose?: EnumVisitTypeWithAggregatesFilter<"VisitorsEntries"> | $Enums.VisitType
    employeeId?: StringWithAggregatesFilter<"VisitorsEntries"> | string
    visitDate?: DateTimeWithAggregatesFilter<"VisitorsEntries"> | Date | string
    details?: StringNullableWithAggregatesFilter<"VisitorsEntries"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"VisitorsEntries"> | Date | string
    documentUrl1?: StringNullableWithAggregatesFilter<"VisitorsEntries"> | string | null
    documentUrl2?: StringNullableWithAggregatesFilter<"VisitorsEntries"> | string | null
    signatureImage?: StringNullableWithAggregatesFilter<"VisitorsEntries"> | string | null
  }

  export type EmployeeCreateInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    logs?: EmployeeLogsCreateNestedManyWithoutEmployeeInput
    breaks?: BreaksCreateNestedManyWithoutEmployeeInput
    visitors?: VisitorsEntriesCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    logs?: EmployeeLogsUncheckedCreateNestedManyWithoutEmployeeInput
    breaks?: BreaksUncheckedCreateNestedManyWithoutEmployeeInput
    visitors?: VisitorsEntriesUncheckedCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    logs?: EmployeeLogsUpdateManyWithoutEmployeeNestedInput
    breaks?: BreaksUpdateManyWithoutEmployeeNestedInput
    visitors?: VisitorsEntriesUpdateManyWithoutEmployeeNestedInput
  }

  export type EmployeeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    logs?: EmployeeLogsUncheckedUpdateManyWithoutEmployeeNestedInput
    breaks?: BreaksUncheckedUpdateManyWithoutEmployeeNestedInput
    visitors?: VisitorsEntriesUncheckedUpdateManyWithoutEmployeeNestedInput
  }

  export type EmployeeCreateManyInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
  }

  export type EmployeeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
  }

  export type EmployeeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
  }

  export type EmployeeLogsCreateInput = {
    id?: string
    createdAt?: Date | string
    LogType: $Enums.LogType
    details?: string | null
    updatedAt?: Date | string
    employee: EmployeeCreateNestedOneWithoutLogsInput
  }

  export type EmployeeLogsUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    employeeId: string
    LogType: $Enums.LogType
    details?: string | null
    updatedAt?: Date | string
  }

  export type EmployeeLogsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LogType?: EnumLogTypeFieldUpdateOperationsInput | $Enums.LogType
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    employee?: EmployeeUpdateOneRequiredWithoutLogsNestedInput
  }

  export type EmployeeLogsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    employeeId?: StringFieldUpdateOperationsInput | string
    LogType?: EnumLogTypeFieldUpdateOperationsInput | $Enums.LogType
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmployeeLogsCreateManyInput = {
    id?: string
    createdAt?: Date | string
    employeeId: string
    LogType: $Enums.LogType
    details?: string | null
    updatedAt?: Date | string
  }

  export type EmployeeLogsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LogType?: EnumLogTypeFieldUpdateOperationsInput | $Enums.LogType
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmployeeLogsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    employeeId?: StringFieldUpdateOperationsInput | string
    LogType?: EnumLogTypeFieldUpdateOperationsInput | $Enums.LogType
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BreaksCreateInput = {
    id?: string
    createdAt?: Date | string
    startTime: Date | string
    endTime: Date | string
    details?: string | null
    updatedAt?: Date | string
    employee: EmployeeCreateNestedOneWithoutBreaksInput
  }

  export type BreaksUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    startTime: Date | string
    endTime: Date | string
    employeeId: string
    details?: string | null
    updatedAt?: Date | string
  }

  export type BreaksUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    employee?: EmployeeUpdateOneRequiredWithoutBreaksNestedInput
  }

  export type BreaksUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    employeeId?: StringFieldUpdateOperationsInput | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BreaksCreateManyInput = {
    id?: string
    createdAt?: Date | string
    startTime: Date | string
    endTime: Date | string
    employeeId: string
    details?: string | null
    updatedAt?: Date | string
  }

  export type BreaksUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BreaksUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    employeeId?: StringFieldUpdateOperationsInput | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VisitorsCreateInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    details?: string | null
    company?: string | null
    updatedAt?: Date | string
    entries?: VisitorsEntriesCreateNestedManyWithoutVisitorInput
  }

  export type VisitorsUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    details?: string | null
    company?: string | null
    updatedAt?: Date | string
    entries?: VisitorsEntriesUncheckedCreateNestedManyWithoutVisitorInput
  }

  export type VisitorsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    entries?: VisitorsEntriesUpdateManyWithoutVisitorNestedInput
  }

  export type VisitorsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    entries?: VisitorsEntriesUncheckedUpdateManyWithoutVisitorNestedInput
  }

  export type VisitorsCreateManyInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    details?: string | null
    company?: string | null
    updatedAt?: Date | string
  }

  export type VisitorsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VisitorsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VisitorsEntriesCreateInput = {
    id?: string
    createdAt?: Date | string
    visitpurpose: $Enums.VisitType
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
    visitor: VisitorsCreateNestedOneWithoutEntriesInput
    employee: EmployeeCreateNestedOneWithoutVisitorsInput
  }

  export type VisitorsEntriesUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    visitorId: string
    visitpurpose: $Enums.VisitType
    employeeId: string
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
  }

  export type VisitorsEntriesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
    visitor?: VisitorsUpdateOneRequiredWithoutEntriesNestedInput
    employee?: EmployeeUpdateOneRequiredWithoutVisitorsNestedInput
  }

  export type VisitorsEntriesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: StringFieldUpdateOperationsInput | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    employeeId?: StringFieldUpdateOperationsInput | string
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VisitorsEntriesCreateManyInput = {
    id?: string
    createdAt?: Date | string
    visitorId: string
    visitpurpose: $Enums.VisitType
    employeeId: string
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
  }

  export type VisitorsEntriesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VisitorsEntriesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: StringFieldUpdateOperationsInput | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    employeeId?: StringFieldUpdateOperationsInput | string
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type EmployeeLogsListRelationFilter = {
    every?: EmployeeLogsWhereInput
    some?: EmployeeLogsWhereInput
    none?: EmployeeLogsWhereInput
  }

  export type BreaksListRelationFilter = {
    every?: BreaksWhereInput
    some?: BreaksWhereInput
    none?: BreaksWhereInput
  }

  export type VisitorsEntriesListRelationFilter = {
    every?: VisitorsEntriesWhereInput
    some?: VisitorsEntriesWhereInput
    none?: VisitorsEntriesWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type EmployeeLogsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BreaksOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VisitorsEntriesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EmployeeCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    department?: SortOrder
    position?: SortOrder
    address?: SortOrder
    updatedAt?: SortOrder
    hasVisitors?: SortOrder
  }

  export type EmployeeMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    department?: SortOrder
    position?: SortOrder
    address?: SortOrder
    updatedAt?: SortOrder
    hasVisitors?: SortOrder
  }

  export type EmployeeMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    department?: SortOrder
    position?: SortOrder
    address?: SortOrder
    updatedAt?: SortOrder
    hasVisitors?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumLogTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LogType | EnumLogTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLogTypeFilter<$PrismaModel> | $Enums.LogType
  }

  export type EmployeeScalarRelationFilter = {
    is?: EmployeeWhereInput
    isNot?: EmployeeWhereInput
  }

  export type EmployeeLogsCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    employeeId?: SortOrder
    LogType?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
  }

  export type EmployeeLogsMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    employeeId?: SortOrder
    LogType?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
  }

  export type EmployeeLogsMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    employeeId?: SortOrder
    LogType?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumLogTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LogType | EnumLogTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLogTypeWithAggregatesFilter<$PrismaModel> | $Enums.LogType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLogTypeFilter<$PrismaModel>
    _max?: NestedEnumLogTypeFilter<$PrismaModel>
  }

  export type BreaksCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    employeeId?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
  }

  export type BreaksMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    employeeId?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
  }

  export type BreaksMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    employeeId?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
  }

  export type VisitorsCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrder
    details?: SortOrder
    company?: SortOrder
    updatedAt?: SortOrder
  }

  export type VisitorsMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrder
    details?: SortOrder
    company?: SortOrder
    updatedAt?: SortOrder
  }

  export type VisitorsMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    name?: SortOrder
    email?: SortOrder
    details?: SortOrder
    company?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumVisitTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.VisitType | EnumVisitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVisitTypeFilter<$PrismaModel> | $Enums.VisitType
  }

  export type VisitorsScalarRelationFilter = {
    is?: VisitorsWhereInput
    isNot?: VisitorsWhereInput
  }

  export type VisitorsEntriesCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    visitpurpose?: SortOrder
    employeeId?: SortOrder
    visitDate?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
    documentUrl1?: SortOrder
    documentUrl2?: SortOrder
    signatureImage?: SortOrder
  }

  export type VisitorsEntriesMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    visitpurpose?: SortOrder
    employeeId?: SortOrder
    visitDate?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
    documentUrl1?: SortOrder
    documentUrl2?: SortOrder
    signatureImage?: SortOrder
  }

  export type VisitorsEntriesMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    visitpurpose?: SortOrder
    employeeId?: SortOrder
    visitDate?: SortOrder
    details?: SortOrder
    updatedAt?: SortOrder
    documentUrl1?: SortOrder
    documentUrl2?: SortOrder
    signatureImage?: SortOrder
  }

  export type EnumVisitTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VisitType | EnumVisitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVisitTypeWithAggregatesFilter<$PrismaModel> | $Enums.VisitType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVisitTypeFilter<$PrismaModel>
    _max?: NestedEnumVisitTypeFilter<$PrismaModel>
  }

  export type EmployeeLogsCreateNestedManyWithoutEmployeeInput = {
    create?: XOR<EmployeeLogsCreateWithoutEmployeeInput, EmployeeLogsUncheckedCreateWithoutEmployeeInput> | EmployeeLogsCreateWithoutEmployeeInput[] | EmployeeLogsUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: EmployeeLogsCreateOrConnectWithoutEmployeeInput | EmployeeLogsCreateOrConnectWithoutEmployeeInput[]
    createMany?: EmployeeLogsCreateManyEmployeeInputEnvelope
    connect?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
  }

  export type BreaksCreateNestedManyWithoutEmployeeInput = {
    create?: XOR<BreaksCreateWithoutEmployeeInput, BreaksUncheckedCreateWithoutEmployeeInput> | BreaksCreateWithoutEmployeeInput[] | BreaksUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: BreaksCreateOrConnectWithoutEmployeeInput | BreaksCreateOrConnectWithoutEmployeeInput[]
    createMany?: BreaksCreateManyEmployeeInputEnvelope
    connect?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
  }

  export type VisitorsEntriesCreateNestedManyWithoutEmployeeInput = {
    create?: XOR<VisitorsEntriesCreateWithoutEmployeeInput, VisitorsEntriesUncheckedCreateWithoutEmployeeInput> | VisitorsEntriesCreateWithoutEmployeeInput[] | VisitorsEntriesUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutEmployeeInput | VisitorsEntriesCreateOrConnectWithoutEmployeeInput[]
    createMany?: VisitorsEntriesCreateManyEmployeeInputEnvelope
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
  }

  export type EmployeeLogsUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: XOR<EmployeeLogsCreateWithoutEmployeeInput, EmployeeLogsUncheckedCreateWithoutEmployeeInput> | EmployeeLogsCreateWithoutEmployeeInput[] | EmployeeLogsUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: EmployeeLogsCreateOrConnectWithoutEmployeeInput | EmployeeLogsCreateOrConnectWithoutEmployeeInput[]
    createMany?: EmployeeLogsCreateManyEmployeeInputEnvelope
    connect?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
  }

  export type BreaksUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: XOR<BreaksCreateWithoutEmployeeInput, BreaksUncheckedCreateWithoutEmployeeInput> | BreaksCreateWithoutEmployeeInput[] | BreaksUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: BreaksCreateOrConnectWithoutEmployeeInput | BreaksCreateOrConnectWithoutEmployeeInput[]
    createMany?: BreaksCreateManyEmployeeInputEnvelope
    connect?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
  }

  export type VisitorsEntriesUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: XOR<VisitorsEntriesCreateWithoutEmployeeInput, VisitorsEntriesUncheckedCreateWithoutEmployeeInput> | VisitorsEntriesCreateWithoutEmployeeInput[] | VisitorsEntriesUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutEmployeeInput | VisitorsEntriesCreateOrConnectWithoutEmployeeInput[]
    createMany?: VisitorsEntriesCreateManyEmployeeInputEnvelope
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EmployeeLogsUpdateManyWithoutEmployeeNestedInput = {
    create?: XOR<EmployeeLogsCreateWithoutEmployeeInput, EmployeeLogsUncheckedCreateWithoutEmployeeInput> | EmployeeLogsCreateWithoutEmployeeInput[] | EmployeeLogsUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: EmployeeLogsCreateOrConnectWithoutEmployeeInput | EmployeeLogsCreateOrConnectWithoutEmployeeInput[]
    upsert?: EmployeeLogsUpsertWithWhereUniqueWithoutEmployeeInput | EmployeeLogsUpsertWithWhereUniqueWithoutEmployeeInput[]
    createMany?: EmployeeLogsCreateManyEmployeeInputEnvelope
    set?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    disconnect?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    delete?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    connect?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    update?: EmployeeLogsUpdateWithWhereUniqueWithoutEmployeeInput | EmployeeLogsUpdateWithWhereUniqueWithoutEmployeeInput[]
    updateMany?: EmployeeLogsUpdateManyWithWhereWithoutEmployeeInput | EmployeeLogsUpdateManyWithWhereWithoutEmployeeInput[]
    deleteMany?: EmployeeLogsScalarWhereInput | EmployeeLogsScalarWhereInput[]
  }

  export type BreaksUpdateManyWithoutEmployeeNestedInput = {
    create?: XOR<BreaksCreateWithoutEmployeeInput, BreaksUncheckedCreateWithoutEmployeeInput> | BreaksCreateWithoutEmployeeInput[] | BreaksUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: BreaksCreateOrConnectWithoutEmployeeInput | BreaksCreateOrConnectWithoutEmployeeInput[]
    upsert?: BreaksUpsertWithWhereUniqueWithoutEmployeeInput | BreaksUpsertWithWhereUniqueWithoutEmployeeInput[]
    createMany?: BreaksCreateManyEmployeeInputEnvelope
    set?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    disconnect?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    delete?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    connect?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    update?: BreaksUpdateWithWhereUniqueWithoutEmployeeInput | BreaksUpdateWithWhereUniqueWithoutEmployeeInput[]
    updateMany?: BreaksUpdateManyWithWhereWithoutEmployeeInput | BreaksUpdateManyWithWhereWithoutEmployeeInput[]
    deleteMany?: BreaksScalarWhereInput | BreaksScalarWhereInput[]
  }

  export type VisitorsEntriesUpdateManyWithoutEmployeeNestedInput = {
    create?: XOR<VisitorsEntriesCreateWithoutEmployeeInput, VisitorsEntriesUncheckedCreateWithoutEmployeeInput> | VisitorsEntriesCreateWithoutEmployeeInput[] | VisitorsEntriesUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutEmployeeInput | VisitorsEntriesCreateOrConnectWithoutEmployeeInput[]
    upsert?: VisitorsEntriesUpsertWithWhereUniqueWithoutEmployeeInput | VisitorsEntriesUpsertWithWhereUniqueWithoutEmployeeInput[]
    createMany?: VisitorsEntriesCreateManyEmployeeInputEnvelope
    set?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    disconnect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    delete?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    update?: VisitorsEntriesUpdateWithWhereUniqueWithoutEmployeeInput | VisitorsEntriesUpdateWithWhereUniqueWithoutEmployeeInput[]
    updateMany?: VisitorsEntriesUpdateManyWithWhereWithoutEmployeeInput | VisitorsEntriesUpdateManyWithWhereWithoutEmployeeInput[]
    deleteMany?: VisitorsEntriesScalarWhereInput | VisitorsEntriesScalarWhereInput[]
  }

  export type EmployeeLogsUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: XOR<EmployeeLogsCreateWithoutEmployeeInput, EmployeeLogsUncheckedCreateWithoutEmployeeInput> | EmployeeLogsCreateWithoutEmployeeInput[] | EmployeeLogsUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: EmployeeLogsCreateOrConnectWithoutEmployeeInput | EmployeeLogsCreateOrConnectWithoutEmployeeInput[]
    upsert?: EmployeeLogsUpsertWithWhereUniqueWithoutEmployeeInput | EmployeeLogsUpsertWithWhereUniqueWithoutEmployeeInput[]
    createMany?: EmployeeLogsCreateManyEmployeeInputEnvelope
    set?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    disconnect?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    delete?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    connect?: EmployeeLogsWhereUniqueInput | EmployeeLogsWhereUniqueInput[]
    update?: EmployeeLogsUpdateWithWhereUniqueWithoutEmployeeInput | EmployeeLogsUpdateWithWhereUniqueWithoutEmployeeInput[]
    updateMany?: EmployeeLogsUpdateManyWithWhereWithoutEmployeeInput | EmployeeLogsUpdateManyWithWhereWithoutEmployeeInput[]
    deleteMany?: EmployeeLogsScalarWhereInput | EmployeeLogsScalarWhereInput[]
  }

  export type BreaksUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: XOR<BreaksCreateWithoutEmployeeInput, BreaksUncheckedCreateWithoutEmployeeInput> | BreaksCreateWithoutEmployeeInput[] | BreaksUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: BreaksCreateOrConnectWithoutEmployeeInput | BreaksCreateOrConnectWithoutEmployeeInput[]
    upsert?: BreaksUpsertWithWhereUniqueWithoutEmployeeInput | BreaksUpsertWithWhereUniqueWithoutEmployeeInput[]
    createMany?: BreaksCreateManyEmployeeInputEnvelope
    set?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    disconnect?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    delete?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    connect?: BreaksWhereUniqueInput | BreaksWhereUniqueInput[]
    update?: BreaksUpdateWithWhereUniqueWithoutEmployeeInput | BreaksUpdateWithWhereUniqueWithoutEmployeeInput[]
    updateMany?: BreaksUpdateManyWithWhereWithoutEmployeeInput | BreaksUpdateManyWithWhereWithoutEmployeeInput[]
    deleteMany?: BreaksScalarWhereInput | BreaksScalarWhereInput[]
  }

  export type VisitorsEntriesUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: XOR<VisitorsEntriesCreateWithoutEmployeeInput, VisitorsEntriesUncheckedCreateWithoutEmployeeInput> | VisitorsEntriesCreateWithoutEmployeeInput[] | VisitorsEntriesUncheckedCreateWithoutEmployeeInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutEmployeeInput | VisitorsEntriesCreateOrConnectWithoutEmployeeInput[]
    upsert?: VisitorsEntriesUpsertWithWhereUniqueWithoutEmployeeInput | VisitorsEntriesUpsertWithWhereUniqueWithoutEmployeeInput[]
    createMany?: VisitorsEntriesCreateManyEmployeeInputEnvelope
    set?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    disconnect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    delete?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    update?: VisitorsEntriesUpdateWithWhereUniqueWithoutEmployeeInput | VisitorsEntriesUpdateWithWhereUniqueWithoutEmployeeInput[]
    updateMany?: VisitorsEntriesUpdateManyWithWhereWithoutEmployeeInput | VisitorsEntriesUpdateManyWithWhereWithoutEmployeeInput[]
    deleteMany?: VisitorsEntriesScalarWhereInput | VisitorsEntriesScalarWhereInput[]
  }

  export type EmployeeCreateNestedOneWithoutLogsInput = {
    create?: XOR<EmployeeCreateWithoutLogsInput, EmployeeUncheckedCreateWithoutLogsInput>
    connectOrCreate?: EmployeeCreateOrConnectWithoutLogsInput
    connect?: EmployeeWhereUniqueInput
  }

  export type EnumLogTypeFieldUpdateOperationsInput = {
    set?: $Enums.LogType
  }

  export type EmployeeUpdateOneRequiredWithoutLogsNestedInput = {
    create?: XOR<EmployeeCreateWithoutLogsInput, EmployeeUncheckedCreateWithoutLogsInput>
    connectOrCreate?: EmployeeCreateOrConnectWithoutLogsInput
    upsert?: EmployeeUpsertWithoutLogsInput
    connect?: EmployeeWhereUniqueInput
    update?: XOR<XOR<EmployeeUpdateToOneWithWhereWithoutLogsInput, EmployeeUpdateWithoutLogsInput>, EmployeeUncheckedUpdateWithoutLogsInput>
  }

  export type EmployeeCreateNestedOneWithoutBreaksInput = {
    create?: XOR<EmployeeCreateWithoutBreaksInput, EmployeeUncheckedCreateWithoutBreaksInput>
    connectOrCreate?: EmployeeCreateOrConnectWithoutBreaksInput
    connect?: EmployeeWhereUniqueInput
  }

  export type EmployeeUpdateOneRequiredWithoutBreaksNestedInput = {
    create?: XOR<EmployeeCreateWithoutBreaksInput, EmployeeUncheckedCreateWithoutBreaksInput>
    connectOrCreate?: EmployeeCreateOrConnectWithoutBreaksInput
    upsert?: EmployeeUpsertWithoutBreaksInput
    connect?: EmployeeWhereUniqueInput
    update?: XOR<XOR<EmployeeUpdateToOneWithWhereWithoutBreaksInput, EmployeeUpdateWithoutBreaksInput>, EmployeeUncheckedUpdateWithoutBreaksInput>
  }

  export type VisitorsEntriesCreateNestedManyWithoutVisitorInput = {
    create?: XOR<VisitorsEntriesCreateWithoutVisitorInput, VisitorsEntriesUncheckedCreateWithoutVisitorInput> | VisitorsEntriesCreateWithoutVisitorInput[] | VisitorsEntriesUncheckedCreateWithoutVisitorInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutVisitorInput | VisitorsEntriesCreateOrConnectWithoutVisitorInput[]
    createMany?: VisitorsEntriesCreateManyVisitorInputEnvelope
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
  }

  export type VisitorsEntriesUncheckedCreateNestedManyWithoutVisitorInput = {
    create?: XOR<VisitorsEntriesCreateWithoutVisitorInput, VisitorsEntriesUncheckedCreateWithoutVisitorInput> | VisitorsEntriesCreateWithoutVisitorInput[] | VisitorsEntriesUncheckedCreateWithoutVisitorInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutVisitorInput | VisitorsEntriesCreateOrConnectWithoutVisitorInput[]
    createMany?: VisitorsEntriesCreateManyVisitorInputEnvelope
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
  }

  export type VisitorsEntriesUpdateManyWithoutVisitorNestedInput = {
    create?: XOR<VisitorsEntriesCreateWithoutVisitorInput, VisitorsEntriesUncheckedCreateWithoutVisitorInput> | VisitorsEntriesCreateWithoutVisitorInput[] | VisitorsEntriesUncheckedCreateWithoutVisitorInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutVisitorInput | VisitorsEntriesCreateOrConnectWithoutVisitorInput[]
    upsert?: VisitorsEntriesUpsertWithWhereUniqueWithoutVisitorInput | VisitorsEntriesUpsertWithWhereUniqueWithoutVisitorInput[]
    createMany?: VisitorsEntriesCreateManyVisitorInputEnvelope
    set?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    disconnect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    delete?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    update?: VisitorsEntriesUpdateWithWhereUniqueWithoutVisitorInput | VisitorsEntriesUpdateWithWhereUniqueWithoutVisitorInput[]
    updateMany?: VisitorsEntriesUpdateManyWithWhereWithoutVisitorInput | VisitorsEntriesUpdateManyWithWhereWithoutVisitorInput[]
    deleteMany?: VisitorsEntriesScalarWhereInput | VisitorsEntriesScalarWhereInput[]
  }

  export type VisitorsEntriesUncheckedUpdateManyWithoutVisitorNestedInput = {
    create?: XOR<VisitorsEntriesCreateWithoutVisitorInput, VisitorsEntriesUncheckedCreateWithoutVisitorInput> | VisitorsEntriesCreateWithoutVisitorInput[] | VisitorsEntriesUncheckedCreateWithoutVisitorInput[]
    connectOrCreate?: VisitorsEntriesCreateOrConnectWithoutVisitorInput | VisitorsEntriesCreateOrConnectWithoutVisitorInput[]
    upsert?: VisitorsEntriesUpsertWithWhereUniqueWithoutVisitorInput | VisitorsEntriesUpsertWithWhereUniqueWithoutVisitorInput[]
    createMany?: VisitorsEntriesCreateManyVisitorInputEnvelope
    set?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    disconnect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    delete?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    connect?: VisitorsEntriesWhereUniqueInput | VisitorsEntriesWhereUniqueInput[]
    update?: VisitorsEntriesUpdateWithWhereUniqueWithoutVisitorInput | VisitorsEntriesUpdateWithWhereUniqueWithoutVisitorInput[]
    updateMany?: VisitorsEntriesUpdateManyWithWhereWithoutVisitorInput | VisitorsEntriesUpdateManyWithWhereWithoutVisitorInput[]
    deleteMany?: VisitorsEntriesScalarWhereInput | VisitorsEntriesScalarWhereInput[]
  }

  export type VisitorsCreateNestedOneWithoutEntriesInput = {
    create?: XOR<VisitorsCreateWithoutEntriesInput, VisitorsUncheckedCreateWithoutEntriesInput>
    connectOrCreate?: VisitorsCreateOrConnectWithoutEntriesInput
    connect?: VisitorsWhereUniqueInput
  }

  export type EmployeeCreateNestedOneWithoutVisitorsInput = {
    create?: XOR<EmployeeCreateWithoutVisitorsInput, EmployeeUncheckedCreateWithoutVisitorsInput>
    connectOrCreate?: EmployeeCreateOrConnectWithoutVisitorsInput
    connect?: EmployeeWhereUniqueInput
  }

  export type EnumVisitTypeFieldUpdateOperationsInput = {
    set?: $Enums.VisitType
  }

  export type VisitorsUpdateOneRequiredWithoutEntriesNestedInput = {
    create?: XOR<VisitorsCreateWithoutEntriesInput, VisitorsUncheckedCreateWithoutEntriesInput>
    connectOrCreate?: VisitorsCreateOrConnectWithoutEntriesInput
    upsert?: VisitorsUpsertWithoutEntriesInput
    connect?: VisitorsWhereUniqueInput
    update?: XOR<XOR<VisitorsUpdateToOneWithWhereWithoutEntriesInput, VisitorsUpdateWithoutEntriesInput>, VisitorsUncheckedUpdateWithoutEntriesInput>
  }

  export type EmployeeUpdateOneRequiredWithoutVisitorsNestedInput = {
    create?: XOR<EmployeeCreateWithoutVisitorsInput, EmployeeUncheckedCreateWithoutVisitorsInput>
    connectOrCreate?: EmployeeCreateOrConnectWithoutVisitorsInput
    upsert?: EmployeeUpsertWithoutVisitorsInput
    connect?: EmployeeWhereUniqueInput
    update?: XOR<XOR<EmployeeUpdateToOneWithWhereWithoutVisitorsInput, EmployeeUpdateWithoutVisitorsInput>, EmployeeUncheckedUpdateWithoutVisitorsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumLogTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LogType | EnumLogTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLogTypeFilter<$PrismaModel> | $Enums.LogType
  }

  export type NestedEnumLogTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LogType | EnumLogTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogType[] | ListEnumLogTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLogTypeWithAggregatesFilter<$PrismaModel> | $Enums.LogType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLogTypeFilter<$PrismaModel>
    _max?: NestedEnumLogTypeFilter<$PrismaModel>
  }

  export type NestedEnumVisitTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.VisitType | EnumVisitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVisitTypeFilter<$PrismaModel> | $Enums.VisitType
  }

  export type NestedEnumVisitTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VisitType | EnumVisitTypeFieldRefInput<$PrismaModel>
    in?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.VisitType[] | ListEnumVisitTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumVisitTypeWithAggregatesFilter<$PrismaModel> | $Enums.VisitType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVisitTypeFilter<$PrismaModel>
    _max?: NestedEnumVisitTypeFilter<$PrismaModel>
  }

  export type EmployeeLogsCreateWithoutEmployeeInput = {
    id?: string
    createdAt?: Date | string
    LogType: $Enums.LogType
    details?: string | null
    updatedAt?: Date | string
  }

  export type EmployeeLogsUncheckedCreateWithoutEmployeeInput = {
    id?: string
    createdAt?: Date | string
    LogType: $Enums.LogType
    details?: string | null
    updatedAt?: Date | string
  }

  export type EmployeeLogsCreateOrConnectWithoutEmployeeInput = {
    where: EmployeeLogsWhereUniqueInput
    create: XOR<EmployeeLogsCreateWithoutEmployeeInput, EmployeeLogsUncheckedCreateWithoutEmployeeInput>
  }

  export type EmployeeLogsCreateManyEmployeeInputEnvelope = {
    data: EmployeeLogsCreateManyEmployeeInput | EmployeeLogsCreateManyEmployeeInput[]
    skipDuplicates?: boolean
  }

  export type BreaksCreateWithoutEmployeeInput = {
    id?: string
    createdAt?: Date | string
    startTime: Date | string
    endTime: Date | string
    details?: string | null
    updatedAt?: Date | string
  }

  export type BreaksUncheckedCreateWithoutEmployeeInput = {
    id?: string
    createdAt?: Date | string
    startTime: Date | string
    endTime: Date | string
    details?: string | null
    updatedAt?: Date | string
  }

  export type BreaksCreateOrConnectWithoutEmployeeInput = {
    where: BreaksWhereUniqueInput
    create: XOR<BreaksCreateWithoutEmployeeInput, BreaksUncheckedCreateWithoutEmployeeInput>
  }

  export type BreaksCreateManyEmployeeInputEnvelope = {
    data: BreaksCreateManyEmployeeInput | BreaksCreateManyEmployeeInput[]
    skipDuplicates?: boolean
  }

  export type VisitorsEntriesCreateWithoutEmployeeInput = {
    id?: string
    createdAt?: Date | string
    visitpurpose: $Enums.VisitType
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
    visitor: VisitorsCreateNestedOneWithoutEntriesInput
  }

  export type VisitorsEntriesUncheckedCreateWithoutEmployeeInput = {
    id?: string
    createdAt?: Date | string
    visitorId: string
    visitpurpose: $Enums.VisitType
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
  }

  export type VisitorsEntriesCreateOrConnectWithoutEmployeeInput = {
    where: VisitorsEntriesWhereUniqueInput
    create: XOR<VisitorsEntriesCreateWithoutEmployeeInput, VisitorsEntriesUncheckedCreateWithoutEmployeeInput>
  }

  export type VisitorsEntriesCreateManyEmployeeInputEnvelope = {
    data: VisitorsEntriesCreateManyEmployeeInput | VisitorsEntriesCreateManyEmployeeInput[]
    skipDuplicates?: boolean
  }

  export type EmployeeLogsUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: EmployeeLogsWhereUniqueInput
    update: XOR<EmployeeLogsUpdateWithoutEmployeeInput, EmployeeLogsUncheckedUpdateWithoutEmployeeInput>
    create: XOR<EmployeeLogsCreateWithoutEmployeeInput, EmployeeLogsUncheckedCreateWithoutEmployeeInput>
  }

  export type EmployeeLogsUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: EmployeeLogsWhereUniqueInput
    data: XOR<EmployeeLogsUpdateWithoutEmployeeInput, EmployeeLogsUncheckedUpdateWithoutEmployeeInput>
  }

  export type EmployeeLogsUpdateManyWithWhereWithoutEmployeeInput = {
    where: EmployeeLogsScalarWhereInput
    data: XOR<EmployeeLogsUpdateManyMutationInput, EmployeeLogsUncheckedUpdateManyWithoutEmployeeInput>
  }

  export type EmployeeLogsScalarWhereInput = {
    AND?: EmployeeLogsScalarWhereInput | EmployeeLogsScalarWhereInput[]
    OR?: EmployeeLogsScalarWhereInput[]
    NOT?: EmployeeLogsScalarWhereInput | EmployeeLogsScalarWhereInput[]
    id?: StringFilter<"EmployeeLogs"> | string
    createdAt?: DateTimeFilter<"EmployeeLogs"> | Date | string
    employeeId?: StringFilter<"EmployeeLogs"> | string
    LogType?: EnumLogTypeFilter<"EmployeeLogs"> | $Enums.LogType
    details?: StringNullableFilter<"EmployeeLogs"> | string | null
    updatedAt?: DateTimeFilter<"EmployeeLogs"> | Date | string
  }

  export type BreaksUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: BreaksWhereUniqueInput
    update: XOR<BreaksUpdateWithoutEmployeeInput, BreaksUncheckedUpdateWithoutEmployeeInput>
    create: XOR<BreaksCreateWithoutEmployeeInput, BreaksUncheckedCreateWithoutEmployeeInput>
  }

  export type BreaksUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: BreaksWhereUniqueInput
    data: XOR<BreaksUpdateWithoutEmployeeInput, BreaksUncheckedUpdateWithoutEmployeeInput>
  }

  export type BreaksUpdateManyWithWhereWithoutEmployeeInput = {
    where: BreaksScalarWhereInput
    data: XOR<BreaksUpdateManyMutationInput, BreaksUncheckedUpdateManyWithoutEmployeeInput>
  }

  export type BreaksScalarWhereInput = {
    AND?: BreaksScalarWhereInput | BreaksScalarWhereInput[]
    OR?: BreaksScalarWhereInput[]
    NOT?: BreaksScalarWhereInput | BreaksScalarWhereInput[]
    id?: StringFilter<"Breaks"> | string
    createdAt?: DateTimeFilter<"Breaks"> | Date | string
    startTime?: DateTimeFilter<"Breaks"> | Date | string
    endTime?: DateTimeFilter<"Breaks"> | Date | string
    employeeId?: StringFilter<"Breaks"> | string
    details?: StringNullableFilter<"Breaks"> | string | null
    updatedAt?: DateTimeFilter<"Breaks"> | Date | string
  }

  export type VisitorsEntriesUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: VisitorsEntriesWhereUniqueInput
    update: XOR<VisitorsEntriesUpdateWithoutEmployeeInput, VisitorsEntriesUncheckedUpdateWithoutEmployeeInput>
    create: XOR<VisitorsEntriesCreateWithoutEmployeeInput, VisitorsEntriesUncheckedCreateWithoutEmployeeInput>
  }

  export type VisitorsEntriesUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: VisitorsEntriesWhereUniqueInput
    data: XOR<VisitorsEntriesUpdateWithoutEmployeeInput, VisitorsEntriesUncheckedUpdateWithoutEmployeeInput>
  }

  export type VisitorsEntriesUpdateManyWithWhereWithoutEmployeeInput = {
    where: VisitorsEntriesScalarWhereInput
    data: XOR<VisitorsEntriesUpdateManyMutationInput, VisitorsEntriesUncheckedUpdateManyWithoutEmployeeInput>
  }

  export type VisitorsEntriesScalarWhereInput = {
    AND?: VisitorsEntriesScalarWhereInput | VisitorsEntriesScalarWhereInput[]
    OR?: VisitorsEntriesScalarWhereInput[]
    NOT?: VisitorsEntriesScalarWhereInput | VisitorsEntriesScalarWhereInput[]
    id?: StringFilter<"VisitorsEntries"> | string
    createdAt?: DateTimeFilter<"VisitorsEntries"> | Date | string
    visitorId?: StringFilter<"VisitorsEntries"> | string
    visitpurpose?: EnumVisitTypeFilter<"VisitorsEntries"> | $Enums.VisitType
    employeeId?: StringFilter<"VisitorsEntries"> | string
    visitDate?: DateTimeFilter<"VisitorsEntries"> | Date | string
    details?: StringNullableFilter<"VisitorsEntries"> | string | null
    updatedAt?: DateTimeFilter<"VisitorsEntries"> | Date | string
    documentUrl1?: StringNullableFilter<"VisitorsEntries"> | string | null
    documentUrl2?: StringNullableFilter<"VisitorsEntries"> | string | null
    signatureImage?: StringNullableFilter<"VisitorsEntries"> | string | null
  }

  export type EmployeeCreateWithoutLogsInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    breaks?: BreaksCreateNestedManyWithoutEmployeeInput
    visitors?: VisitorsEntriesCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeUncheckedCreateWithoutLogsInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    breaks?: BreaksUncheckedCreateNestedManyWithoutEmployeeInput
    visitors?: VisitorsEntriesUncheckedCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeCreateOrConnectWithoutLogsInput = {
    where: EmployeeWhereUniqueInput
    create: XOR<EmployeeCreateWithoutLogsInput, EmployeeUncheckedCreateWithoutLogsInput>
  }

  export type EmployeeUpsertWithoutLogsInput = {
    update: XOR<EmployeeUpdateWithoutLogsInput, EmployeeUncheckedUpdateWithoutLogsInput>
    create: XOR<EmployeeCreateWithoutLogsInput, EmployeeUncheckedCreateWithoutLogsInput>
    where?: EmployeeWhereInput
  }

  export type EmployeeUpdateToOneWithWhereWithoutLogsInput = {
    where?: EmployeeWhereInput
    data: XOR<EmployeeUpdateWithoutLogsInput, EmployeeUncheckedUpdateWithoutLogsInput>
  }

  export type EmployeeUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    breaks?: BreaksUpdateManyWithoutEmployeeNestedInput
    visitors?: VisitorsEntriesUpdateManyWithoutEmployeeNestedInput
  }

  export type EmployeeUncheckedUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    breaks?: BreaksUncheckedUpdateManyWithoutEmployeeNestedInput
    visitors?: VisitorsEntriesUncheckedUpdateManyWithoutEmployeeNestedInput
  }

  export type EmployeeCreateWithoutBreaksInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    logs?: EmployeeLogsCreateNestedManyWithoutEmployeeInput
    visitors?: VisitorsEntriesCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeUncheckedCreateWithoutBreaksInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    logs?: EmployeeLogsUncheckedCreateNestedManyWithoutEmployeeInput
    visitors?: VisitorsEntriesUncheckedCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeCreateOrConnectWithoutBreaksInput = {
    where: EmployeeWhereUniqueInput
    create: XOR<EmployeeCreateWithoutBreaksInput, EmployeeUncheckedCreateWithoutBreaksInput>
  }

  export type EmployeeUpsertWithoutBreaksInput = {
    update: XOR<EmployeeUpdateWithoutBreaksInput, EmployeeUncheckedUpdateWithoutBreaksInput>
    create: XOR<EmployeeCreateWithoutBreaksInput, EmployeeUncheckedCreateWithoutBreaksInput>
    where?: EmployeeWhereInput
  }

  export type EmployeeUpdateToOneWithWhereWithoutBreaksInput = {
    where?: EmployeeWhereInput
    data: XOR<EmployeeUpdateWithoutBreaksInput, EmployeeUncheckedUpdateWithoutBreaksInput>
  }

  export type EmployeeUpdateWithoutBreaksInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    logs?: EmployeeLogsUpdateManyWithoutEmployeeNestedInput
    visitors?: VisitorsEntriesUpdateManyWithoutEmployeeNestedInput
  }

  export type EmployeeUncheckedUpdateWithoutBreaksInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    logs?: EmployeeLogsUncheckedUpdateManyWithoutEmployeeNestedInput
    visitors?: VisitorsEntriesUncheckedUpdateManyWithoutEmployeeNestedInput
  }

  export type VisitorsEntriesCreateWithoutVisitorInput = {
    id?: string
    createdAt?: Date | string
    visitpurpose: $Enums.VisitType
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
    employee: EmployeeCreateNestedOneWithoutVisitorsInput
  }

  export type VisitorsEntriesUncheckedCreateWithoutVisitorInput = {
    id?: string
    createdAt?: Date | string
    visitpurpose: $Enums.VisitType
    employeeId: string
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
  }

  export type VisitorsEntriesCreateOrConnectWithoutVisitorInput = {
    where: VisitorsEntriesWhereUniqueInput
    create: XOR<VisitorsEntriesCreateWithoutVisitorInput, VisitorsEntriesUncheckedCreateWithoutVisitorInput>
  }

  export type VisitorsEntriesCreateManyVisitorInputEnvelope = {
    data: VisitorsEntriesCreateManyVisitorInput | VisitorsEntriesCreateManyVisitorInput[]
    skipDuplicates?: boolean
  }

  export type VisitorsEntriesUpsertWithWhereUniqueWithoutVisitorInput = {
    where: VisitorsEntriesWhereUniqueInput
    update: XOR<VisitorsEntriesUpdateWithoutVisitorInput, VisitorsEntriesUncheckedUpdateWithoutVisitorInput>
    create: XOR<VisitorsEntriesCreateWithoutVisitorInput, VisitorsEntriesUncheckedCreateWithoutVisitorInput>
  }

  export type VisitorsEntriesUpdateWithWhereUniqueWithoutVisitorInput = {
    where: VisitorsEntriesWhereUniqueInput
    data: XOR<VisitorsEntriesUpdateWithoutVisitorInput, VisitorsEntriesUncheckedUpdateWithoutVisitorInput>
  }

  export type VisitorsEntriesUpdateManyWithWhereWithoutVisitorInput = {
    where: VisitorsEntriesScalarWhereInput
    data: XOR<VisitorsEntriesUpdateManyMutationInput, VisitorsEntriesUncheckedUpdateManyWithoutVisitorInput>
  }

  export type VisitorsCreateWithoutEntriesInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    details?: string | null
    company?: string | null
    updatedAt?: Date | string
  }

  export type VisitorsUncheckedCreateWithoutEntriesInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    details?: string | null
    company?: string | null
    updatedAt?: Date | string
  }

  export type VisitorsCreateOrConnectWithoutEntriesInput = {
    where: VisitorsWhereUniqueInput
    create: XOR<VisitorsCreateWithoutEntriesInput, VisitorsUncheckedCreateWithoutEntriesInput>
  }

  export type EmployeeCreateWithoutVisitorsInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    logs?: EmployeeLogsCreateNestedManyWithoutEmployeeInput
    breaks?: BreaksCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeUncheckedCreateWithoutVisitorsInput = {
    id?: string
    createdAt?: Date | string
    name: string
    email?: string | null
    phone?: string | null
    department?: string | null
    position?: string | null
    address?: string | null
    updatedAt?: Date | string
    hasVisitors?: boolean
    logs?: EmployeeLogsUncheckedCreateNestedManyWithoutEmployeeInput
    breaks?: BreaksUncheckedCreateNestedManyWithoutEmployeeInput
  }

  export type EmployeeCreateOrConnectWithoutVisitorsInput = {
    where: EmployeeWhereUniqueInput
    create: XOR<EmployeeCreateWithoutVisitorsInput, EmployeeUncheckedCreateWithoutVisitorsInput>
  }

  export type VisitorsUpsertWithoutEntriesInput = {
    update: XOR<VisitorsUpdateWithoutEntriesInput, VisitorsUncheckedUpdateWithoutEntriesInput>
    create: XOR<VisitorsCreateWithoutEntriesInput, VisitorsUncheckedCreateWithoutEntriesInput>
    where?: VisitorsWhereInput
  }

  export type VisitorsUpdateToOneWithWhereWithoutEntriesInput = {
    where?: VisitorsWhereInput
    data: XOR<VisitorsUpdateWithoutEntriesInput, VisitorsUncheckedUpdateWithoutEntriesInput>
  }

  export type VisitorsUpdateWithoutEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VisitorsUncheckedUpdateWithoutEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmployeeUpsertWithoutVisitorsInput = {
    update: XOR<EmployeeUpdateWithoutVisitorsInput, EmployeeUncheckedUpdateWithoutVisitorsInput>
    create: XOR<EmployeeCreateWithoutVisitorsInput, EmployeeUncheckedCreateWithoutVisitorsInput>
    where?: EmployeeWhereInput
  }

  export type EmployeeUpdateToOneWithWhereWithoutVisitorsInput = {
    where?: EmployeeWhereInput
    data: XOR<EmployeeUpdateWithoutVisitorsInput, EmployeeUncheckedUpdateWithoutVisitorsInput>
  }

  export type EmployeeUpdateWithoutVisitorsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    logs?: EmployeeLogsUpdateManyWithoutEmployeeNestedInput
    breaks?: BreaksUpdateManyWithoutEmployeeNestedInput
  }

  export type EmployeeUncheckedUpdateWithoutVisitorsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    department?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hasVisitors?: BoolFieldUpdateOperationsInput | boolean
    logs?: EmployeeLogsUncheckedUpdateManyWithoutEmployeeNestedInput
    breaks?: BreaksUncheckedUpdateManyWithoutEmployeeNestedInput
  }

  export type EmployeeLogsCreateManyEmployeeInput = {
    id?: string
    createdAt?: Date | string
    LogType: $Enums.LogType
    details?: string | null
    updatedAt?: Date | string
  }

  export type BreaksCreateManyEmployeeInput = {
    id?: string
    createdAt?: Date | string
    startTime: Date | string
    endTime: Date | string
    details?: string | null
    updatedAt?: Date | string
  }

  export type VisitorsEntriesCreateManyEmployeeInput = {
    id?: string
    createdAt?: Date | string
    visitorId: string
    visitpurpose: $Enums.VisitType
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
  }

  export type EmployeeLogsUpdateWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LogType?: EnumLogTypeFieldUpdateOperationsInput | $Enums.LogType
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmployeeLogsUncheckedUpdateWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LogType?: EnumLogTypeFieldUpdateOperationsInput | $Enums.LogType
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmployeeLogsUncheckedUpdateManyWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LogType?: EnumLogTypeFieldUpdateOperationsInput | $Enums.LogType
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BreaksUpdateWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BreaksUncheckedUpdateWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BreaksUncheckedUpdateManyWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VisitorsEntriesUpdateWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
    visitor?: VisitorsUpdateOneRequiredWithoutEntriesNestedInput
  }

  export type VisitorsEntriesUncheckedUpdateWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: StringFieldUpdateOperationsInput | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VisitorsEntriesUncheckedUpdateManyWithoutEmployeeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: StringFieldUpdateOperationsInput | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VisitorsEntriesCreateManyVisitorInput = {
    id?: string
    createdAt?: Date | string
    visitpurpose: $Enums.VisitType
    employeeId: string
    visitDate: Date | string
    details?: string | null
    updatedAt?: Date | string
    documentUrl1?: string | null
    documentUrl2?: string | null
    signatureImage?: string | null
  }

  export type VisitorsEntriesUpdateWithoutVisitorInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
    employee?: EmployeeUpdateOneRequiredWithoutVisitorsNestedInput
  }

  export type VisitorsEntriesUncheckedUpdateWithoutVisitorInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    employeeId?: StringFieldUpdateOperationsInput | string
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VisitorsEntriesUncheckedUpdateManyWithoutVisitorInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitpurpose?: EnumVisitTypeFieldUpdateOperationsInput | $Enums.VisitType
    employeeId?: StringFieldUpdateOperationsInput | string
    visitDate?: DateTimeFieldUpdateOperationsInput | Date | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documentUrl1?: NullableStringFieldUpdateOperationsInput | string | null
    documentUrl2?: NullableStringFieldUpdateOperationsInput | string | null
    signatureImage?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}