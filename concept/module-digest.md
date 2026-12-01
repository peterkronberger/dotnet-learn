# Module digest – what earlier modules taught

Base since #450: C# 15 / .NET 11.

As of 2026-11-23 (through W4). One section per finished module, written by its module review. A task for module N reads this file instead of the lessons, examples and quiz files of earlier modules (`CLAUDE.md`, "Context budget"). It lists ids and paths, not text. Max. about 40 lines per module.

## Format

Each module section has these fields:

- **Lessons:** one line per lesson: `lesson_id`, German title, core concept in English.
- **Constructs taught:** keywords, operators, types, members, literal forms and comments, each with the lesson that teaches it. An example of a later module may use them without a `<Forward>` note.
- **Glossary terms:** ids whose `"lesson"` field is in this module.
- **Misconception ids:** all `<Misconception id="…" />` ids of the module.
- **Open forward references:** concepts marked with `<Forward … module="X">` in this module where X is a later module. A target inside the same module is not listed.
- **SecLog end state:** the last solution file of the module and what SecLog can do.
- **Notes for later modules:** optional, max. 3 bullets: decisions a later module must know, and constructs used without explanation.

## M0 Orientierung

- **Lessons:**
  - `m00-l00` .NET/C# und die KI-Zeitenwende (first in the sidebar, no code, no SecLog step) – properties of C#/.NET, when to use it and when not, state of AI studies (as of 2026-11-18, from `concept/ai-module.md`). Only AI content outside module 19 besides "Wie dieser Kurs funktioniert" (#591).
  - `m00-l01` Dein erstes Programm – a program is a list of statements that run top to bottom.
  - `m00-l02` C# und .NET: Sprache und Plattform – C# is the language, .NET the platform with runtime and libraries.
  - `m00-l03` Die .NET-Familie – .NET Framework, .NET Core, .NET (5+), Mono and what they are for.
  - `m00-l04` Geschichte und Versionen – LTS and STS releases and their support dates; course base C# 15 / .NET 11 (STS); SecLog prints `Version: .NET 11 (STS)`.
  - `m00-l05` Vom Code zum laufenden Programm – compile to IL, JIT, compile errors vs. run-time errors.
- **Constructs taught:** top-level statements (`m00-l01`), statement end `;` (`m00-l01`), string literal `"…"` (`m00-l01`), `Console.WriteLine(…)` and `Console.Write(…)` (`m00-l01`), empty `Console.WriteLine()` (`m00-l03`), method call with arguments such as `Math.Max(3, 5)` and `"…".ToUpper()` as examples of library calls (`m00-l02`).
- **Glossary terms:** top-level-statements, literal, compiler, seclog, statement, console-output, keyword, csharp, method, dotnet, roslyn, clr, bcl, sdk, language-specification, dotnet-framework, dotnet-core, dotnet-standard, mono, ef-core, lts, sts, end-of-support, il, jit, ready-to-run, native-aot, compile-error, runtime-error
- **Misconception ids:** m00-l01-text-without-quotes, m00-l01-statement-order, m00-l02-csharp-is-dotnet, m00-l02-console-is-language, m00-l03-dotnet-core-is-ef-core, m00-l03-framework-is-current, m00-l04-sts-is-preview, m00-l04-newest-has-longest-support, m00-l05-compiles-to-machine-code, m00-l05-compile-error-at-runtime
- **Open forward references:**
  - Typen, `int`/`string`/`bool`, `typeof` → M1 (`m00-l02`; taught in `m01-l02`)
  - Variablen, `var`, Division mit ganzen Zahlen, String-Interpolation → M1 (`m00-l05`)
- **SecLog end state:** `website/examples/m00/l05/seclog-profile-solution.cs` – prints a project profile of 8 lines (purpose, language, platform, variant, version, end of support, execution model).
- **Notes for later modules:**
  - `how-this-course-works.mdx` is not a lesson. No later module depends on it.
  - `m00-l05/statements-before-error.cs` uses `var`, `10 / divisor`, `$"…"`, `try`/`catch (DivideByZeroException)`. The catch prints a fixed text (no `ex.Message`), so the quiz output is predictable. The Forward notes name `var`, division, interpolation, `try`/`catch` and Exceptions, but not `DivideByZeroException`.

## M1 Erste Programme, Variablen, Typen

- **Lessons:**
  - `m01-l01` Anweisungen, Kommentare und Literale – comments, escape sequences, verbatim strings, number and char literals.
  - `m01-l02` Variablen und eingebaute Typen – a variable has a fixed type; declaration, assignment, identifiers.
  - `m01-l03` Ganzzahlen, Gleitkommazahlen und decimal – integer, floating-point and decimal types, integer division, round-off error.
  - `m01-l04` Operatoren und Ausdrücke – operators, precedence, compound assignment, `++`/`--`.
  - `m01-l05` Konstanten und implizite Typisierung – `const` and `var`.
  - `m01-l06` Zeichenketten und Interpolation – concatenation, interpolation, format strings, raw strings, `Length`, `ToUpper()`.
  - `m01-l07` Explizite Umwandlungen und Überlauf – implicit and explicit conversions, casts, overflow, `checked`.
  - `m01-l08` Text in Zahlen umwandeln: Parse und TryParse – `int.Parse`, `int.TryParse`.
  - `m01-l09` Konsoleneingabe – `Console.ReadLine()` returns one line of text.
- **Constructs taught:** `//` and `/* */` comments (`m01-l01`), escapes `\t \n \" \\` (`m01-l01`), `\r`, `\0`, `\u` + four hex digits (`m01-l01`, §6.4.5.5), `@"…"` (`m01-l01`), literals `0x`, `0b`, `_`, `1e3`, `'A'` (`m01-l01`), `int double bool char string` (`m01-l02`), `=` and declaration (`m01-l02`), `true`/`false` (`m01-l02`), `long` with `L`, `decimal` with `m`, `f`/`d` suffixes (`m01-l03`), `+ - * / %` (`m01-l03`), `1.0 / 0` and NaN (`m01-l03`), `Math.Round(x, n)`, `Math.Abs` (`m01-l03`), parentheses (`m01-l04`), `+= -= *= /= %=` (`m01-l04`), `x++`, `++x` (`m01-l04`), `const` (`m01-l05`), `var` (`m01-l05`), `"a" + b` (`m01-l06`), `$"…{x}"`, `{x:F1}` (`m01-l06`), `"""…"""` (`m01-l06`), `.Length`, `.ToUpper()` (`m01-l06`), `(int)x`, `(byte)x` (`m01-l07`), `int.MaxValue`, `int.MinValue` (`m01-l07`), `checked(…)` (`m01-l07`), `Math.Round(x)` (`m01-l07`), `int.Parse`, `double.Parse` (`m01-l08`), `int.TryParse(s, out int n)` as a recipe (`m01-l08`), `Console.ReadLine()` (`m01-l09`)
- **Glossary terms:** comment, escape-sequence, verbatim-string-literal, identifier, declaration, assignment, definite-assignment, variable, type, static-typing, built-in-type, integer-division, integral-type, floating-point-type, operand, decimal-type, numeric-promotion, nan, round-off-error, exception, expression, operator, operator-precedence, compound-assignment, increment-operator, type-inference, constant, constant-expression, implicitly-typed-variable, string-interpolation, string-concatenation, format-string, raw-string-literal, culture, cast, implicit-conversion, explicit-conversion, overflow, checked-context, parsing, console-input
- **Misconception ids:** m01-l01-comment-is-executed, m01-l01-escape-in-verbatim, m01-l02-assignment-is-comparison, m01-l02-variable-remembers-old-values, m01-l03-integer-division-rounds, m01-l03-double-is-exact, m01-l04-postfix-returns-new-value, m01-l04-left-to-right-always, m01-l05-var-is-dynamic, m01-l05-const-from-variable, m01-l06-string-plus-number-adds, m01-l06-toupper-changes-variable, m01-l07-cast-rounds, m01-l07-overflow-always-error, m01-l08-parse-accepts-decimals, m01-l08-tryparse-keeps-old-value, m01-l09-readline-reads-all, m01-l09-readline-returns-number
- **Open forward references:**
- **SecLog end state:** `website/examples/m01/l09/seclog-event-solution.cs` – prints the profile, sample log event 2 from variables, failure rate, bob's failures and share, a formatted log line, and reads a failure count from console input with `TryParse`.
- **Notes for later modules:**
  - Numeric promotion of types smaller than `int` (`byte + byte` is `int`) and the `U`/`UL` literal suffixes are only named in `m01-l03`. `typeof` is used from `m00-l02` on but not explained in M1 (open question in the plan).
  - `if` is taught in `m02-l01` (M1 only pointed to it). In M1, `bool` only stores `true`/`false` and the result of `TryParse`.
  - `TryParse` and `out` are used as a recipe. The `bool` result is ignored in the `m01-l09` SecLog solution. `out` is explained in `m03-l08`.

## M2 Kontrollfluss

