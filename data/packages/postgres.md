# postgres

A PostgreSQL client for [Bnlang](https://github.com/bnlang/bnl), written in Bnlang: no C
library to install.

```
bnl add postgres --git <the repository URL>
```

```
import postgres.pg

function main(): ! {
    var db = try pg.connect("postgres://mina:secret@localhost/shop")
    try db.batch("CREATE TABLE IF NOT EXISTS users (id serial PRIMARY KEY, name text NOT NULL, email text)")
    try db.execute("INSERT INTO users (name, email) VALUES ($1, $2)", &[pg.text("Mina"), pg.nullValue()])

    let rows = try db.query("SELECT id, name, email FROM users WHERE id > $1", &[pg.integer(0)])
    for row in rows.items() {
        let id = try row.getInt("id")
        let name = try row.getText("name")
        println("{id}: {name}, email {try row.get("email")}")
    }
    db.close()
}
```

Needs Bnlang 4.0.0 or later.

## Connecting

```
postgres://user:password@host:port/database?sslmode=prefer
```

| Part | |
|---|---|
| `port` | 5432 when left out |
| `database` | the user's name when left out |
| `sslmode` | `disable`; `prefer` (the default: TLS when the server has it); `require` (TLS or fail); `verify-full` (TLS, and the server's certificate must be valid for the host). `prefer` and `require` do not check the certificate |
| `connect_timeout` | seconds, for connecting and for each read and write (30 when left out) |
| `application_name` | what the server shows for this connection (`bnl` when left out) |

Characters like `@` in a password are written with `%`: `s%40cret` is `s@cret`. Instead of
an address, fill in a `pg.Config` and call `pg.connectWith(&config)`.

Logins: SCRAM-SHA-256 (the default since PostgreSQL 14), MD5, and a plain password (only
use that one over TLS).

## Running SQL

| | |
|---|---|
| `db.query(sql, &[params])` | the rows (`Rows`) |
| `db.queryOne(sql, &[params])` | the first row; fails with `NotFound` when there is none |
| `db.execute(sql, &[params])` | how many rows it changed |
| `db.batch(sql)` | SQL without parameters, possibly several statements separated by `;` |
| `db.begin()`, `db.commit()`, `db.rollback()` | a transaction |

Parameters are `$1`, `$2`, ... in the SQL. They are sent apart from it, so a value can never
change the statement (no SQL injection). Make them with `pg.integer(n)`, `pg.number(x)`,
`pg.text(s)`, `pg.boolean(b)`, `pg.binary(bytes)` and `pg.nullValue()`.

## Reading rows

| | |
|---|---|
| `rows.items()`, `rows.len()`, `rows.at(i)` | the rows |
| `rows.affected` | the count from the server (`UPDATE 3`: 3) |
| `rows.columns()` | each column's `name` and `typeOid` |
| `row.getInt(name)`, `getFloat`, `getBool`, `getText`, `getBytes` | a column's value; fails if it is null or another kind |
| `row.get(name)` | the `Value`: `Null`, `Bool`, `Int`, `Float`, `Text` or `Bytes` |
| `row.at(i)` | the value of column `i` |
| `row.isNull(name)` | |

`println(row)` shows `{id: 1, name: "Mina", email: null}`.

`smallint`, `integer`, `bigint` come as `Int`; `real` and `double precision` as `Float`;
`boolean` as `Bool`; `bytea` as `Bytes`. Everything else comes as its text: `numeric` (exact:
`getText` gives `"12.50"`, `getFloat` a number), dates and times, `json`, `uuid`, arrays.

## Errors

An error from the server reads
`postgres: ERROR 23505: duplicate key value violates unique constraint "users_name_key"`, with
the detail and hint lines the server sends. `db.lastCode()` is its SQLSTATE code
(`23505` a duplicate key, `42P01` an unknown table, ...). After an error the connection is
still usable; inside a transaction, only `rollback()` works until the transaction ends.

## Not yet

Async (`await`), a connection pool, `LISTEN`/`NOTIFY`, `COPY`, prepared statements kept by
name, the binary format, rows read one at a time (a query keeps all its rows in memory).

## Tests

```
bnl test tests.bnl                                   # no server needed
bnl run live_test.bnl -- postgres://user:password@localhost/database
cd examples/demo
bnl run -- postgres://user:password@localhost/database
```

`live_test.bnl` makes only temporary tables.

## License

MIT or Apache-2.0, as you choose (LICENSE-MIT, LICENSE-APACHE).