- **Lessons:**
  - `m02-l01` Entscheidungen mit if und else – comparisons give `bool`; `if`, `else`, `else if`; the `else` belongs to the nearest `if`.
  - `m02-l02` Bedingungen verknüpfen: logische Operatoren – `&&`, `||`, `!`, precedence, short-circuit, `&`/`|` on `bool`.
  - `m02-l03` Der bedingte Operator – `?:` chooses a value; one branch is evaluated; common type.
  - `m02-l04` switch-Ausdrücke und einfache Muster – `switch` expression with constant, relational and discard patterns.
  - `m02-l05` Die switch-Anweisung – sections, several labels, `when` guard, no fall-through, `default`.
  - `m02-l06` Schleifen mit while und do – `while` checks before, `do` after the body.
  - `m02-l07` Zählschleifen mit for und Durchlaufen mit foreach – `for` header parts, off-by-one, `foreach` over a `string`.
  - `m02-l08` Schleifen steuern: break und continue – leave a loop or skip one iteration.
  - `m02-l09` Verschachtelte Schleifen – inner block runs outer x inner times; `break` leaves only the inner loop; labeled `break`/`continue` (`outer:`, `break outer;`, C# 15).
- **Constructs taught:** `==` `!=` `<` `>` `<=` `>=` (`m02-l01`), `if`/`else`/`else if` and `{ }` blocks (`m02-l01`), `&&` `||` `!` and short-circuit (`m02-l02`), `&` `|` on `bool` (`m02-l02`), `?:` (`m02-l03`), `switch` expression with constant, `<`-relational and `_` patterns (`m02-l04`), `switch` statement with `case`, `default`, several labels, `when` (`m02-l05`), `while` (`m02-l06`), `do … while` (`m02-l06`), `for` (`m02-l07`), `foreach` over a `string` (`m02-l07`), `break` (`m02-l05`, `m02-l08`), `continue` (`m02-l08`), nested loops (`m02-l09`).
- **Glossary terms:** selection-statement, boolean-expression, comparison-operator (`m02-l01`), logical-operator, short-circuit-evaluation (`m02-l02`), conditional-operator (`m02-l03`), switch-expression, pattern, discard, relational-pattern, constant-pattern, exhaustive (`m02-l04`), switch-statement, case-guard, fall-through (`m02-l05`), loop, iteration (`m02-l06`), loop-variable, off-by-one-error (`m02-l07`), jump-statement (`m02-l08`), nested-loop (`m02-l09`). `collection` has `lesson` `m05-l04`.
- **Misconception ids:** m02-l01-else-wrong-if, m02-l02-and-same-as-ampersand, m02-l03-both-branches-evaluated, m02-l04-missing-arm-gives-default, m02-l05-case-falls-through, m02-l06-condition-checked-once, m02-l07-off-by-one, m02-l08-continue-ends-loop, m02-l09-break-leaves-all-loops
- **Open forward references:**
- **SecLog end state:** `website/examples/m02/l09/seclog-analysis-solution.cs` – the M1 end state plus (each lesson only adds code): alert for many failed logins, `suspicious` flag, singular/plural word, severity (`switch` expression), action per event type (`switch` statement), failure streak read with `while`, per-attempt lines (`for`) and dot count (`foreach`), date part (`break`) and digit count (`continue`), bar chart of failures per user (nested loops).
- **Notes for later modules:**
  - SecLog still holds data in single variables; the bar chart of `m02-l09` takes names and counts from `switch` expressions as a stand-in for arrays (M5).
  - `foreach` is taught only over a `string`. `switch` on `string` uses constant labels; type, property and list patterns are not taught.

## M3 Methoden

- **Lessons:**
  - `m03-l01` Methoden definieren und aufrufen – a declaration runs nothing; a call jumps into the body; parameter vs. argument; arguments are evaluated left to right.
  - `m03-l02` return oder Ausgabe? – `return` hands a value to the caller, `Console.WriteLine` prints; `void`; early return; expression body `=>`.
  - `m03-l03` Gültigkeitsbereich und Wertparameter – scope and declaration space; a value parameter is a copy.
  - `m03-l04` Lokale Funktionen – a method inside a method; capture; `static` local functions; declaration order does not matter.
  - `m03-l05` Methoden überladen – signature, overloading, simple overload resolution; the return type is not part of the signature.
  - `m03-l06` Optionale und benannte Argumente – default values are constants; named arguments in any order.
  - `m03-l07` Beliebig viele Argumente: params – parameter array, must be last; `params` collections (C# 13).
  - `m03-l08` ref, out und in – reference, output and input parameters; `out` must be assigned before return.
  - `m03-l09` Tupel: mehrere Werte zurückgeben – tuple types, element names, deconstruction; tuples are value types.
  - `m03-l10` Rekursion und der Aufrufstapel – base case, recursive case, call stack, stack overflow; recursion vs. loop.
- **Constructs taught:** method declaration with parameters and return type, call, argument order, `void` (`m03-l01`), `return`, `=>` expression body (`m03-l02`), scope, value parameters (`m03-l03`), local functions, `static` local functions (`m03-l04`), overloads (`m03-l05`), default values, `name: value` arguments (`m03-l06`), `params` (`m03-l07`), `ref` / `out` / `in`, `out int x`, `out _` (`m03-l08`), tuple types `(T A, T B)`, tuple literals, `var (a, b) = …` (`m03-l09`), recursive calls (`m03-l10`).
- **Glossary terms:** parameter, argument, return-type, void, method-call, return-value, return-statement, expression-body, scope, local-variable, value-parameter, declaration-space, local-function, static-local-function, capture, signature, overloading, overload-resolution, optional-parameter, default-argument, named-argument, parameter-array, reference-parameter, output-parameter, input-parameter, tuple, tuple-element, deconstruction, recursion, base-case, call-stack, stack-overflow
- **Misconception ids:** m03-l01-declaration-runs-code, m03-l02-return-prints, m03-l03-method-changes-caller-variable, m03-l04-declare-before-call, m03-l05-return-type-overloads, m03-l06-default-from-variable, m03-l07-params-not-last, m03-l08-out-may-stay-unassigned, m03-l09-tuple-is-reference-type, m03-l10-no-base-case
- **Open forward references:**
- **SecLog end state:** `website/examples/m03/l10/seclog-methods-solution.cs` – the M2 end state split into methods: check a line, read the user (`TryReadUser` with `out`), return user and IP together as a tuple (`ReadUserAndIp`), overloaded report lines, optional IP argument, static local helper, recursion. Each task file equals the previous solution.
- **Notes for later modules:**
  - Methods in examples are local functions in top-level code. Overloads live in a `static class` (Forward to M6).
  - `TryParse` can now be used with its `bool` result (`m03-l08`).

## M4 Typsystem-Fundamente

- **Lessons:**
  - `m04-l01` Werttypen und Referenztypen – a variable holds a value or a reference; assignment copies the value or the reference; `int` is an alias of `System.Int32`; `object` is the root.
  - `m04-l02` Stack und Heap – ein Modell – stack and heap as a model, not a promise of the language; garbage collector.
  - `m04-l03` Argumente übergeben – two questions: value or reference type, value or `ref` parameter; changing the object vs. replacing the reference.
  - `m04-l04` null und Nullable-Verweistypen – `null` = no object; `string?`, nullable context, null-state warnings, `!`.
  - `m04-l05` Nullable-Werttypen und Standardwerte – `int?`, `HasValue`, `Value`, lifted operators; default values (locals get none).
  - `m04-l06` Null-sichere Operatoren – `?.`, `?[]`, `??`, `??=`, null-conditional assignment (C# 14).
  - `m04-l07` Strings sind unveränderlich – string methods return a new string; `+` vs. `StringBuilder`.
  - `m04-l08` Gleichheit: == und Equals – reference vs. value equality; `string` compares content; `ReferenceEquals`.
  - `m04-l09` Boxing und Unboxing – `object` holds a copy of a value in a new object; unboxing needs the exact type.
- **Constructs taught:** value and reference type, `new StringBuilder(…)` as recipe (`m04-l01`), `ref` with reference types (`m04-l03`), `null`, `string?`, `!` (`m04-l04`), `int?`, `HasValue`, `Value`, default values (`m04-l05`), `?.` `?[]` `??` `??=` (`m04-l06`), `Trim()`, `ToLower()`, `Append` (`m04-l07`), `Equals`, `object.ReferenceEquals` (`m04-l08`), boxing, unboxing cast `(int)obj` (`m04-l09`).
- **Glossary terms:** value-type, reference-type, object, simple-type, string-builder, stack, heap, garbage-collector, automatic-memory-management, pass-by-reference, null, nullable-reference-type, nullable-context, null-state-analysis, null-forgiving-operator, nullable-value-type, lifted-operator, default-value, null-conditional-operator, null-coalescing-operator, null-coalescing-assignment, null-conditional-assignment, immutable, reference-equality, value-equality, boxing, unboxing
- **Misconception ids:** m04-l01-assignment-copies-object, m04-l02-value-types-on-stack (plan: "value types always live on the stack"), m04-l03-reference-types-passed-by-reference, m04-l04-annotation-prevents-null (plan: "annotation prevents null"), m04-l05-local-gets-default, m04-l06-coalesce-always-evaluates, m04-l07-string-method-changes-string, m04-l08-string-equality-compares-references, m04-l09-box-shares-value
- **Open forward references:** none. The nullable project setting is taught in `m14-l01`.
- **SecLog end state:** `website/examples/m04/l08/seclog-types-solution.cs` – the M3 end state plus: findings in one `StringBuilder` passed to a method (`l03`), `FindUser` returns `string?` (`l04`), `FailuresOrNull` returns `int?` (`l05`), `??`, `?.`, `??=` for missing values (`l06`), `Trim().ToLower()` for user names (`l07`), `==`/`Equals`/`ReferenceEquals` (`l08`). `l02` and `l09` have no step. Chain: `m03/l10` → `m04/l01` → `l03` → `l04` → `l05` → `l06` → `l07` → `l08`.
- **Notes for later modules:**
  - `StringBuilder` is the only mutable reference type used so far. Examples compile without nullable warnings.
  - `Console.ReadLine()` is `string?`; pass it on only after a null check or with `??`.

## M5 Arrays, Strings, Collections

- **Lessons:**
  - `m05-l01` Arrays – fixed length, index from 0, `Length`, `for`/`foreach`; index out of range; `System.Array` is the base type of all arrays (§17.2.2).
  - `m05-l02` Mehrdimensionale und verzweigte Arrays – `int[,]` (rectangular) vs. `int[][]` (jagged).
  - `m05-l03` Index vom Ende und Bereiche – `^n`, `a..b` (end exclusive), `Index`/`Range`.
  - `m05-l04` Listen: List<T> – growing list, `Add`, `Insert`, `Remove`, `IndexOf`, `Count`; a list is a reference type.
  - `m05-l05` Sammlungen durchlaufen und ändern – enumerator, no change during `foreach`, remove backwards.
  - `m05-l06` Wörterbücher: Dictionary<TKey,TValue> – key to value, `Add`, indexer, `TryGetValue`, `ContainsKey`; key equality (→ M8).
  - `m05-l07` Mengen: HashSet<T> – no duplicates, `Add` returns `bool`, set operations.
  - `m05-l08` Collection-Ausdrücke und Initialisierer – `[1, 2, 3]`, spread `..`, object/collection initializers (C# 12), collection expression arguments `with(capacity: n)` (C# 15), `List<T>.Capacity` vs `Count`.
  - `m05-l09` Welche Sammlung wann? – `Queue<T>`, `Stack<T>`, `IReadOnlyList<T>`, cost of `Contains`.
  - `m05-l10` Mit Strings arbeiten – `Split`, `Join`, `IndexOf`, `Replace`, `StringComparison`, ordinal vs. culture.
  - `m05-l11` Datum und Uhrzeit – `DateTimeOffset`, `TimeSpan`, `DateOnly`, `TimeOnly`, UTC; time zones as a warning.
- **Constructs taught:** `T[]`, `new T[n]`, `{ … }` initializer, `Length`, `[i]` (`m05-l01`), `T[,]`, `T[][]`, `GetLength` (`m05-l02`), `^n`, `..`, `Index`, `Range` (`m05-l03`), `List<T>` and its members (`m05-l04`), enumerator, `GetEnumerator`, `MoveNext` (`m05-l05`), `Dictionary<TKey,TValue>`, `TryGetValue` (`m05-l06`), `HashSet<T>`, `UnionWith`, `IntersectWith`, `ExceptWith` (`m05-l07`), collection expressions, `..` spread, object and collection initializers (`m05-l08`), `Queue<T>`, `Stack<T>`, `IReadOnlyList<T>` (`m05-l09`), `Split`, `Join`, `Contains`, `StartsWith`, `StringComparison` (`m05-l10`), `DateTimeOffset`, `TimeSpan`, `DateOnly`, `TimeOnly`, `DateTimeOffset.Parse(text, CultureInfo.InvariantCulture)` (`m05-l11`). `Span<T>` and `ref struct` are named only.
- **Glossary terms:** collection (`m05-l04`); see the `"lesson": "m05-l…"` fields: array-initializer, bounds-check, rank, multi-dimensional-array, jagged-array, index-from-end, list, type-argument, enumerator, iteration-variable, dictionary, key, key-value-pair, hash-set, set-operation, collection-expression, spread-element, collection-initializer, target-typed, queue, stack-collection, collection-interface, ordinal-comparison, culture-sensitive-comparison, separator, utc, timestamp, time-span, date-time-offset
- **Misconception ids:** m05-l01-index-starts-at-one, m05-l02-jagged-same-as-multidimensional, m05-l03-range-end-inclusive, m05-l04-insert-overwrites, m05-l05-change-list-in-foreach, m05-l06-missing-key-gives-default, m05-l07-add-duplicate-throws, m05-l08-collection-expression-is-array, m05-l09-contains-same-cost, m05-l10-replace-changes-string, m05-l11-now-for-log-timestamps
- **Open forward references:**
  - `Span<T>`, `ref struct` → named only, not taught
- **SecLog end state:** `website/examples/m05/l11/seclog-collections-solution.cs` – the M4 end state plus: whole sample log in an array/list, failures per user in a `Dictionary`, distinct IPs in a `HashSet`, timestamps as `DateTimeOffset`, alert "5 failed attempts in 10 minutes". New local functions: `PrintAlerts`, `EventTypeOf`, `TimestampOf`. Chain: `m04/l08` → `m05/l01` → … → `m05/l11`. M5 milestone reached.
- **Notes for later modules:**
  - No current time in runnable examples. Parse timestamps with `DateTimeOffset` and `CultureInfo.InvariantCulture`.
  - The order of `HashSet` and `Dictionary` elements is not promised. Do not print them unsorted in outputs.
  - Compare texts with an explicit `StringComparison` (ordinal for logs).

## M6 OOP I

- **Lessons:**
  - `m06-l01` Klassen und Objekte – a class describes a type with fields and methods; `new` creates an object.
  - `m06-l02` Konstruktoren – constructors, `this(…)` chaining, `readonly` fields.
  - `m06-l03` Kapselung und Zugriffsmodifizierer – `private`/`public`/`internal`, accessibility domain, documentation comments.
  - `m06-l04` Eigenschaften – property with `get`/`set` and a backing field, validation in `set`.
  - `m06-l05` Objektinitialisierer und zieltypisiertes `new` – `new T(…) { P = v }`, `new(…)`.
  - `m06-l06` Eigenschaften im Detail – auto-property, `init`, `required`, `field` (C# 14), computed property.
  - `m06-l07` Primärkonstruktoren – `class C(string p)`, capture (C# 12).
  - `m06-l08` Statische Member und statische Klassen – `static` fields/methods/properties/constructors, `static class`.
  - `m06-l09` Namespaces und `using`-Direktiven – `namespace`, `using`, alias, `global using`, implicit usings.
  - `m06-l10` Wo das Programm startet – entry point, top-level statements, `args`, exit code.
- **Constructs taught:** `class`, field, `new T()`, `.` member access, instance method (`m06-l01`), constructor, `this(…)`, `this.x`, `readonly` (`m06-l02`), `private`, `public`, `internal`, `///` with `<summary>`, `<param>`, `<returns>` (`m06-l03`), `get`, `set`, `value`, property (`m06-l04`), object initializer, `new(…)` (`m06-l05`), `{ get; }`, `{ get; set; }`, `init`, `required`, `field`, `=>` property (`m06-l06`), primary constructor (`m06-l07`), `static` member, `static class`, static constructor (`m06-l08`), `namespace`, `using`, alias, `global using` (`m06-l09`), `Main`, `args`, `return` exit code (`m06-l10`). `sealed` and `partial` are named only.
- **Glossary terms:** see the `"lesson": "m06-l…"` fields: class, instance, field, member, instance-method, object-creation, constructor, default-constructor, constructor-chaining, this-access, readonly-field, encapsulation, access-modifier, accessibility-domain, documentation-comment, property, accessor, backing-field, computed-property, object-initializer, auto-property, init-accessor, required-member, field-keyword, primary-constructor, static-member, instance-member, static-class, static-constructor, namespace, fully-qualified-name, using-directive, using-alias, global-using, implicit-usings, entry-point, main-method, command-line-argument, exit-code
- **Misconception ids:** m06-l01-class-declaration-creates-object, m06-l02-readonly-object-immutable, m06-l03-private-per-object, m06-l04-property-is-field, m06-l05-initializer-before-constructor, m06-l06-init-settable-later, m06-l07-primary-parameter-is-property, m06-l08-static-means-unchangeable, m06-l09-using-adds-library, m06-l10-top-level-has-no-main
- **Open forward references:** none. Projects, assemblies and the project file are taught in `m14-l01`/`l02`, attributes in `m14-l06`.
- **SecLog end state:** `website/examples/m06/l10/seclog-classes-solution.cs` – the M5 end state plus: `LogEvent` (events from the sample log, `Describe()`) and `Incident` (failed logins of one user, validated `Status`, `required Source`, static `Count`). Both live in the namespace `SecLog.Model` at the end of the file. Chain: `m05/l11` → `m06/l01` → … → `m06/l10`. M6 milestone reached.
- **Notes for later modules:**
  - New top-level blocks go **before** `return 0;` (since `m06-l10`).
  - M6 rejects invalid values without exceptions (`Add` returns `bool`, `Status` ignores bad values); M7 may change this.

## M7 Exceptions

- **Lessons:**
  - `m07-l01` Exceptions abfangen mit try und catch – `try`/`catch` handles an exception; code after the error in the `try` block is skipped.
  - `m07-l02` Mehrere catch-Klauseln und Ausnahmefilter – catch order (specific first), `when` filter, propagation.
  - `m07-l03` Stack Traces lesen – read a stack trace; runtime vs. compile vs. logic errors (no project step on purpose).
  - `m07-l04` Aufräumen mit finally – `finally` runs with and without an exception.
  - `m07-l05` Exceptions auslösen mit throw – `throw`, `throw;` vs. `throw ex;`, throw expression, guard clauses and throw helpers.
  - `m07-l06` Eigene Exceptions und Geschäftsregeln – own exception class, `InnerException`, business rules in one place.
  - `m07-l07` Exception oder nicht? – exception vs. Try pattern vs. return value; when to catch.
  - `m07-l08` Ressourcen freigeben: using und IDisposable – `using` statement and declaration, `Dispose`, disposal order.
  - `m07-l09` Dateien lesen und schreiben – `System.IO` (`File`, `Path`, streams), `IOException` family.
- **Constructs taught:** `try`, `catch`, `catch (T ex)`, `Message`, common exception types (`m07-l01`), catch order, `when` (`m07-l02`), stack trace (`m07-l03`), `finally` (`m07-l04`), `throw`, `throw;`, throw expression with `??`, `ArgumentNullException.ThrowIfNull` and other throw helpers (`m07-l05`), custom class `: Exception` with `base(…)` (used, inheritance marked), `InnerException` (`m07-l06`), Try pattern `bool TryX(…, out T)` (`m07-l07`), `using (…) { }`, `using T x = …;`, `IDisposable`, `Dispose()` (`m07-l08`), `File.*`, `Path.*`, `StreamReader`, `StreamWriter`, `Directory.CreateTempSubdirectory`, `FileNotFoundException`, `IOException` (`m07-l09`). Finalizers and the dispose pattern: deep dive only (`m07-l08`).
- **Glossary terms:** see the `"lesson": "m07-l…"` fields: try-statement, catch-clause, throw-exception, exception-type, exception-filter, exception-propagation, stack-trace, stack-frame, logic-error, unhandled-exception, finally-block, throw-statement, throw-expression, rethrow, guard-clause, throw-helper, custom-exception, inner-exception, business-rule, try-pattern, swallowing-exceptions, resource, dispose, using-statement, using-declaration, finalizer, file-path, stream, text-encoding, io-exception
- **Misconception ids:** m07-l01-resume-after-error, m07-l02-catch-order-irrelevant, m07-l03-first-line-is-the-bug, m07-l04-finally-only-without-exception, m07-l05-throw-ex-keeps-stack-trace, m07-l06-own-exception-for-every-error, m07-l07-catch-exception-everywhere-is-safe, m07-l08-dispose-frees-memory, m07-l09-writealltext-appends
- **Open forward references:** none (inheritance, `base` and interfaces are taught in M8).
- **SecLog end state:** `website/examples/m07/l09/seclog-exceptions-solution.cs` – the M6 end state plus: `InvalidLogLineException` (line number, `InnerException`), `ParseLine` (throws) and `TryParseLine` (Try pattern), `Incident.Status` throws `ArgumentException` for unknown values, and the sample log is written to a temp file and read with `StreamReader` in `using`; bad lines are reported, not fatal. Chain: `m06/l10` → `m07/l01` → `l02` → `l04` → … → `l09` (`l03` has no step). M7 milestone reached.
- **Notes for later modules:**
  - `Incident.Status` throws now (M6 ignored bad values); `ParseLine` throws, `TryParseLine` returns `false`.
  - File examples create a temp directory, write every file they read, delete it at the end and never print a full path (`.claude/rules/examples.md`).
  - Exceptions in async code are not covered → M13.

## M8 OOP II

- **Lessons:**
  - `m08-l01` Vererbung und Basisklassen – `class D : B`, inherited members, `protected`, `base(…)` constructor call; constructors are not inherited.
  - `m08-l02` Virtuelle Methoden, override und Verdecken – `virtual`/`override`, polymorphism, `new` hiding, `base.M()`.
  - `m08-l03` Abstrakte Klassen und Polymorphie – `abstract` class and members; no object of an abstract class.
  - `m08-l04` Versiegelte Klassen und Member – `sealed` class, `sealed override`, CA1852; sealed is not immutable.
  - `m08-l05` Interfaces – `interface`, implementation, explicit implementation, default interface members (C# 8), composition vs. inheritance.
  - `m08-l06` Typprüfungen und Casts – `is`, `is T x`, `as`, cast, `InvalidCastException`, boxing named, user-defined conversions (short).
  - `m08-l07` Enums – `enum`, underlying type, `[Flags]`, `Enum.Parse`/`TryParse`; any underlying value is valid.
  - `m08-l08` Structs – value semantics, `readonly struct`, `readonly` members, `default`, boxing, no inheritance.
  - `m08-l09` Gleichheit von Objekten – `Equals`/`GetHashCode` contract, `IEquatable<T>`, `operator ==`/`!=`.
  - `m08-l10` Records – `record`, positional record, `record struct`, `readonly record struct`, generated members.
  - `m08-l11` Objekte vergleichen und sortieren – `IComparable<T>`, `IComparer<T>`, `List<T>.Sort`; order vs. equality.
- **Constructs taught:** `: Base`, `protected`, `base(…)` (`m08-l01`), `virtual`, `override`, `new` (hiding), `base.M()` (`m08-l02`), `abstract` (`m08-l03`), `sealed`, `sealed override` (`m08-l04`), `interface`, explicit interface implementation, default interface members (`m08-l05`), `is`, `is T x`, `as`, explicit cast, `implicit operator`/`explicit operator` (`m08-l06`), `enum`, `[Flags]`, `Enum.Parse`, `Enum.TryParse` (`m08-l07`), `struct`, `readonly struct`, `readonly` member, `default` (`m08-l08`), `Equals`, `GetHashCode`, `IEquatable<T>`, `operator ==`/`!=` (`m08-l09`), `record`, `record struct`, `readonly record struct` (`m08-l10`), `IComparable<T>`, `CompareTo`, `IComparer<T>`, `Compare`, `Sort` (`m08-l11`).
- **Glossary terms:** see the `"lesson": "m08-l…"` fields: inheritance, base-class, derived-class, protected-access, base-constructor-call, virtual-member, override, polymorphism, member-hiding, base-access, abstract-class, abstract-member, sealed-class, sealed-member, code-analysis-rule, interface, interface-implementation, explicit-interface-implementation, default-interface-member, composition, type-test, as-operator, reference-conversion, declaration-pattern, enum, enum-member, underlying-type, flags-enum, struct, readonly-struct, readonly-member, equality-contract, hash-code, operator-overloading, record, positional-record, record-struct, compiler-generated-member, comparable, comparer, sort-order
- **Misconception ids:** m08-l01-constructors-are-inherited, m08-l02-new-overrides-method, m08-l03-abstract-class-only-abstract-members, m08-l04-sealed-means-immutable, m08-l05-matching-methods-implement-interface, m08-l06-cast-changes-object, m08-l07-enum-only-named-values, m08-l08-struct-copy-changes-original, m08-l09-equals-without-gethashcode, m08-l10-record-always-immutable, m08-l11-sort-knows-order
- **Open forward references:** none. Attributes are taught in `m14-l06`, assemblies in `m14-l02`.
- **SecLog end state:** `website/examples/m08/l11/seclog-oop-solution.cs` – the M7 end state plus: `IDetectionRule`, abstract `DetectionRule`, sealed `FailedLoginRule`/`WatchListRule`/`StatusRule`, `Detector`, enums `EventType`/`Severity`, `readonly struct TimeWindow`, `sealed record SecurityEvent`, `LogEvent` with value equality, `IncidentComparer : IComparer<Incident>`. Chain: `m07/l09` → `m08/l01` → … → `m08/l11`. M8 milestone reached.
- **Notes for later modules:**
  - `LogEvent` keeps its string `EventType`; `SecurityEvent` is the record form. `LogEvent` has value equality since `m08-l09`.
  - `IDetectionRule` and `Detector` are the place for new rules.
  - `Sort` is not stable: outputs must not depend on the order of equal elements.

## M9 Generics

- **Lessons:**
  - `m09-l01` Generische Methoden – `Method<T>`, type parameter vs. type argument, type inference, explicit type arguments; no operators on an unconstrained `T`.
  - `m09-l02` Generische Klassen und konstruierte Typen – `class`/`struct`/`record` with `<T>`, open vs. closed and constructed types, static fields per constructed type.
  - `m09-l03` Einschränkungen für Typparameter – `where` with `class`, `struct`, `notnull`, base class, interface, `new()`; `unmanaged` named only.
  - `m09-l04` Standardwerte und Nullable bei Typparametern – `default(T)`, `default`, `T?` with and without constraint, `out T?` in Try methods.
  - `m09-l05` Generische Sammlungen verstehen – `List<T>`/`Dictionary<TKey,TValue>` as generic classes, `IEnumerable<T>` … `IList<T>`, no boxing in `List<int>`.
  - `m09-l06` Generische Interfaces, Delegates und Varianz – generic interface, `delegate` declaration, `Func`/`Action`/`Predicate` (read only), invariance vs. covariance, `in`/`out` (deepening).
- **Constructs taught:** `<T>` on methods and local functions, explicit type arguments (`m09-l01`), generic class/struct/record, constructed types (`m09-l02`), `where` with `class`/`struct`/`notnull`/base class/interface/`new()` (`m09-l03`), `default(T)`, `default`, `T?`, `out T?` (`m09-l04`), `IEnumerable<T>`, `ICollection<T>`, `IReadOnlyList<T>`, `IList<T>` (`m09-l05`), generic interface, `delegate` declaration, `Func`, `Action`, `Predicate`, `in`/`out` (`m09-l06`).
- **Glossary terms:** see the `"lesson": "m09-l…"` fields: generics, type-parameter, generic-method, generic-type, constructed-type, open-type, closed-type, type-parameter-constraint, constructor-constraint, default-value-expression, default-literal, non-generic-collection, enumerable, generic-interface, delegate, generic-delegate, variance, covariance, contravariance, invariance
- **Misconception ids:** m09-l01-type-inferred-from-return-type, m09-l02-constructed-types-share-statics, m09-l03-unconstrained-t-has-all-members, m09-l04-default-t-is-null, m09-l05-generics-box-value-types, m09-l06-list-object-accepts-list-string
- **Open forward references:** none that M14 closes. Nullable analysis attributes (`m09-l04`) are not taught in `m14-l06`; they stay a reference by name.
- **SecLog end state:** `website/examples/m09/l06/seclog-generics-solution.cs` – the M8 end state plus: `Store<T> : IStore<T>` (`Add`, `Get`, `GetOrDefault`, `TryGet`, `Items`, `Count`), `Counter<TKey>` (`Add`, `CountOf`, `SortedKeys`), generic `PrintEach<T>(title, IEnumerable<T>)`. Stores for events, incidents and rules; counters for users and IPs. Chain: `m08/l11` → `m09/l01` → … → `m09/l06`. M9 milestone reached.
- **Notes for later modules:**
  - Delegates are introduced minimally in `m09-l06` (created from named methods); `m10-l01` to `m10-l08` teach them in full.
  - `Counter<TKey>` and `Store<T>`/`IStore<T>` are the reusable helpers.
  - Generic math and static abstract interface members are not covered.

## M10 Delegates, Lambdas, Events

- **Lessons:**
  - `m10-l01` Delegates und Methodengruppen – delegate type, method group, method group conversion, `Invoke`, `?.Invoke`, compatibility.
  - `m10-l02` Func und Action: Verhalten als Parameter – `Func`, `Action`, `Predicate<T>`, `Comparison<T>`, callback, `List<T>` methods with delegates.
  - `m10-l03` Lambda-Ausdrücke – `=>`, expression and block body, runs when called, `Comparer<T>.Create`.
  - `m10-l04` Lambdas im Detail – natural type, `var` with a lambda, explicit return type, discard parameters, optional and `params` parameters, modifiers on simple parameters.
  - `m10-l05` Closures: erfasste Variablen – captured variables and their lifetime, `for` vs. `foreach` capture, `static` lambda.
  - `m10-l06` Multicast-Delegates – `+=`/`-=` on delegates, invocation list order, return value of the last target, `GetInvocationList`.
  - `m10-l07` Events – `event` vs. public delegate field, field-like event, `add`/`remove` accessors, `?.Invoke`, publisher and subscriber.
  - `m10-l08` Das Standard-Event-Muster – `EventHandler<TEventArgs>`, `EventArgs`, `sender`, `On…` method, unsubscribing.
- **Constructs taught:** method group conversion, `Invoke`, `?.Invoke` (`m10-l01`), `Func`, `Action`, `Predicate<T>`, `Comparison<T>` as parameters (`m10-l02`), lambda with expression or block body, `Comparer<T>.Create` (`m10-l03`), natural type, explicit return type, discard parameters `_`, optional and `params` lambda parameters (C# 12), modifiers on simple parameters (C# 14) (`m10-l04`), captured variables, `static` lambda (`m10-l05`), `+=`/`-=` on delegates, `GetInvocationList` (`m10-l06`), `event`, `add`/`remove` accessors (`m10-l07`), `EventHandler<TEventArgs>`, `EventArgs`, `On…` method (`m10-l08`).
- **Glossary terms:** see the `"lesson": "m10-l…"` fields: method-group, method-group-conversion, delegate-invocation, callback, func-delegate, action-delegate, predicate-delegate, lambda-expression, anonymous-function, expression-lambda, statement-lambda, anonymous-function-conversion, natural-type, discard-parameter, closure, captured-variable, static-anonymous-function, multicast-delegate, invocation-list, delegate-combination, event, field-like-event, event-accessor, publisher, subscriber, event-args, event-handler, standard-event-pattern
- **Misconception ids:** m10-l01-method-group-calls-method, m10-l02-func-last-type-is-parameter, m10-l03-lambda-runs-when-defined, m10-l04-lambda-has-no-type, m10-l05-lambda-captures-value, m10-l06-multicast-returns-all-results, m10-l07-event-raised-from-outside, m10-l08-subscribers-removed-automatically
- **Open forward references:**
  - Attributes on lambdas (not taught in `m14-l06`), expression trees are taught in `m16-l05` (closed)
- **SecLog end state:** `website/examples/m10/l08/seclog-delegates-solution.cs` – the M9 end state plus: `delegate bool IncidentCheck(Incident)`, `FuncRule : IDetectionRule` (name plus `Func<Incident, bool>`), rules written as lambdas, `FailuresAtLeast(int)` returning a lambda (closure), alert chain with a multicast `Action`, `IncidentMonitor` with `event EventHandler<IncidentFoundEventArgs>? IncidentFound`, `IncidentFoundEventArgs : EventArgs`. Chain: `m09/l06` → `m10/l01` → … → `m10/l08`. M10 milestone reached.
- **Notes for later modules:**
  - `FuncRule` is the place for rules written as lambdas.
  - `IncidentMonitor.IncidentFound` follows the standard event pattern; observers must unsubscribe with `-=`.
  - Lambdas are used with `List<T>` methods and, since M11, with LINQ operators.

## M11 LINQ

- **Lessons:**
  - `m11-l01` Erweiterungsmethoden – `static` method with `this` first parameter in a static class, instance method wins, namespace must be visible.
  - `m11-l02` Erweiterungsmember: Eigenschaften und statische Member – `extension(…)` blocks, extension properties and static members (C# 14), no new data in the object; deep dive: extension indexer (C# 15, needs a named receiver).
  - `m11-l03` LINQ-Grundlagen: filtern, projizieren, sortieren – `Where`, `Select`, `OrderBy`/`ThenBy`, `Take`/`Skip`, operator families, source stays unchanged.
  - `m11-l04` Iteratoren: eigene Folgen mit yield – `yield return`, `yield break`, iterator block, lazy run, endless sequences, restrictions.
  - `m11-l05` Verzögerte Ausführung – deferred vs. immediate operators, each pass restarts the query, multiple enumeration.
  - `m11-l06` Anonyme Typen in Projektionen – `new { … }`, value equality, read-only, vs. tuple and record.
  - `m11-l07` Gruppieren und Aggregieren – `GroupBy`, `Sum`/`Min`/`Max`/`Average`, `MinBy`/`MaxBy`, `Aggregate`, empty sequences, top N, `CountBy`/`AggregateBy` (.NET 9).
  - `m11-l08` Element-Operatoren und Quantoren – `First`/`Single`/`Last`/`ElementAt` and `…OrDefault`, `Any`/`All`/`Contains`.
  - `m11-l09` Joins und Mengenoperationen – `Join`, `GroupJoin`, `Distinct`/`DistinctBy`, `Union`, `Intersect`, `Except`, `Concat`; deep dive: `FullJoin`, tuple `Join` (.NET 11), `LeftJoin`/`RightJoin` (.NET 10).
  - `m11-l10` Abfragesyntax – query expressions (`from`, `where`, `orderby`, `select`, `group … by`, `join`, `let`, `into`), translation into method calls, `SequenceEqual`.
- **Constructs taught:** extension method with `this` (`m11-l01`), `extension(…)` block, extension property, static extension member (`m11-l02`), `Where`, `Select`, `OrderBy`, `OrderByDescending`, `ThenBy`, `Take`, `Skip`, `ToList`, `ToArray` (`m11-l03`), `yield return`, `yield break`, iterator method (`m11-l04`), `Count()`, `ToDictionary`, deferred vs. immediate (`m11-l05`), `new { … }` anonymous object (`m11-l06`), `GroupBy`, `IGrouping<TKey, TElement>`, `Sum`, `Min`, `Max`, `Average`, `MinBy`, `MaxBy`, `Aggregate`, `CountBy`, `AggregateBy` (`m11-l07`), `First`, `Single`, `Last`, `ElementAt`, `…OrDefault`, `Any`, `All`, `Contains` (`m11-l08`), `Join`, `GroupJoin`, `Distinct`, `DistinctBy`, `Union`, `Intersect`, `Except`, `Concat` (`m11-l09`), query expression clauses, `SequenceEqual` (`m11-l10`).
- **Glossary terms:** see the `"lesson": "m11-l…"` fields: extension-method, extension-member, extension-block, linq, method-syntax, query-operator, key-selector, iterator, iterator-block, yield-statement, deferred-execution, immediate-execution, multiple-enumeration, anonymous-type, projection, grouping, aggregate-operator, element-operator, quantifier, join, query-expression, query-syntax
- **Misconception ids:** m11-l01-extension-beats-instance-method, m11-l02-extension-property-stores-data, m11-l03-where-changes-source, m11-l04-yield-return-ends-method, m11-l05-query-runs-when-defined, m11-l05-query-result-is-copy, m11-l06-anonymous-type-is-writable, m11-l07-average-of-empty-is-zero, m11-l08-first-returns-null, m11-l09-union-keeps-duplicates, m11-l10-query-syntax-differs
- **Open forward references:** none. All `<Forward>` notes of M11 point to lessons inside M11. `IAsyncEnumerable<T>` and PLINQ are not marked in a lesson and not taught. `IQueryable<T>` and expression trees are taught in `m16-l05`.
- **SecLog end state:** `website/examples/m11/l10/seclog-linq-solution.cs` – the M10 end state plus: `LogEventExtensions` (`IsFailure()`, `IsFrom(user)`), `IncidentExtensions` (extension blocks with properties and a static member), `LinesOfUser` (iterator), failures per hour, top IP addresses, `IsPossiblePhishing` message rating (`reportedMessages`, `signalWords`), user set comparison, query and method syntax side by side. Chain: `m10/l08` → `m11/l01` → … → `m11/l10`. M11 milestone reached.
- **Notes for later modules:**
  - `IsFailure()` and `IsFrom(user)` are the extension methods for log events; new log-event helpers belong in `LogEventExtensions`.
  - `reportedMessages` and `signalWords` hold the message rating data.
  - `with` on anonymous types is not covered.

## M12 Pattern Matching

- **Lessons:**
  - `m12-l01` Typmuster, Deklarationsmuster und Nulltests – `is`, type and declaration pattern, `is null`/`is not null`, a type pattern never matches `null`.
  - `m12-l02` Relationale und logische Muster – `<`, `>=` …, `and`/`or`/`not`, parentheses, precedence (`not` binds tighter than `and`, `and` tighter than `or`).
  - `m12-l03` Eigenschaftsmuster – `{ Name: pattern }`, `{ }`, nested and extended property patterns (`A.B: …`).
  - `m12-l04` Dekonstruktion und Positionsmuster – `Deconstruct` with `out` parameters, `var (a, b) = obj;`, positional pattern, `var` pattern, discards.
  - `m12-l05` Listenmuster und Slice-Muster – `[p1, p2]`, length must match, `..` and `.. var rest`.
  - `m12-l06` switch-Ausdrücke im Detail – first match wins, `when`, subsumption (CS8510), exhaustiveness (CS8509, CS8524), `SwitchExpressionException`, switch over a tuple; the type of a switch expression (§12.12: best common type, no own type otherwise).
  - `m12-l07` Nicht-destruktive Änderung mit `with` – copy with changed properties for records, structs and anonymous types; shallow copy.
  - `m12-l08` Union-Typen – `union Name(A, B)` (C# 15), case types, implicit conversion, exhaustive `switch`, `default` union without value.
  - `m12-l09` Geschlossene Hierarchien – `closed` (C# 15): implicitly abstract, direct subtypes only in the same assembly, exhaustive `switch`; not `sealed`; union vs. closed hierarchy.
  - `m12-l10` Muster oder Polymorphie? – virtual methods (easy new type) vs. `switch` over a closed hierarchy (easy new operation).
- **Constructs taught:** `is` with patterns, type pattern, declaration pattern, constant pattern `null`, `is null`, `is not null` (`m12-l01`), relational patterns, `and`, `or`, `not`, parenthesized patterns (`m12-l02`), property pattern `{ … }`, `{ }`, extended property pattern (`m12-l03`), `Deconstruct`, `var (a, b) = obj;`, positional pattern, `var` pattern (`m12-l04`), list pattern, slice pattern `..` (`m12-l05`), `when`, subsumption, exhaustiveness, `SwitchExpressionException`, `switch` over a tuple (`m12-l06`), `with` (`m12-l07`), `union` (`m12-l08`), `closed` (`m12-l09`). The discard pattern `_` and the switch expression itself are older (M2).
- **Glossary terms:** type-pattern, is-pattern-expression, logical-pattern, parenthesized-pattern, property-pattern, extended-property-pattern, positional-pattern, deconstruct-method, var-pattern, list-pattern, slice-pattern, subsumption, with-expression, nondestructive-mutation, shallow-copy, union-type, case-type, closed-hierarchy, closed-modifier. `closed-type` (M9) is a separate entry.
- **Misconception ids:** m12-l01-type-pattern-matches-null, m12-l02-not-applies-to-whole-pattern, m12-l03-empty-property-pattern-matches-anything, m12-l04-positional-pattern-matches-by-name, m12-l05-list-pattern-matches-prefix, m12-l06-switch-arm-order-irrelevant, m12-l07-with-changes-original, m12-l08-case-types-inherit-from-union, m12-l09-closed-means-sealed, m12-l10-patterns-replace-polymorphism
- **Open forward references:** none. The only `<Forward>` note of M12 (`not`, in `m12-l01`) points to `m12-l02`. The notes of `m06-l06`, `m08-l06` and `m08-l10` that named M12 are closed by `m12-l07` and `m12-l01`–`l06`. Assemblies are used in `m12-l09` without a mark and are taught in `m14-l02`.
- **SecLog end state:** `website/examples/m12/l10/seclog-patterns-solution.cs` – the M11 end state plus: `ParseWithPatterns` (list pattern with `or`, `and` and `var` on a split log line), `ActionFor` (tuple switch with relational patterns and `when`), `IncidentState` record updated with `with` (open → investigating → closed), `LineError` and `union ParseResult(SecurityEvent, LineError)` with `Parse` and `Describe`, `closed record IncidentStatus` with `OpenStatus`, `InvestigatingStatus`, `ResolvedStatus`. Chain: `m11/l10` → `m12/l01` → … → `m12/l10`. M12 milestone reached.
- **Notes for later modules:**
  - `Parse` returns a `ParseResult` (pattern-based, no exception); `ParseLine` (M7) is the exception-based parser.
  - `IncidentState` is the immutable snapshot of an `Incident`; the mutable `Incident` class stays.
  - `union` and `closed` need C# 15 / .NET 11; examples run in the playground and CI with the .NET 11 SDK.

## M13 async/await und Nebenläufigkeit

- **Lessons:**
  - `m13-l01` Asynchrone Methoden mit async und await – `Task`/`Task<T>`, `async`, `await`; `async` does not start a thread.
  - `m13-l02` Wie eine async-Methode abläuft – runs synchronously until the first incomplete `await`, the thread is released while waiting, return types, awaitable pattern, Runtime Async and `ValueTask` by name.
  - `m13-l03` Ausnahmen in asynchronem Code – the exception is stored in the task and rethrown at `await`; unobserved exceptions.
  - `m13-l04` Auf mehrere Tasks warten – sequential vs. concurrent awaits, `Task.WhenAll`, `Task.WhenAny`, `WaitAsync` timeout.
  - `m13-l05` Abbrechen mit CancellationToken – `CancellationTokenSource`, token, cooperative cancellation, `OperationCanceledException`.
  - `m13-l06` Asynchrone Streams – `IAsyncEnumerable<T>`, `await foreach`, `async` iterator with `yield return`.
  - `m13-l07` Asynchrones Freigeben mit await using – `IAsyncDisposable`, `DisposeAsync`, `await using`.
  - `m13-l08` Stolperfallen bei async – `async void` (event handlers only), blocking `.Result`/`.Wait()`, sync-over-async, I/O-bound vs. CPU-bound, `ConfigureAwait` by name.
  - `m13-l09` Nebenläufigkeit, Parallelität, Asynchronität – three different ideas; process, thread, core; interleaving.
  - `m13-l10` Threads und der Thread-Pool – `Thread`, `Start`, `Join`, thread pool, `Task.Run` for CPU-bound work.
  - `m13-l11` Race Conditions – shared mutable state, `count++` is not atomic, lost update, check-then-act, passing runs prove nothing.
  - `m13-l12` Gegenseitiger Ausschluss mit lock – critical section, `lock`, `System.Threading.Lock`, private lock object, release on exception, no `await` in a lock.
  - `m13-l13` Deadlocks und andere Gefahren – circular waiting, lock ordering, timeouts, starvation and livelock by name.
  - `m13-l14` Atomare Operationen und Sichtbarkeit – `Interlocked`, memory model in plain words, `volatile` is no replacement for a lock.
  - `m13-l15` Strategien für Thread-Sicherheit – confinement, immutability, concurrent collections, static mutable state, static constructor runs once.
  - `m13-l16` Datenparallelität – `Parallel.For`/`ForEach`/`ForEachAsync`, PLINQ, overhead, serial part limits speedup, result order.
  - `m13-l17` Arbeiter koordinieren – `Channel` (bounded), producer/consumer, `SemaphoreSlim` with `WaitAsync`, cancel several workers.
- **Constructs taught:** `Task`, `Task<T>`, `async`, `await` (`m13-l01`), `ValueTask` by name (`m13-l02`), `Task.WhenAll`, `Task.WhenAny`, `WaitAsync` (`m13-l04`), `CancellationTokenSource`, `CancellationToken`, `OperationCanceledException` (`m13-l05`), `IAsyncEnumerable<T>`, `await foreach`, async iterator (`m13-l06`), `IAsyncDisposable`, `await using` (`m13-l07`), `async void`, `.Result`, `.Wait()` (`m13-l08`), `Thread`, `Start`, `Join`, `Task.Run` (`m13-l10`), `lock`, `System.Threading.Lock` (`m13-l12`), `Interlocked`, `volatile` (`m13-l14`), `ConcurrentDictionary` and concurrent collections (`m13-l15`), `Parallel.For`/`ForEach`/`ForEachAsync`, `AsParallel` (`m13-l16`), `Channel`, `SemaphoreSlim` (`m13-l17`).
- **Glossary terms:** task, asynchronous-programming, async-method, await-expression, continuation, awaitable, task-type, faulted-task, unobserved-exception, aggregate-exception, task-combinator, timeout, cancellation-token, cancellation-token-source, cooperative-cancellation, async-stream, async-iterator, asynchronous-foreach, async-disposable, asynchronous-using, async-void, sync-over-async, io-bound, cpu-bound, synchronization-context, concurrency, processor-core, scheduler, interleaving, thread-pool, work-item, race-condition, shared-state, read-modify-write, lost-update, check-then-act, non-determinism, mutual-exclusion, critical-section, lock-statement, lock-object, deadlock, lock-ordering, starvation, livelock, atomic-operation, memory-model, visibility, volatile-field, thread-safety, confinement, concurrent-collection, data-parallelism, parallel-loop, plinq, degree-of-parallelism, speedup, producer-consumer, channel, bounded-channel, semaphore
- **Misconception ids:** m13-l01-async-starts-new-thread, m13-l02-await-blocks-thread, m13-l03-async-exception-lost, m13-l04-sequential-awaits-run-together, m13-l05-cancel-stops-task-immediately, m13-l06-await-foreach-waits-for-all, m13-l07-using-calls-disposeasync, m13-l08-async-void-is-safe, m13-l09-async-is-multithreading, m13-l10-every-task-has-own-thread, m13-l11-increment-is-atomic, m13-l11-passing-runs-prove-no-race, m13-l12-lock-protects-unlocked-access, m13-l13-deadlock-throws-exception, m13-l14-volatile-makes-thread-safe, m13-l15-dotnet-types-are-thread-safe, m13-l16-more-threads-always-faster, m13-l17-unlimited-tasks-are-fastest
- **Open forward references:**
  - Attributes (`m13-l06`) are taught in `m14-l06`.
  - The M6 note (`async`/`await`) and the M10 note (asynchronous event handlers) are closed by `m13-l01`–`l08`.
- **SecLog end state:** `website/examples/m13/l17/seclog-async-solution.cs` – the M12 end state plus: reading several log sources asynchronously (`Task.WhenAll`, timeout, cancellation, async stream, `await using`), a lock-protected and an `Interlocked` counter, per-source failure counts with a thread-safe collection, parallel analysis, and many log files analyzed by two workers with a bounded `Channel` and a `ConcurrentDictionary` (`Total failures in files`). Chain: `m12/l10` → `m13/l01` → … → `m13/l17`; lessons without a step: `m13-l09`, `m13-l11`, `m13-l13`. M13 milestone reached.
- **Notes for later modules:**
  - The SecLog file uses threads and channels since part B and no longer runs in the browser; M14 moves it into a project.
  - Output of concurrent code is printed only after all workers are done, sorted by key, so it is the same on every run.
  - Racy examples without fixed output are `*.compile.cs` (compiled by CI, no output snapshot).

## W1 Wiederholung M1–M4

- **Lessons:**
  - `w01-l01` Code lesen und vorhersagen – mixed reading and tracing set for M1–M4 (quiz ids `w01-l01-q1` … `w01-l01-q28`).
  - `w01-l02` Code ergänzen und schreiben – mixed writing set and final set for M1–M4 (quiz ids `w01-l02-q1` … `w01-l02-q24`).

## W2 Wiederholung M5–M8

- **Lessons:**
  - `w02-l01` Sammlungen und Objekte: Code lesen – mixed reading and tracing set for M5–M8 (quiz ids `w02-l01-q1` … `w02-l01-q26`).
  - `w02-l02` Sammlungen und Objekte: Code schreiben – mixed writing set and final set for M5–M8 (quiz ids `w02-l02-q1` … `w02-l02-q36`).

## W3 Wiederholung M9–M11

- **Lessons:**
  - `w03-l01` Generics, Delegates und LINQ: Code lesen – mixed reading and tracing set for M9–M11 (quiz ids `w03-l01-q1` … `w03-l01-q22`).
  - `w03-l02` Generics, Delegates und LINQ: Code schreiben – mixed writing set and final set for M9–M11 (quiz ids `w03-l02-q1` … `w03-l02-q24`).

## W4 Wiederholung M12–M14

- **Lessons:**
  - `w04-l01` Muster, async und Tests: Code lesen – mixed reading and tracing set for M12–M14 (quiz ids `w04-l01-q1` … `w04-l01-q20`).
  - `w04-l02` Muster, async und Tests: Code schreiben – mixed writing set and final set for M12–M14 (quiz ids `w04-l02-q1` … `w04-l02-q25`).

## M14 Testen

- **Lessons:**
  - `m14-l01` Vom Playground zum Projekt – SDK, `dotnet` CLI, file-based apps (`#:` directives, `#:include`), project file, `#nullable`.
  - `m14-l02` Solutions, Projektverweise und NuGet-Pakete – solution, project reference, package reference, assembly, `internal`.
  - `m14-l03` Bauen und Ausführen – build vs. publish, Debug vs. Release, `#if`/`#define`, ways to start a program, roll-forward.
  - `m14-l04` Veröffentlichungsoptionen – framework-dependent, self-contained, RID, single-file, ReadyToRun, trimming, Native AOT, container.
  - `m14-l05` Einen Debugger benutzen – breakpoint, stepping, variables, call stack (tool-neutral).
  - `m14-l06` Attribute – positional/named parameters, targets, `[Obsolete]`, `[Conditional]`, caller info, own attribute class.
  - `m14-l07` Unit-Tests mit xUnit – `[Fact]`, `Assert`, Arrange-Act-Assert, naming, `dotnet test`, xUnit v3, VSTest vs. MTP.
  - `m14-l08` Datengetriebene Tests mit [Theory] – `[Theory]`, `[InlineData]`, `[MemberData]` with `nameof(…)` (glossary id `nameof-operator`), boundary values.
  - `m14-l09` Testbarer Code – pure methods, input as parameters, `LogParser`, code coverage.
  - `m14-l10` Test-Doubles – dependency, stub, spy, fake, mock (terms), hand-written doubles.
  - `m14-l11` Zeitabhängigen Code testen – `TimeProvider`, `FakeTimeProvider`, boundary of a time window.
  - `m14-l12` Exceptions und asynchronen Code testen – `Assert.Throws`, `ThrowsAny`, `async Task` tests, `ThrowsAsync`, cancellation token of the test.
- **Constructs taught:** `#:sdk`/`#:package`/`#:include` (`m14-l01`), `#nullable` (`m14-l01`), `<ProjectReference>`, `<PackageReference>` (`m14-l02`), `#if`/`#define`/`#endif` (`m14-l03`), `[Obsolete]`, `[Conditional]`, `[CallerMemberName]` and the other caller info attributes, `[AttributeUsage]`, own `Attribute` classes (`m14-l06`), `[Fact]`, `Assert.Equal`/`True`/`False`/`Null`/`NotNull`/`Contains`/`Empty` (`m14-l07`), `[Theory]`, `[InlineData]`, `[MemberData]` (`m14-l08`), `TimeProvider`, `GetUtcNow`, `FakeTimeProvider`, `Advance` (`m14-l11`), `Assert.Throws<T>`, `Assert.ThrowsAny<T>`, `Assert.ThrowsAsync<T>`, `TestContext.Current.CancellationToken` (`m14-l12`).
- **Glossary terms:** dotnet-cli, file-based-app, project-file, target-framework, preprocessing-directive, solution, project-reference, nuget-package, build-configuration, conditional-compilation-symbol, publish, apphost, roll-forward, framework-dependent-deployment, self-contained-deployment, runtime-identifier, single-file-deployment, trimming, container-image, debugger, breakpoint, stepping, attribute, attribute-class, attribute-target, obsolete-attribute, conditional-attribute, caller-info-attribute, unit-test, test-framework, test-platform, test-project, assertion, arrange-act-assert, data-driven-test, theory, testable-code, pure-method, dependency, code-coverage, test-double, stub, fake, mock, spy, time-provider, fake-time-provider, exception-assertion, async-test
- **Misconception ids:** m14-l01-file-based-is-scripting-dialect, m14-l01-project-file-lists-sources, m14-l02-project-reference-copies-source, m14-l02-internal-hides-from-classes, m14-l03-debug-build-for-production, m14-l04-self-contained-auto-patched, m14-l04-native-aot-every-library, m14-l05-breakpoint-changes-program, m14-l05-writeline-always-enough, m14-l06-attribute-runs-code, m14-l06-conditional-arguments-evaluated, m14-l07-never-failing-test-is-good, m14-l08-failing-row-stops-theory, m14-l09-full-coverage-no-bugs, m14-l10-mocking-library-required, m14-l11-test-must-wait-window, m14-l11-fake-time-provider-changes-system-clock, m14-l12-throws-accepts-derived-type, m14-l12-async-void-test-is-ok
- **Open forward references:** none. M14 closes the notes "Attributes → M14" of earlier modules. The `<Forward>` notes inside M14 point to `m14-l05` (debugger) and `m06` (`static class`).
- **SecLog end state:** `website/examples/_ci/seclog-m14-l12/` – a solution `SecLog.slnx` with `src/SecLog.Core` (model, `LogParser`, `LogSourceReader`, `IncidentActivity`), `src/SecLog.Cli` (`Program.cs`, `FixedTimeProvider`) and `tests/SecLog.Tests` (xUnit v3 tests for rules, time window, parser, detector with `IncidentSpy`/`StubRule`, time, exceptions and async reading). `expected.out.txt` is the M13 program output followed by the sorted test results of `tools/run-tests.sh`. Chain: `m13/l17` → `seclog-m14-l01` → `l02` → `l03` → `l04` → `l06` → … → `l12`; lessons without a step: `m14-l05`. M14 milestone reached.
- **Notes for later modules:**
  - SecLog is a project folder now (`_ci/seclog-m14-lNN/`, one per lesson with a step); later modules continue from `seclog-m14-l12/` and add their code to `SecLog.Core`/`SecLog.Cli`. Each folder has `run.sh` and `expected.out.txt`.
  - `tools/run-tests.sh [--allow-failures] <csproj|slnx>` prints stable, sorted test results (MTP); test output in lessons comes only from it.
  - Nullable analysis attributes and attributes on lambdas are not taught; mark them with `<Forward>` if a lesson uses them.

## M15 Dependency Injection und Hosting

- **Lessons:**
  - `m15-l01` Abhängigkeiten über Interfaces – dependency, constructor injection, composition root, inversion of control.
  - `m15-l02` Der DI-Container – `ServiceCollection`, `ServiceProvider`, `GetService`/`GetRequiredService`, `TryAdd`, `IEnumerable<T>`, keyed services (`<Since dotnet="8" />`).
  - `m15-l03` Lebensdauern von Services – singleton, scoped, transient, `CreateScope`, disposal by the container.
  - `m15-l04` Lebensdauern richtig kombinieren – captive dependency, `ValidateScopes`, `ValidateOnBuild`, thread-safe singleton state.
  - `m15-l05` Logging mit ILogger – `ILogger<T>`, levels, category, filters, providers, `NullLogger`.
  - `m15-l06` Strukturiertes Logging – message templates, interpolation pitfall, `IsEnabled`, `BeginScope`, no secrets in logs.
  - `m15-l07` Konfiguration – `ConfigurationBuilder`, JSON, environment variables (`__`), command line, order, environments, user secrets.
  - `m15-l08` Das Options-Pattern – `Configure<T>`, `IOptions`, `IOptionsSnapshot`, `IOptionsMonitor`, data annotations, `Validate`, `ValidateOnStart`.
  - `m15-l09` Generic Host und Hintergrunddienste – `Host.CreateApplicationBuilder`, `IHostedService`, `BackgroundService`, `ExecuteAsync`, `stoppingToken`, graceful shutdown.
- **Constructs/APIs taught:** `AddSingleton`/`AddScoped`/`AddTransient`, `TryAddSingleton`, keyed services, `ValidateScopes`/`ValidateOnBuild`, `ILogger<T>` with `LogDebug`…`LogError`, `AddFilter`, `ConfigurationBuilder`, `GetSection`, `Configure<T>`, `ValidateDataAnnotations`, `ValidateOnStart`, `BackgroundService`, `IHostApplicationLifetime.StopApplication`.
- **Glossary terms:** dependency-injection, constructor-injection, composition-root, inversion-of-control, di-container, service-collection, service-provider, service-registration, keyed-service, service-lifetime, singleton-lifetime, scoped-lifetime, transient-lifetime, service-scope, captive-dependency, scope-validation, log-level, log-category, logging-provider, structured-logging, message-template, log-scope, configuration-provider, environment-variable, user-secrets, options-pattern, options-validation, generic-host, hosted-service, background-service, graceful-shutdown
- **Misconception ids:** m15-l01-di-needs-container, m15-l01-interface-no-benefit, m15-l02-getservice-throws, m15-l02-container-finds-types, m15-l03-transient-disposed-immediately, m15-l04-singleton-may-use-scoped, m15-l04-container-makes-singleton-thread-safe, m15-l05-debug-always-written, m15-l05-logging-equals-console-writeline, m15-l06-interpolation-equals-template, m15-l06-placeholder-names-match, m15-l07-json-always-wins, m15-l07-user-secrets-encrypted, m15-l08-options-shows-current-value, m15-l08-invalid-options-fail-at-start, m15-l09-exception-keeps-host-running
- **Open forward references:** `<Forward>` notes inside M15 point to `m15-l06`, `m15-l09` (closed within the module) and to M17 (web requests as scope; closed in M17 review #639: the note became a link to `m17-l09`).
- **SecLog end state:** `website/examples/_ci/seclog-m15-l09/` – the M14 solution plus: services created by a DI container with validated lifetimes, `ILogger` with message templates, thresholds from `appsettings.json` (section `Detection`, overridden by `Detection__*` environment variables in `run.sh`) bound to `DetectionOptions` and validated on start, and the generic host with a background service. Chain: `seclog-m14-l12` → `seclog-m15-l01` → … → `l09`. M15 milestone reached.
- **Notes for later modules:**
  - Runnable package examples: one `_ci/mXX-lYY-<slug>/` project with only `Program.cs`, playground usings and a synchronous console logger provider (`.claude/rules/examples.md`).
  - Reference projects: `_ci/di-logging/`, `_ci/config-hosting/`. Host output is stable with `ClearProviders()` and `StopApplication()`.
  - The `Detection` configuration section (`MaxFailures`, `WindowMinutes`) is SecLog's settings contract; read it through `IOptions<DetectionOptions>`.

## M16 EF Core

- **Lessons:**
  - `m16-l01` Datenbanken und der DbContext – relational database, table, primary key, `DbContext`, `DbSet<T>`, connection string, `EnsureCreated`.
  - `m16-l02` Das Modell konfigurieren – conventions, data annotations, fluent API (`OnModelCreating`), priority, composite key, index.
  - `m16-l03` Beziehungen zwischen Entitäten – foreign key, navigation properties, 1:n, n:m with skip navigations and join table.
  - `m16-l04` Von LINQ zu SQL – query translation, deferred execution against a database, query syntax is translated first, `ToQueryString`.
  - `m16-l05` IQueryable und IEnumerable – lambda as `Expression<Func<…>>` (data, not code), `IQueryable<T>`, `Queryable` vs. `Enumerable`, untranslatable methods, `AsEnumerable`.
  - `m16-l06` Verwandte Daten laden – `Include`, explicit loading, lazy loading by name only, N+1 problem, split query.
  - `m16-l07` Change Tracking und Speichern – entity states, `SaveChanges` as unit of work, `AsNoTracking`, `BeginTransaction`.
  - `m16-l08` Migrationen – `dotnet ef migrations add`, `Up`/`Down`, model snapshot, `Migrate` vs. `EnsureCreated`, design-time factory.
  - `m16-l09` Raw SQL sicher verwenden – `FromSql` (interpolated, parameterized), `FromSqlRaw`, SQL injection, `SqlQuery<T>`, `ExecuteSql`.
  - `m16-l10` Asynchrone Abfragen und Kontext-Lebensdauer – `ToListAsync`, `SaveChangesAsync`, cancellation token, scoped context, `IDbContextFactory<T>`, no parallel use of one context.
- **Constructs/APIs taught:** `DbContext`, `DbSet<T>`, `UseSqlite`, `Add`, `SaveChanges`, `EnsureCreated` (`m16-l01`), `OnModelCreating`, `HasKey`, `HasMaxLength`, `HasIndex`, `[Key]`, `[MaxLength]` (`m16-l02`), `HasOne`, foreign key property and navigations (`m16-l03`), `ToQueryString` (`m16-l04`), `Expression<Func<T, bool>>`, `IQueryable<T>`, `AsEnumerable` (`m16-l05`), `Include`, `Entry(…).Collection(…).Load()`, `AsSplitQuery` (`m16-l06`), `Entry(…).State`, `AsNoTracking`, `BeginTransaction` (`m16-l07`), `Migrate`, `IDesignTimeDbContextFactory<T>` (`m16-l08`), `FromSql`, `FromSqlRaw`, `SqlQuery<T>`, `ExecuteSql` (`m16-l09`), `ToListAsync`, `SaveChangesAsync`, `AddDbContext`, `AddDbContextFactory`, `IDbContextFactory<T>`, `CreateAsyncScope` (`m16-l10`).
- **Glossary terms:** relational-database, database-table, primary-key, sql, orm, database-provider, dbcontext, dbset, entity-type, connection-string, ef-core-model, ef-core-convention, data-annotation, fluent-api, composite-key, database-index, foreign-key, navigation-property, one-to-many-relationship, many-to-many-relationship, join-table, query-translation, expression-tree, iqueryable, query-provider, client-evaluation, eager-loading, explicit-loading, lazy-loading, n-plus-one-problem, split-query, change-tracking, entity-state, unit-of-work, database-transaction, no-tracking-query, migration, database-schema, model-snapshot, ef-core-tools, design-time-factory, raw-sql, sql-injection, sql-parameter, parameterized-query, async-query, dbcontext-factory
- **Misconception ids:** m16-l01-dbset-holds-all-rows, m16-l02-key-needs-attribute, m16-l02-annotation-beats-fluent-api, m16-l03-many-to-many-needs-join-class, m16-l04-query-loads-whole-table, m16-l05-tolist-at-end-changes-nothing, m16-l05-ef-translates-every-method, m16-l06-navigation-loaded-automatically, m16-l07-property-change-saved-immediately, m16-l07-no-tracking-changes-saved, m16-l08-ensurecreated-updates-schema, m16-l09-interpolated-sql-is-unsafe, m16-l09-raw-escapes-input, m16-l10-dbcontext-as-singleton, m16-l10-parallel-queries-one-context
- **Open forward references:** none. `<Forward>` notes point to M7 (`using`, earlier module) and to `m16-l04`/`m16-l05` (closed inside M16).
- **SecLog end state:** `website/examples/_ci/seclog-m16-l10/` – the M15 solution plus the project `src/SecLog.Data/` (`SecLogDbContext`, entities `StoredIncident`/`StoredEvent`, `IncidentFilters`, committed migrations), connection string `ConnectionStrings:SecLog` (`run.sh` uses a fresh temporary SQLite file), incidents and events stored and queried, parameterized search by user name, and the background service reading through a scoped context with async calls. Chain: `seclog-m15-l09` → `seclog-m16-l01` → … → `l10`. M16 milestone reached.
- **Notes for later modules:**
  - (Done in M17, `m17-l09`:) the web request is the scope of the context (`AddDbContext`, scoped); handlers use async calls and the request's cancellation token.
  - 8 placement questions in `de/m16.json`; `placementLessons` covers `m16-l02` and `m16-l04`.
  - Not taught (see "Deliberately not covered"): lazy loading, concurrency tokens, other providers, compiled models, inheritance mapping, owned types, EF Core 10/11 features.

## M17 ASP.NET Core Minimal APIs

- **Lessons:**
  - `m17-l01` Grundlagen von HTTP – client/server, methods, status code classes, headers, body, idempotency (no SecLog step).
  - `m17-l02` JSON mit System.Text.Json (▶) – `JsonSerializer`, `JsonSerializerDefaults.Web`, naming policy, missing vs. `null`, `RespectNullableAnnotations`.
  - `m17-l03` Routing und Handler – `WebApplication`, `MapGet`/`MapPost`/`MapPut`, route templates, constraints, `MapGroup`.
  - `m17-l04` Endpunkte mit Integrationstests prüfen – `WebApplicationFactory<Program>`, `CreateClient`, `ConfigureTestServices`, `IClassFixture`.
  - `m17-l05` Parameterbindung und Validierung – binding sources, `AddValidation`, data annotations.
  - `m17-l06` Statuscodes und typisierte Ergebnisse – `TypedResults`, `Results<T1, T2>`, `Created` with `Location`.
  - `m17-l07` Fehler als Problem Details – `AddProblemDetails`, `UseExceptionHandler`, `IExceptionHandler`, `UseStatusCodePages`.
  - `m17-l08` Die Middleware-Pipeline – `Use`, `Run`, `next`, order, short-circuit, before and after `next`.
  - `m17-l09` Services und Abbruch in Endpunkten – request scope, services as handler parameters, keyed services, `CancellationToken` of the request.
  - `m17-l10` Die API mit OpenAPI beschreiben – `AddOpenApi`, `MapOpenApi`, endpoint metadata (`Produces`), generated document.
  - `m17-l11` Wer darf den Endpunkt aufrufen? – authentication vs. authorization, bearer token, `RequireAuthorization`, policy with role, 401 vs. 403, test users.
  - `m17-l12` Eine ASP.NET Core-App betreiben – Kestrel, publish, process manager, reverse proxy, forwarded headers, environments, container idea.
- **Constructs/APIs taught:** `WebApplication.CreateBuilder`, `MapGet`/`MapPost`/`MapPut`/`MapGroup`, `WebApplicationFactory<T>`, `AddValidation`, `TypedResults`, `Results<…>`, `AddProblemDetails`, `UseExceptionHandler`, `IExceptionHandler`, `UseStatusCodePages`, `app.Use`/`app.Run`, `[FromKeyedServices]`, `AddOpenApi`/`MapOpenApi`, `AddAuthentication().AddJwtBearer()`, `AddAuthorizationBuilder().AddPolicy`, `UseForwardedHeaders`.
- **Glossary terms:** all entries of `de.json` with `"lesson": "m17-…"` (57 terms, from client-server and http to kestrel, reverse-proxy, forwarded-headers and hosting-environment).
- **Misconception ids:** m17-l01-put-and-post-are-same, m17-l01-4xx-means-server-broken, m17-l02-json-names-match-csharp, m17-l02-nullable-checked-on-read, m17-l03-route-order-decides, m17-l03-constraint-validates-input, m17-l04-integration-test-needs-running-server, m17-l04-test-uses-production-database, m17-l05-validation-runs-without-registration, m17-l05-body-from-query, m17-l06-null-means-not-found, m17-l06-200-for-everything, m17-l07-error-response-shows-exception, m17-l07-try-catch-in-every-handler, m17-l08-middleware-order-irrelevant, m17-l08-middleware-runs-only-before, m17-l09-scoped-lives-whole-app, m17-l09-cancellation-automatic, m17-l10-openapi-is-swagger-ui, m17-l10-document-written-by-hand, m17-l11-authentication-equals-authorization, m17-l11-401-and-403-same, m17-l12-needs-iis-or-nginx, m17-l12-development-settings-in-production
- **Open forward references:** none to later modules. Inside M17: `m17-l01` → `m17-l02`/`m17-l03`, `m17-l07` → `m17-l08`; `m17-l07` points to `m13-l02` (`ValueTask`).
- **SecLog end state:** `website/examples/_ci/seclog-m17-l12/` – the M16 solution plus the projects `src/SecLog.Api/` (Minimal API: group `/incidents` with `RequireAuthorization()`, `GET /`, `GET /{id:int}`, `PUT /{id:int}/status`; validation, typed results, problem details, OpenAPI, JWT bearer, policy `ChangeIncidentStatus` = role `responder`, forwarded headers) and `tests/SecLog.Api.Tests/` (integration tests with `WebApplicationFactory`, test users). Chain: `seclog-m16-l10` → `seclog-m17-l02` → … → `l12` (`m17-l01` has no step). M17 milestone reached.
- **Notes for M18:**
  - The API parts are ◻ code-review tasks ("Finde 3 Probleme in diesem Endpoint"); typical findings: missing `RequireAuthorization`, missing validation registration, missing `CancellationToken`, exception details in responses, `UseForwardedHeaders` order or trust settings.
  - 8 placement questions in `de/m17.json`; `placementLessons` covers `m17-l04`, `m17-l07`, `m17-l10`, `m17-l12`.
  - Reference project `_ci/minimal-api/` stays; runnable in the browser only `website/examples/m17/l02/`.

## M18 Abschlussprojekt

- **Lessons:**
  - `m18-l01` Code-Review mit einer Checkliste – code review, the 9-item review checklist (items 1–3 practised: nullability, empty `catch`, `using`), compiler warnings as first reviewer.
  - `m18-l02` Fachregeln im Kern (▶) – `SeverityRating`, relational patterns, boundary values, guard clause.
  - `m18-l03` Auswertungen mit LINQ im Kern (▶) – `LogAnalysis.FailuresPerHour`, `HourCount`, grouping by UTC hour, `DateTimeOffset`.
  - `m18-l04` Die Meldungsbewertung im Kern (▶) – `MessageRating` with input checks and a private copy of the word list.
  - `m18-l05` Datenbankcode prüfen: Welches SQL entsteht? (◻) – `ToQueryString` as review tool, parameters in SQL, findings for async, context lifetime, SQL injection, N+1.
  - `m18-l06` Endpunkte prüfen: Finde 3 Probleme (◻) – `EndpointDataSource`, endpoint metadata, `RequireAuthorization` rule test, problem details instead of exception text.
- **Constructs/APIs taught:** `EndpointDataSource`/`RouteEndpoint`, `IAuthorizeData` metadata, `ToQueryString` (review use, from `m16-l04`), `ArgumentNullException.ThrowIfNull`, `ArgumentOutOfRangeException.ThrowIfNegative`, `UtcDateTime`.
- **Glossary terms:** code-review, review-checklist, compiler-warning, boundary-value, message-rating, endpoint-data-source.
- **Misconception ids:** m18-l01-no-warnings-no-bugs, m18-l01-empty-catch-is-safe, m18-l02-relational-pattern-excludes-negative, m18-l02-output-check-is-test, m18-l03-hour-is-utc-hour, m18-l03-query-result-is-stored, m18-l04-non-nullable-never-null, m18-l04-rating-detects-phishing, m18-l05-same-result-same-sql, m18-l06-green-tests-secure-endpoint, m18-l06-one-finding-enough
- **Open forward references:** none (`grep -rn 'module="18"' website/docs` is empty).
- **SecLog end state:** `website/examples/_ci/seclog-m18-l06/` – the M17 solution plus the Core classes `SeverityRating`, `LogAnalysis`/`HourCount`, `MessageRating`, `IncidentFilters.Search` (one place, parameterized), the SQL tests (`IncidentQueryTests`) and the endpoint rule test (`EndpointRulesTests`: every `/incidents` endpoint requires authorization). Chain: `seclog-m17-l12` → `seclog-m18-l01` → … → `l06`. M18 milestone reached.
- **Notes for M19:**
  - The security lesson reviews made-up AI-written SecLog code and may reuse the checklist of `m18-l01`.
  - Runnable excerpts for l02–l04 live in `website/examples/m18/lYY/` (`core-*-task.cs`, `-solution.cs`), identical to the SecLog Core files except `namespace`/`using`.
  - 8 placement questions in `de/m18.json`; `placementLessons` not needed (every lesson has a question).

## M19 Programmieren mit KI

- **Lessons:** (all ▶, l04 with ◻ code blocks; every lesson has "Stand: 2026-11-23" and the fixed "kein Projektschritt" sentence)
  - `m19-l01` Realistische Erwartungen – forms of AI assistants (code completion, chat, agentic), how to read a study (RCT, confidence interval); Peng 2023, Paradis 2025 and METR 2025 together.
  - `m19-l02` Lernen vs. Abgeben – use AI to understand instead of handing off tasks; Shen & Tamkin 2026 (52 engineers, 26 per group).
  - `m19-l03` Verifizieren – read, predict, test, look up; outdated idioms and invented APIs; METR checking effort (9 %) is the study finding, the rest best practice.
  - `m19-l04` Sicherheit (◻) – typical vulnerabilities in AI code (SQL injection, missing authorization); Perry et al. 2023 (47 participants).
  - `m19-l05` Kontext geben – precise task, helper functions, check criteria, project instruction file; only "more careful prompts, fewer vulnerabilities" (Perry) is a study finding.
  - `m19-l06` Selbsteinschätzung prüfen – self-test "Kann ich das ohne KI erklären?"; Prather et al. 2024 (21 beginners).
  - `m19-l07` Daten und Geheimnisse – no secrets or personal data in prompts, mask logs before pasting; best practice.
- **Constructs/APIs taught:** none new. Exercise forms: AI code review (`find-bug`), improve the prompt (`explain`), "Stimmt der KI-Vorschlag?" (runner with predict).
- **Glossary terms:** large-language-model, prompt, code-completion, ai-chat-assistant, agentic-assistant, randomized-controlled-trial, confidence-interval (all l01), project-instruction-file (l05), personal-data (l07). `secret` stays with `m15-l06` and is linked in l07.
- **Misconception ids:** m19-l01-ai-always-faster, m19-l01-felt-speed-is-real-speed, m19-l02-working-code-means-understood, m19-l02-any-ai-use-harms-learning, m19-l03-compiles-means-correct, m19-l03-ai-knows-current-api, m19-l04-ai-code-secure-by-default, m19-l04-confident-answer-is-secure, m19-l05-short-prompt-is-enough, m19-l05-instruction-file-guarantees-correct-code, m19-l06-reading-equals-writing, m19-l06-solved-means-learned, m19-l07-prompt-stays-private, m19-l07-removing-names-is-enough
- **Open forward references:** none (`grep -rn 'module="19"' website/docs` is empty). M19 is the last module.
- **SecLog end state:** unchanged, `website/examples/_ci/seclog-m18-l06/`. M19 adds no SecLog step and no `seclog-` file.
- **Notes:**
  - Half-yearly review (2027-04): re-check the six studies in `concept/ai-module.md` (new RCTs, replications, newer tool generations), dead links, wording against the neutrality checklist. All lessons carry `Stand: 2026-11-23`.
  - Rule 11: AI content outside M19 only in `m00-l00` and "Wie dieser Kurs funktioniert".
  - 8 placement questions in `de/m19.json` (l01-q2, l01-q4, l02-q2, l03-q4, l04-q1, l05-q2, l06-q4, l07-q3); `placementLessons` not needed.
