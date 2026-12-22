export type Section = { id: string; title: string; text: string; code: string; note: string; lang?: string; links?: { label: string; href: string }[]; after?: string; table?: { headers: string[]; rows: string[][] } };
export type Doc = { slug: string; group: string; title: string; description: string; sections: Section[] };
export const docs: Doc[] = [
  {
    "slug": "getting-started",
    "group": "Start here",
    "title": "Get started with Ocean",
    "description": "Install the compiler and standard library, then write, check, run, and build your first program.",
    "sections": [
      {
        "id": "overview",
        "title": "How Ocean fits together",
        "text": "Ocean is a compiled, statically typed language. The compiler, `ocean`, reads your `.oc` source files, checks them, and translates them to LLVM IR as text. It then hands that IR to Clang, which produces a native executable for your machine. You therefore need Clang installed even though you never call it yourself; LLVM's development libraries are not required.\n\nThe standard library is shipped as Ocean source code, not as a precompiled library. When you build a program, the compiler reads the library packages that program imports and compiles them along with your code. An installation therefore has two parts: the `ocean` executable in a `bin` directory, and the library sources in a sibling `src` directory.\n\nOcean runs on Linux (x86-64, AArch64, and RISC-V64), macOS (x86-64 and Apple silicon), and Windows (x86-64 and AArch64). It can also produce WebAssembly modules for a JavaScript host.",
        "code": "",
        "note": "Ocean is under active development. These pages describe the current compiler and standard library; details can still change between releases."
      },
      {
        "id": "installer",
        "title": "Install with the installer",
        "text": "The easiest way to install Ocean is the interactive installer. Visit the Download page to automatically detect your operating system and grab the latest installer, or download directly from `/download/<arch>-<os>` (for example `/download/x86_64-linux`). You can also browse all installer releases on GitHub and download the asset named `ocean-installer_<tag>_<arch>-<os>.tar` for your system. `<arch>` is `x86_64`, `aarch64`, or `riscv64`; `<os>` is `linux`, `macos`, or `windows`.\n\nEach archive holds a single program, `ocean-installer` (or `ocean-installer.exe` on Windows). Extract it and run it from a terminal. The installer needs Git, which it uses to read release tags and fetch the matching standard library.",
        "code": "# Linux and macOS\ntar -xf ocean-installer_<tag>_<arch>-<os>.tar\n./ocean-installer\n\n# Windows (PowerShell)\ntar -xf ocean-installer_<tag>_<arch>-<os>.tar\n.\\ocean-installer.exe",
        "note": "",
        "lang": "Terminal",
        "after": "The installer asks four questions:\n\n1. Which version to install. `latest` picks the newest stable release, `latest-nightly` picks the newest nightly build, and you can also type an exact tag. Neither option falls back to the other channel.\n\n2. Where to install. You can choose a system location (`/usr/local/lib/ocean` on Unix, Program Files on Windows), a per-user location (`~/.local/lib/ocean`, or LocalAppData on Windows), or any absolute path. It asks for administrator rights only if the location needs them.\n\n3. How to get Clang and the native libraries. You can skip this step, let your system package manager install them (apt, dnf, pacman, zypper, apk, Homebrew, MSYS2, or winget), or install a self-contained bundle with Clang, a linker, libffi, and libcurl into the Ocean directory. The bundle does not need administrator access. On macOS, Apple's Command Line Tools are still required.\n\n4. Whether to add Ocean to your `PATH`. Bash, Zsh, Fish, csh, and other POSIX shells are supported, as is the Windows user or machine environment.\n\nWhen it finishes, open a new terminal and run `ocean --version`. The output shows the release, the compiler commit it was built from, and the build date.",
        "links": [
          {
            "label": "Download Ocean",
            "href": "/download/"
          },
          {
            "label": "Installer releases on GitHub",
            "href": "https://github.com/ocean-foundation/installer/releases"
          },
          {
            "label": "Compiler releases on GitHub",
            "href": "https://github.com/ocean-foundation/ocean/releases"
          }
        ]
      },
      {
        "id": "releases",
        "title": "Stable releases and nightlies",
        "text": "Stable releases are tagged on the compiler's `stable` branch. Nightly builds are tagged `nightly-YYYY.MM.DD`. Every day at 05:48 UTC, the release automation compares the `main` branches of the compiler and standard-library repositories with the last nightly. If either one changed, it tags both repositories and publishes a prerelease. The tag is named after the day that just ended, so the run on December 1 produces `nightly-2026.11.30`. If nothing changes, a fresh nightly is still built after 30 days.\n\nA compiler release and the standard library with the same tag are designed to be used together. The installer always pairs them correctly. If you assemble an installation yourself, use the same tag for both.",
        "code": "",
        "note": ""
      },
      {
        "id": "build",
        "title": "Build from source",
        "text": "The official Ocean compiler (ocean) is written in Ocean. If you want to build it from source you either need to download a precompiled binary first, or build the old pre-bootstrapping compiler (ocean-c) and use it to compile ocean.",
        "code": "",
        "note": ""
      },
      {
        "id": "build-ocean-c",
        "title": "Build ocean-c",
        "text": "To build ocean-c, you need CMake 4.2 or newer, a C compiler that supports C23, the libffi development headers and library, Clang on your `PATH`, and Python 3 (used by the test suite). Clone the compiler, `ocean-c`, and the standard library, `ocean-src`, side by side in the same parent directory. The build looks for the library at `../ocean-src` by default.",
        "code": "git clone https://github.com/ocean-foundation/ocean-c.git\ngit clone https://github.com/ocean-foundation/ocean-src.git\ncd ocean-c\ncmake -S . -B build\ncmake --build build\nctest --test-dir build --output-on-failure",
        "note": "",
        "lang": "Terminal",
        "after": "The C compiler builds the Ocean compiler itself; Clang is what the Ocean compiler later uses to turn your programs into executables. You need both, even if your C compiler is also Clang.\n\nThe result is `build/ocean`. A compiler that is run straight out of the build directory cannot find the standard library on its own, so either install it (next section) or set `OCEAN_SRC` to your `ocean-src` checkout before running it.\n\nOn Windows, build from an MSYS2 CLANG64 shell (or CLANGARM64 on ARM) with Clang, CMake, Ninja, Make, and the matching libffi package installed. The Clang on your `PATH` must target the Windows GNU/MinGW environment."
      },
      {
        "id": "install",
        "title": "Install a source build",
        "text": "If you just built ocean-c, `cmake --install` copies the compiler to `<prefix>/bin/ocean` and the standard library to `<prefix>/src`. If you aren't installing from ocean-c (like if you downloaded the ocean compiler binary), create a folder `ocean` somewhere on your system that has subdirectories `src` and `bin`. Copy your compiler to bin/ocean and the standard library repo to src/. A compiler finds its library by looking in `../src` relative to its own executable, so an installed compiler works from any directory without further configuration. Remember to add ocean/bin to your path.",
        "code": "cmake --install build --prefix \"$HOME/.local/lib/ocean\"\nexport PATH=\"$HOME/.local/lib/ocean/bin:$PATH\"\nocean --version",
        "note": "",
        "lang": "Terminal",
        "after": "Add the `export` line to your shell's startup file to make it permanent.\n\nTwo settings control which library is used. The CMake option `OCEAN_STANDARD_LIBRARY_SOURCE` chooses which library directory is copied at install time; it defaults to the sibling `../ocean-src`. The environment variable `OCEAN_SRC` tells a running compiler to use a different library directory than its installed copy, which is handy when you are working on the library itself."
      },
      {
        "id": "build-ocean",
        "title": "Build ocean",
        "text": "Once you have an ocean compiler (ocean-c or ocean) installed, you can use it to build ocean from source. First, clone the compiler repository, `ocean`. Then, run `make selfhost` to build the self-hosted compiler. The makefile requires 'ocean' on your PATH, so if you are using ocean-c rename its binary to ocean in order to build.",
        "code": "git clone https://github.com/ocean-foundation/ocean\ncd ocean\nmake selfhost",
        "note": "",
        "lang": "Terminal",
        "after": "If the build succeeded you should now have build/ocean and build/ocean-stage2. These are the compiler built with the installed toolchain and the self-hosted compiler (built by the previous binary) respectively.\n\nIf you haven't already, follow the steps in the section above to setup your ocean install directory with your standard library and bin/ folder. Then, copy build/ocean-stage2 to bin/ocean."
      },
      {
        "id": "first-program",
        "title": "Write your first program",
        "text": "Make a new, empty directory for the program. Inside it, run `ocean mod init` to create an `ocean.mod` file, which marks the directory as the root of a module (a project). Then save the following as `main.oc`.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    io.Println(\"Hello, Ocean!\");\n}",
        "note": "Ocean builds whole directories, not single files: every `.oc` file in a directory is part of the same package. Keep each program in its own directory so that unrelated files don't get compiled together.",
        "after": "Each line has a job:\n\n`package main;` says which package this file belongs to. Every Ocean file starts with a package declaration, and a package named `main` is the one that becomes a program.\n\n`import \"io\";` makes the standard `io` package available in this file. Its functions are then written with an `io.` prefix.\n\n`func main() { … }` declares the function that runs when the program starts. `io.Println` prints its arguments followed by a newline.\n\nStatements end with a semicolon. Strings use double quotes."
      },
      {
        "id": "check-run-build",
        "title": "Check, run, and build",
        "text": "From the program's directory, use these three commands. The `.` means \"the package in the current directory\".",
        "code": "ocean check .\nocean run .\nocean build . -o hello\n./hello",
        "note": "",
        "lang": "Terminal",
        "after": "`ocean check` compiles the program all the way to native code without running it or leaving any files behind, and reports errors and warnings. It is the fastest way to find out whether your code is valid.\n\n`ocean run` builds a temporary executable, runs it, and deletes it. Anything after the directory is passed to your program as arguments: `ocean run . first second`.\n\n`ocean build` writes an executable you can keep. Without `-o`, the file is named after the directory.\n\nIf the compiler reports that it cannot find `io`, it cannot locate the standard library: check that the library was installed next to the compiler, or set `OCEAN_SRC` to the library's directory."
      },
      {
        "id": "agent-skill",
        "title": "Coding with an AI agent",
        "text": "The compiler repository contains a skill file for coding agents that summarizes Ocean's syntax, tooling, and libraries. Save it as `ocean/SKILL.md` in your agent's skills directory. It tracks the `main` branch, so download it again when you update the compiler.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "View the Ocean agent skill",
            "href": "https://github.com/ocean-foundation/ocean/blob/main/skills/ocean/SKILL.md"
          },
          {
            "label": "Download SKILL.md",
            "href": "https://raw.githubusercontent.com/ocean-foundation/ocean/main/skills/ocean/SKILL.md"
          }
        ]
      },
      {
        "id": "next",
        "title": "Where to go next",
        "text": "Read the language guide in order: it starts with the basic syntax and builds up to generics, memory, and inline assembly. The C interop section that follows it covers calling C libraries and calling Ocean from C. If you prefer to learn by doing, the tutorial walks through a complete interactive program.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "Language guide: syntax basics",
            "href": "/docs/language/basics/"
          },
          {
            "label": "C interop: calling C functions",
            "href": "/docs/c-interop/calling-c/"
          },
          {
            "label": "Tutorial: build a checklist app",
            "href": "/docs/tutorials/checklist/"
          },
          {
            "label": "Compiler commands",
            "href": "/docs/tooling/cli/"
          }
        ]
      }
    ]
  },
  {
    "slug": "language/basics",
    "group": "Language guide",
    "title": "Syntax basics",
    "description": "How an Ocean source file is laid out: packages, declarations, statements, comments, names, and literals.",
    "sections": [
      {
        "id": "file-layout",
        "title": "The shape of a source file",
        "text": "An Ocean source file has three parts, in this order: a package declaration, any imports, and then top-level declarations. Top-level declarations are functions, global variables, and type declarations (`struct`, `enum`, `interface`, and `type`), plus `extern` declarations for C functions and `extern func` definitions that export Ocean functions to C (see C interop).",
        "code": "package main;\n\nimport \"io\";\n\ntotal := 0;\n\nfunc add(amount int) {\n    total += amount;\n}\n\nfunc main() {\n    add(2);\n    add(4);\n    io.Println(total);\n}",
        "note": "",
        "after": "Declarations can appear in any order. A function can call another function that is declared further down the file, or in a different file of the same package, without any forward declaration."
      },
      {
        "id": "statements",
        "title": "Statements, blocks, and semicolons",
        "text": "Simple statements end with a semicolon. Statements that end in a block, such as `if`, `for`, `switch`, and function bodies, do not need one after the closing brace. Conditions are always written in parentheses, and braces group statements into blocks.\n\nThere is one convenience: a `return` statement may leave out its semicolon when it is immediately followed by a closing brace, as in `func answer() int { return 42 }`. A line break on its own never ends a statement.\n\nWhen the body of an `if` or a loop is a single statement, the braces are optional: `if (n < 0) return 0;`.",
        "code": "",
        "note": ""
      },
      {
        "id": "comments",
        "title": "Comments",
        "text": "`//` starts a comment that runs to the end of the line. `/* … */` encloses a comment that can span lines. Block comments nest, so you can comment out a region of code that already contains a block comment.",
        "code": "/* Disabled for now:\nfunc old() {\n    /* a nested comment is fine */\n}\n*/\n// A line comment.",
        "note": ""
      },
      {
        "id": "names",
        "title": "Names",
        "text": "Names (identifiers) may contain letters, digits, and underscores, and may not start with a digit. Unicode letters are allowed. A name made of a single underscore, `_`, is not a name: it is the discard placeholder, used to ignore a value you don't need.\n\nCapitalization matters. A top-level name that starts with an uppercase letter is exported, which means other packages can use it. A name that starts with any other character is private to its own package. See Packages and imports for the details.\n\nThese words are reserved and cannot be used as names: `any`, `as`, `asm`, `break`, `case`, `continue`, `default`, `defer`, `else`, `enum`, `extern`, `fallthrough`, `for`, `func`, `goto`, `if`, `import`, `interface`, `match`, `mixed`, `null`, `package`, `panic`, `range`, `return`, `struct`, `switch`, `type`, `varint`, and `varuint`.",
        "code": "",
        "note": ""
      },
      {
        "id": "literals",
        "title": "Literals",
        "text": "Integer literals can be written in decimal (`255`), hexadecimal (`0xff`), binary (`0b1010`), or octal (`0o17`). Values up to 18446744073709551615, the largest unsigned 64-bit value, fit the standard integer types. Larger literals, up to 8,388,608 bits, get a wider `varuint(n)` or `varint(n)` type; see Integers of any width below. Floating-point literals contain a decimal point or an exponent: `3.5`, `0.25`, `1.5e3`, `6e-2`.\n\n`true` and `false` are the two boolean values. `null` is the \"no value\" marker for interfaces, `any`, optionals, and unions.\n\nA character literal such as `'A'` or `'é'` is an integer holding the character's Unicode code point (`65` and `233` here). It can be assigned to any integer type wide enough to hold it, such as `i8` for ASCII bytes.\n\nString literals are written in double quotes. A raw string is written in backticks: its contents are taken exactly as written, with no escape processing, and it may span several lines.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    io.Println(\"Tab:\\tend\");\n    io.Println(`C:\\files\\new`);\n    io.Println(\"\\x41\\101\\u00e9\");\n}",
        "note": "",
        "table": {
          "headers": [
            "Escape",
            "Meaning"
          ],
          "rows": [
            [
              "`\\n`, `\\t`, `\\r`",
              "Newline, tab, carriage return"
            ],
            [
              "`\\a`, `\\b`, `\\e`, `\\f`, `\\v`",
              "Bell, backspace, escape, form feed, vertical tab"
            ],
            [
              "`\\\\`, `\\\"`, `\\'`, `\\?`",
              "Backslash, double quote, single quote, question mark"
            ],
            [
              "`\\xHH`",
              "A byte given as two hexadecimal digits"
            ],
            [
              "`\\ooo`",
              "A byte given as one to three octal digits"
            ],
            [
              "`\\uXXXX`, `\\UXXXXXXXX`",
              "A Unicode code point, stored as UTF-8"
            ]
          ]
        }
      },
      {
        "id": "main",
        "title": "The main function and exit status",
        "text": "A program starts in `func main()` in the package named `main`. If `main` returns nothing, the program exits with status `0` when it finishes. You can instead declare `func main() int` and return the exit status yourself.\n\nTo read command-line arguments, call `os.Args()`; its first element is the path of the running program. To stop the program immediately from anywhere, call `os.Exit(code)`. Note that `os.Exit` ends the process at once, without running deferred calls.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() int {\n    args := os.Args();\n    if (len(args) < 2) {\n        io.Println(\"usage: greet NAME\");\n        return 2;\n    }\n    io.Println(\"Hello, \", args[1]);\n    return 0;\n}",
        "note": ""
      },
      {
        "id": "builtins",
        "title": "Built-in functions",
        "text": "A handful of functions are part of the language itself and need no import. Each is described in the guide page where it is most relevant.",
        "code": "",
        "note": "",
        "table": {
          "headers": [
            "Built-in",
            "Purpose"
          ],
          "rows": [
            [
              "`len(value)`",
              "Number of elements in an array or map, or bytes in a string"
            ],
            [
              "`make(T)`",
              "Create an empty dynamic array or map, such as `make([]int)`"
            ],
            [
              "`new(T)`",
              "Allocate a zeroed `T` on the heap and return a `*T`"
            ],
            [
              "`free(value)`",
              "Release heap memory or a dynamic array's storage"
            ],
            [
              "`delete(m, key)`",
              "Remove a key from a map"
            ],
            [
              "`zero(T)`",
              "The default value of type `T`"
            ],
            [
              "`sizeof(T)` or `sizeof(value)`",
              "Storage size in bytes"
            ],
            [
              "`recover()`",
              "Stop a panic from inside a deferred function"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "language/variables",
    "group": "Language guide",
    "title": "Variables & types",
    "description": "Declare variables, choose numeric types, and convert between them with explicit casts.",
    "sections": [
      {
        "id": "declaring",
        "title": "Declaring variables",
        "text": "Write `name := value` to declare a variable whose type is inferred from its initial value, or `name: Type = value` to state the type yourself. If you leave out the initializer, as in `name: Type;`, the variable starts with its type's default value: zero for numbers, `false` for booleans, and empty for strings and collections.\n\nEvery variable can be reassigned with `=`. The compound assignments `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=`, and `>>=` update a variable in place, and `++` and `--` add or subtract one. `x += y` works exactly when `x = x + y` would: the result of `x + y` must fit `x`'s type. With `x: i32` and `y: i16`, `x += y` is fine because `x + y` is an `i32`, but with `x: u8` and `y: u16` it is an error, because `x + y` is a `u16`. Assignments must keep the variable's type: once `count` is an `int`, you cannot store a string in it.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    count := 12;           // int\n    depth: float = 42.5;   // float, stated explicitly\n    ready: bool;           // starts as false\n    count += 3;\n    count++;\n    io.Println(count, depth, ready);\n}",
        "note": "",
        "after": "A variable declared inside a block, such as a loop body, exists only inside that block. A block may declare a variable with the same name as one outside it; the inner one shadows the outer one until the block ends."
      },
      {
        "id": "types",
        "title": "Built-in types",
        "text": "`int` is the everyday integer type. It is a signed 64-bit integer on every platform, so don't assume it matches C's `int`, which is usually 32 bits. Use the sized types when the exact width matters, for example for binary data or when calling C code.",
        "code": "",
        "note": "",
        "table": {
          "headers": [
            "Type",
            "Description"
          ],
          "rows": [
            [
              "`int`, `i64`",
              "Signed 64-bit integer"
            ],
            [
              "`i32`, `i16`, `i8`",
              "Signed 32-, 16-, and 8-bit integers"
            ],
            [
              "`uint`, `u64`",
              "Unsigned 64-bit integer"
            ],
            [
              "`u32`, `u16`, `u8`",
              "Unsigned 32-, 16-, and 8-bit integers"
            ],
            [
              "`varint(n)`, `varuint(n)`",
              "Signed or unsigned integer of exactly `n` bits, from 1 to 8,388,608"
            ],
            [
              "`float`, `f64`",
              "64-bit (double-precision) floating point"
            ],
            [
              "`f32`",
              "32-bit (single-precision) floating point"
            ],
            [
              "`f16`, `bf16`",
              "16-bit floating point: IEEE half precision, and bfloat16"
            ],
            [
              "`f128`",
              "128-bit (quadruple-precision) floating point"
            ],
            [
              "`f80`",
              "x87 80-bit extended precision (x86 targets only)"
            ],
            [
              "`complex<T>`, `complex64`, `complex128`",
              "Complex number with real and imaginary parts of float type `T`"
            ],
            [
              "`bool`",
              "`true` or `false`"
            ],
            [
              "`string`",
              "Immutable sequence of bytes, usually UTF-8 text"
            ]
          ]
        }
      },
      {
        "id": "integer-conversions",
        "title": "Implicit integer conversions",
        "text": "Ocean converts one integer type to another automatically only when no value can be lost: the destination must be able to hold every value of the source type. An `i8` can become an `i32`, a `u8` can become a `u16`, and a `u8` can even become an `i16`, because `i16` has room for 0 to 255. Going the other way (to a narrower type, or from signed to unsigned) requires an explicit cast. This rule applies everywhere a value is stored or passed: initializers, assignments, function arguments, return values, and collection elements.\n\nInteger literals are more flexible: a literal can initialize any integer type it fits in, so `small: i8 = 42` is fine. Variables and expressions are judged by their type, not by their current value.\n\nWhen two integers of different widths meet in arithmetic, the result has the wider operand's type: `i32 + i16` is an `i32`, and `u16 + u8` is a `u16`. Two types of the same width, such as `varint(32)` and `i32`, give the standard type `i32`. The arithmetic happens at the result's width and wraps there, so a `u16` holding 65535 plus a `u8` holding 1 is 0. If one side is a literal that fits the other side's type, the other side's type is used instead.\n\nMixing signed and unsigned values gives a signed result as wide as the wider operand: `i64 + u64` is an `i64`, and `i8 + u32` is an `i32`. The unsigned value's bits are read as signed, so a `u64` too large for `i64` turns negative. When both operands are `varint(n)` or `varuint(n)` types, the result instead grows by a bit if needed to hold both ranges: `varint(64) + varuint(64)` is a `varint(65)`, while `varint(64) + varuint(63)` stays a `varint(64)`.",
        "code": "",
        "note": "Automatic widening applies to individual numbers only. A `[]i8` array is not a `[]i32`, and a `*i8` pointer is not a `*i32`; the storage behind them has a different layout."
      },
      {
        "id": "exact-widths",
        "title": "Integers of any width",
        "text": "When none of the standard sizes fits, `varint(n)` gives you a signed integer of exactly `n` bits and `varuint(n)` an unsigned one. The width is a number written in the parentheses, anywhere from 1 up to 8,388,608 bits. A `varint(4)` holds -8 to 7, and a `varuint(4)` holds 0 to 15. Arithmetic wraps at that width, just as it does for the built-in sizes. `varint` and `varuint` are keywords, so you can't use either word as a name.\n\nIf you use the same width in several places, give it a name with a defined type, such as `type Nibble varuint(4);`. As with any defined type, convert values in and out with casts: `15->Nibble` and `n->int`.",
        "code": "package main;\n\nimport \"io\";\n\ntype Nibble varuint(4);\n\nfunc main() {\n    small: varint(4) = 7;\n    small++;                    // past the top of the range: wraps to -8\n    n := 15->Nibble;\n    n++;                        // wraps to 0\n    big: varuint(128) = 340282366920938463463374607431768211455;\n    io.Println(small, n, sizeof(varint(12)), big);\n}",
        "note": "",
        "after": "Widths follow the same widening rules as the other integers. A value converts automatically to a type that can hold every value it might have, and anything narrower needs a cast, which keeps only the low bits. Storage is rounded up to whole bytes, which is why `varint(12)` takes 2 bytes. Integer literals keep their exact value even past 64 bits, so `big` above holds the largest 128-bit unsigned number.\n\nYou can print these values directly. `io.Println`, `io.Sprint`, and the other `io` print and format functions write them as exact decimal numbers at any width, including values of a defined type like `Nibble` and values inside structs, arrays, and enums.\n\nIn a type switch, write the full type with its width, as in `case varint(12):`. A bare `case varint:` is an error. A defined type matches only its own name, so a `Nibble` is caught by `case Nibble:` and not by `case varuint(4):`.\n\nWhen calling C, an `extern` declaration can only use widths that C has: 8, 16, 32, or 64 bits. Values wider than 64 bits can't be passed to C at all, so cast them down to a size C understands. When you pass one of these integers to a variadic C function such as `printf`, Ocean widens it the way C expects: a `varint(6)` arrives as an `int`, and a `varint(40)` as a 64-bit `long long`."
      },
      {
        "id": "floats",
        "title": "Mixing integers and floats",
        "text": "Integer literals can be used wherever a float is expected, so `x: float = 2`, `measure(3)`, and `if (depth == 0)` all work with float values. In arithmetic and comparisons, an integer variable can also be combined with a float: `1.5 * n` produces a float. Arithmetic between two integers stays an integer, and integer division truncates toward zero, so `7 / 2` is `3` and `-7 / 2` is `-3`.\n\nTo store an integer variable in a float variable (or the reverse), cast it explicitly. The remainder operator `%` and the bitwise operators work only on integers.\n\nA floating-point literal takes the expected width. For example, `depth: f32 = 1.5;` uses `f32`, and `depth := 1.5;` infers `float` (`f64`). An `f32` value widens to `float` automatically. Narrowing an already-typed `f64` value requires a cast.",
        "code": "",
        "note": ""
      },
      {
        "id": "float-types",
        "title": "Other float widths",
        "text": "Besides `f32` and `float`, Ocean has the float types C libraries and machine learning code use. `f16` is IEEE half precision (C's `_Float16`) and `bf16` is bfloat16 (C's `__bf16`): both take 2 bytes. Their arithmetic is done in `f32` and each result is rounded back to 16 bits. `f128` is IEEE quadruple precision (C's `_Float128`) on every target, and `f80` is the x87 80-bit extended format, which exists only on x86 targets. Both take 16 bytes. They use the hardware where it has them (x87 for `f80`) and software routines from the C toolchain otherwise.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    third: f128 = 1;\n    third /= 3;                 // computed with 113 bits of precision\n    small: f16 = 0.1;\n    io.Println(third, small + 1, sizeof(f128));\n    io.Println(io.FormatFloat128(third));\n}",
        "note": "",
        "after": "Mixing two float types gives the wider one, so `f16` with `f32` is `f32` and `float` with `f128` is `f128`. `f16` with `bf16` gives `f32`, which holds both exactly. An untyped literal next to an `f80` or `f128` value takes that type and keeps its full precision, so `x: f128 = 0.1;` is the `f128` closest to 0.1, not the `float` 0.1 widened.\n\n`io.Println` prints every float type with two decimal places, as it does `float`. To see all the digits, use the `io.FormatFloat` function for the type, such as `io.FormatFloat128`, and parse text back with the matching `io.ParseFloat` function. `f80` exists only on x86 targets, so code that uses it belongs in a `@target(x86_64)` block if the package also builds elsewhere."
      },
      {
        "id": "complex",
        "title": "Complex numbers",
        "text": "`complex<T>` is a complex number whose real and imaginary parts have the float type `T` (any float type except `bf16`). `complex128` is `complex<float>` and `complex64` is `complex<f32>`. Build one with `complex(re, im)` and take it apart with `real(z)` and `imag(z)`.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    a := complex(3.0, 4.0);         // complex128: 3 + 4i\n    b := a * complex(0.0, 1.0);     // multiply by i\n    io.Println(real(b), imag(b), a == complex(3.0, 4.0));\n    io.Println(a / 2.0);\n}",
        "note": "",
        "after": "`+`, `-`, `*`, `/`, and unary `-` work on two complex numbers of the same type, or on a complex number and a value of its part type, which counts as a number with no imaginary part. `==` and `!=` compare both parts; complex numbers have no ordering. A real literal assigned to a complex variable becomes its real part, so `z: complex128 = 2.5;` is `2.5 + 0i`. Convert between complex types with `->`, which also turns a real value into a complex one.\n\nA complex number is the built-in struct `struct complex<T> { re T; im T; }`, so its fields `re` and `im` are visible and it can be a map key. `io.Println` prints it as `(re+imi)`, such as `(1.50-2.00i)`, and the `math/cmplx` package has square roots, logarithms, powers, and trigonometry for `complex128`. It is laid out and passed exactly like C's `double _Complex` and the other C complex types."
      },
      {
        "id": "casts",
        "title": "Casting with ->",
        "text": "An explicit conversion is written `value -> Type`. Casting a float to an integer truncates toward zero and saturates on `NaN` (yielding `0`), infinities, and out-of-range values to the destination type's minimum or maximum. Casting a number to `bool` tests whether it is nonzero. When the target type is more than a single name, such as a pointer type or a type from another package, put it in parentheses: `raw -> (*int)`, `value -> (pkg.ID)`.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    wide: i32 = 300;\n    narrow := wide -> i8;          // 300 does not fit in i8: the value wraps\n    ratio := 3.75;\n    whole := ratio -> int;          // 3\n    nonzero := whole -> bool;       // true\n    io.Println(wide, narrow, whole, nonzero);\n}",
        "note": "",
        "after": "A cast always does what you ask, even when information is lost. Here `300` doesn't fit in an 8-bit integer, so the result keeps only the low 8 bits.\n\nFixed-size arrays can be cast to another fixed-size array (`[M]T -> [N]U`) only when both element types are plain data (no owned types, interfaces, enums, or inaccessible `@private` fields) and the total payload byte sizes match. Pointers or buffers whose pointee or element underlying type is `string` (`*string`, `*const string`, `buffer<string>`, `buffer<string, N>`, etc.) cannot be cast to or from any pointer or buffer of a different non-`void` type (mutable or `const`) in either direction. Casting to a sized buffer (`p -> buffer<T, N>`) produces an aliasing view when the source has a different underlying type and a non-aliasing value copy when the underlying types match; casting a typed buffer to an array (`p -> [N]T` or `p -> [n]T`) copies the elements into a new array. To unbox an `any` or interface value to a concrete type, use a type assertion (`x.(T)`) or a type switch (`x.(type)`) rather than `->`."
      },
      {
        "id": "defaults",
        "title": "Default values and zero(T)",
        "text": "Every type has a default value, which is what an uninitialized variable holds. `zero(Type)` produces that value explicitly. Its argument is a type, not a variable. This is especially useful in generic code, where you may not know the concrete type in advance.",
        "code": "",
        "note": "",
        "after": "Raw pointers (`*T`, `*void`) and unsized buffers (`buffer<T>`) are non-nullable: their default value is address zero (`0x0`), which matches C's `NULL`, and `null` cannot be assigned to or compared with them. Use `Optional<*T>` when a pointer may be absent. `zero(T)` is rejected for `void`, literal `any`, bare `buffer`, literal `array<T>`, bare generic families, arrays with runtime dimensions (`[n]T`, `[2][n]int`), and runtime-sized buffers (`buffer<T, n>`). The memory page covers pointers and buffers in detail.",
        "table": {
          "headers": [
            "Type",
            "Default value"
          ],
          "rows": [
            [
              "Numbers",
              "`0`"
            ],
            [
              "`bool`",
              "`false`"
            ],
            [
              "`string`",
              "`\"\"` (empty)"
            ],
            [
              "Arrays, dynamic arrays, maps",
              "Empty (length zero)"
            ],
            [
              "Structs",
              "Every field set to its own default"
            ],
            [
              "Interfaces, `any`, `Optional<T>`",
              "`null`"
            ],
            [
              "Pointers, unsized buffers",
              "Address zero (`0x0`)"
            ]
          ]
        }
      },
      {
        "id": "globals",
        "title": "Global variables",
        "text": "A variable declared outside any function is a global. It is visible in every file of its package, and exported to other packages if its name is capitalized. Globals are set up before `main` runs: first every global receives its default value, then their initializers run. Packages you import are initialized before your package. Within a package, files are processed in filename order and globals in the order they are declared.\n\nBecause of this order, an initializer that reads a global declared later sees that global's default value, not its eventual value. Give such globals explicit types.",
        "code": "",
        "note": ""
      },
      {
        "id": "const",
        "title": "Constant globals",
        "text": "Write `const` before a global's type to make it immutable: `MaxUsers: const int = 100;`. A const global needs an initializer, and nothing can change it afterwards. Assigning it, incrementing it, appending to it, deleting from it, freeing it, or calling a pointer-receiver method on it are all compile errors. The same goes for every part it holds by value: a field of a const struct, an element of a const array, or an entry of a const map.",
        "code": "package main;\n\nimport \"io\";\n\nMaxUsers: const int = 100;\nNames: const []string = {\"ada\", \"lin\"};\nCapacity: const int = MaxUsers * 2;\n\nfunc main() {\n    count := MaxUsers;        // a copy, and an ordinary mutable int\n    count++;\n    io.Println(count, \" \", Names[1], \" \", Capacity);\n}",
        "note": "",
        "after": "Reading a const global gives an ordinary value, so `count` above is a mutable `int`. Taking a const global's address gives a read-only pointer (`*const int`), which the memory page describes. Const is shallow: if a const struct holds a pointer, what the pointer points at can still be changed.\n\n`const` is only allowed on globals and `extern` variables. Locals and parameters are copies, so const would protect nothing the caller can see. The standard library declares its fixed values this way, such as `math.Pi`, `time.Second`, and `os.ModeDir`, so assigning to one is a compile error."
      },
      {
        "id": "sizeof",
        "title": "sizeof",
        "text": "`sizeof(Type)` gives the number of bytes a type occupies, including any padding. `sizeof(value)` works out the size from the expression's type without evaluating the expression, so `sizeof(next())` never calls `next`. For example, `sizeof(int)` is `8` and `sizeof(bool)` is `1`.\n\n`sizeof` of a type with a fixed layout is a constant, so it can size an array or buffer anywhere a constant length is needed, as in `raw: buffer<u8, sizeof(Header)>;`. Runtime-sized arrays (`[n]T`) and runtime-sized buffers (`buffer<T, n>`) have pointer-sized reference storage (`sizeof(*void)`), and `sizeof` does not evaluate `n`. The collections page lists the other constant lengths.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "language/operators",
    "group": "Language guide",
    "title": "Operators & equality",
    "description": "Arithmetic, comparison, logical, and bitwise operators, and how == compares values of every kind.",
    "sections": [
      {
        "id": "arithmetic",
        "title": "Arithmetic and bitwise operators",
        "text": "The arithmetic operators are `+`, `-`, `*`, `/`, and `%` (remainder). Integers also support the bitwise operators `&` (and), `|` (or), `^` (exclusive or), `~` (complement), `<<` (shift left), and `>>` (shift right). On unsigned types, division, remainder, comparisons, and right shifts all treat values as unsigned.\n\nInteger `+`, `-`, `*`, `++`, and `--` wrap at their width. Integer division or remainder by zero and shifting by a negative count raise a recoverable panic. Signed minimum-value division wraps (`INT_MIN / -1` produces `INT_MIN` and `INT_MIN % -1` produces `0`), and shifting by a count at least as large as the operand's bit width yields `0`.\n\n`+` also joins strings and arrays; see the strings and collections pages.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    io.Println(7 / 2, 7 % 3, 1 << 4, 6 & 3, 6 | 1, 6 ^ 3, ~5);\n}",
        "note": ""
      },
      {
        "id": "comparison-logic",
        "title": "Comparisons and logic",
        "text": "`==`, `!=`, `<`, `<=`, `>`, and `>=` compare values and produce a `bool`. `!` negates a boolean. `&&` and `||` combine booleans and short-circuit: the right side is evaluated only when it can change the result. That makes them useful as guards.\n\nThe conditional expression `condition ? a : b` evaluates to `a` when the condition is true and `b` otherwise. Both alternatives must have compatible types.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    count := 0;\n    // The division only runs when count is not zero.\n    if (count != 0 && 100 / count > 2) {\n        io.Println(\"large share\");\n    }\n    label := count > 10 ? \"many\" : \"few\";\n    io.Println(label);\n}",
        "note": ""
      },
      {
        "id": "equality",
        "title": "What == compares",
        "text": "Equality works on every type, and it compares values, not storage locations:\n\nStructs are equal when all their fields are equal. Arrays are equal when they have the same length and equal elements, regardless of capacity or where they are stored, and a fixed-size array can be compared with a dynamic array of the same element type. Maps are equal when they contain the same keys mapped to equal values, in any insertion order. Strings are equal when they contain the same bytes. Enum values are equal when they hold the same variant with equal data.\n\nPointers, raw buffer views, and function values are compared by identity: two pointers are equal when they hold the same address, and nothing is followed. Two function values are equal when they are the same named function, or copies of the same closure (including the copies made when a closure escapes, described below). Separately created closures are never equal, even when they run the same code.\n\nValues of type `any` or of an interface type compare their concrete contents: values of different concrete types are unequal, except that numbers still compare numerically, and two such values that are both `null` are equal. Floating-point comparison follows the usual rules even inside structs and arrays: `0.0 == -0.0` is true, and NaN is not equal to anything, including itself.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Point { x, y int; }\n\nfunc main() {\n    a := Point{1, 2};\n    b := Point{1, 2};\n    io.Println(a == b, []int{1, 2} == []int{1, 2}, \"abc\" == \"abd\");\n}",
        "note": ""
      },
      {
        "id": "string-order",
        "title": "Ordering strings",
        "text": "Strings support `<`, `<=`, `>`, and `>=` as well as equality. They are compared byte by byte, treating each byte as an unsigned value, and the first difference decides. If one string is a prefix of the other, the shorter one comes first, so `\"a\" < \"aa\"`. The comparison is case-sensitive and knows nothing about languages or Unicode normalization: `\"Z\" < \"a\"` because uppercase letters have smaller byte values.",
        "code": "",
        "note": ""
      },
      {
        "id": "precedence",
        "title": "Grouping",
        "text": "Use parentheses whenever the grouping of a longer expression is not obvious at a glance. They cost nothing, and they make the intended order explicit to the next reader.",
        "code": "",
        "note": "Ocean has no operator overloading. To give a struct its own \"add\" or \"compare\" behavior, write a named method such as `func (a Vector) Plus(b Vector) Vector`."
      }
    ]
  },
  {
    "slug": "language/control-flow",
    "group": "Language guide",
    "title": "Control flow",
    "description": "Make decisions with if and switch, repeat work with the forms of for, and jump with labels.",
    "sections": [
      {
        "id": "if",
        "title": "if and else",
        "text": "`if` runs a block when its condition is true; an optional `else` runs otherwise. Chain conditions with `else if`. The condition must be a `bool` and is always written in parentheses.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    depth := 40;\n    if (depth > 100) {\n        io.Println(\"deep\");\n    } else if (depth > 10) {\n        io.Println(\"shallow\");\n    } else {\n        io.Println(\"surface\");\n    }\n}",
        "note": ""
      },
      {
        "id": "initializers",
        "title": "Initializers in if and switch",
        "text": "An `if` or `switch` can start with a short statement, separated from the condition by a semicolon: `if (count := len(items); count > 10) { … }`. The statement runs first, and any variables it declares exist only inside the `if` (including its `else` branches) or the `switch`. This keeps a value that only the condition needs from leaking into the rest of the function.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    items := []int{1, 2, 3, 4};\n    if (count := len(items); count > 3) {\n        io.Println(\"big: \", count);\n    } else {\n        io.Println(\"small: \", count);\n    }\n\n    switch (half := len(items) / 2; half) {\n        case 2:\n            io.Println(\"two\");\n        default:\n            io.Println(\"other\");\n    }\n}",
        "note": "",
        "after": "The interfaces page shows a common use: testing a type assertion with `if (text, ok := value.(string); ok)`."
      },
      {
        "id": "for",
        "title": "Counting loops",
        "text": "The three-part `for` loop has an initializer, a condition, and an update, separated by semicolons. The initializer runs once; the condition is checked before every iteration; the update runs after each iteration. Any part may be left empty, and `for (;;)` loops until something inside it breaks out.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    for (i := 0; i < 3; i++) {\n        io.Println(i);\n    }\n}",
        "note": ""
      },
      {
        "id": "while",
        "title": "Condition-only loops",
        "text": "A `for` with only a condition repeats while that condition holds, like a `while` loop in other languages. The condition is checked before the first iteration, so the body may not run at all.\n\nPutting `defer` in front of the condition skips that first check: `for (defer cond)` always runs the body once, then checks the condition before each further iteration, like a do-while loop. The three-part form accepts it too. In `for (init; defer cond; update)`, the order is initialize, body, update, check, body, and so on.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    n := 1;\n    for (n < 5) {\n        n += 2;\n    }\n    io.Println(n);        // 5\n\n    tries := 0;\n    for (defer tries < 0) {\n        tries++;          // runs once even though the condition starts false\n    }\n    tries++;\n    io.Println(tries);    // 2\n}",
        "note": "This `defer` only changes when a loop's condition is first tested. It is unrelated to the `defer` statement that schedules a call for when a function returns."
      },
      {
        "id": "range",
        "title": "Looping over collections",
        "text": "`range` visits each element of an array, dynamic array, string, or map. With two variables, an array or string loop receives the index and a copy of the element, and a map loop receives each key and a copy of its value. With one variable, you get only the index (or only the key). Use `_` for a position you don't need.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    values := []int{10, 20, 30};\n    for (i, value := range values) {\n        if (i < 2) io.Printfln(\"{}: {}\", i, value);\n    }\n    total := 0;\n    for (_, value := range values) {\n        total += value;\n    }\n    io.Println(total - 30);\n}",
        "note": "",
        "after": "The collection expression is evaluated once, before the loop starts. Because each element is copied into the loop variable, changing that variable does not change the collection; assign through an index, such as `values[i] = …`, when you mean to. Arrays, dynamic arrays, strings, maps, and fixed-size buffers (`buffer<T, N>`) walk a snapshot of the collection, so modifying, resizing, or freeing the original collection during the loop does not disturb traversal. Runtime-sized buffers (`buffer<T, n>`, including `p -> buffer<T, n>` cast views) are live views over their backing storage: their base address and length are captured once at loop entry, and writes through the backing storage are visible to later iterations. Map loops visit entries in no particular order. Strings are traversed byte by byte."
      },
      {
        "id": "break-continue",
        "title": "break, continue, and labels",
        "text": "`break` leaves the innermost loop; `continue` skips to its next iteration (running the update of a three-part loop first). To affect an outer loop from inside a nested one, put a label before the outer loop and name it: `break outer;` or `continue outer;`.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    outer: for (i := 0; i < 5; i++) {\n        for (j := 0; j < 5; j++) {\n            if (i * j == 6) {\n                io.Println(\"found \", i, \" \", j);\n                break outer;\n            }\n        }\n    }\n}",
        "note": ""
      },
      {
        "id": "switch",
        "title": "switch",
        "text": "A `switch` compares a value against each `case` in order and runs the first one that matches. A case can list several values separated by commas. Cases do not fall through into the next one: no `break` is needed. If you want to continue into the following case body, write `fallthrough;` as the last statement of a case. The `default` case runs when nothing else matches, wherever it is written.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    status := 2;\n    switch (status) {\n        case 0:\n            io.Println(\"ready\");\n        case 1, 2:\n            io.Println(\"busy\");\n        default:\n            io.Println(\"unknown\");\n    }\n}",
        "note": "",
        "after": "For choosing by the runtime type of a value there is a type switch, `switch (v := value.(type))`, covered on the interfaces page. On an enum value, `switch` accepts bare variant selectors such as `case .Circle:` to match by tag; for destructuring payloads or producing a value, use `match`, covered on the enums page."
      },
      {
        "id": "condition-switch",
        "title": "Condition switches",
        "text": "Leave out the value, writing just `switch { … }`, and each `case` holds a boolean condition instead. The first case whose condition is true runs. This is a tidy replacement for a long `if`/`else if` chain.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    n := 7;\n    switch {\n        case n < 5:\n            io.Println(\"small\");\n        case n < 10:\n            io.Println(\"medium\");\n        default:\n            io.Println(\"large\");\n    }\n}",
        "note": ""
      },
      {
        "id": "goto",
        "title": "goto and labeled blocks",
        "text": "`goto label;` jumps to a labeled statement in the same function. A label can also name a block, written `name: { … }`. Jumps can go forward or backward within the current block or to an enclosing block, but they cannot jump into a nested block or loop, and cannot skip over a variable declaration that would still be in scope at the destination.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    n := 0;\nagain: {\n    n++;\n    if (n < 5) goto again;\n}\n    io.Println(n);\n}",
        "note": "",
        "after": "Most code is clearer with ordinary loops; `goto` is mainly useful for generated code and for jumping to shared cleanup."
      }
    ]
  },
  {
    "slug": "language/functions",
    "group": "Language guide",
    "title": "Functions",
    "description": "Parameters and results, multiple and named results, variadic functions, function values, closures, and defer.",
    "sections": [
      {
        "id": "declaring",
        "title": "Declaring a function",
        "text": "A function declaration lists its parameters, each written as a name followed by a type, and then its result type. Consecutive parameters with the same type can share it: `func add(a, b int) int`. Leave out the result type for a function that returns nothing. `return` ends the function and, if the function has a result, supplies it.",
        "code": "package main;\n\nimport \"io\";\n\nfunc add(a, b int) int {\n    return a + b;\n}\n\nfunc main() {\n    io.Println(add(2, 3));\n}",
        "note": "",
        "after": "Functions can call themselves recursively and can call functions declared anywhere in the package.\n\nA function with a result type should return a value on every path. If execution reaches the end of such a function, it returns the type's default value and the compiler prints a warning, so treat that warning as a bug to fix."
      },
      {
        "id": "multiple-results",
        "title": "Multiple results",
        "text": "List several result types in parentheses to return more than one value. The caller unpacks them with several variables on the left side of `:=` or `=`, and can discard any of them with `_`. This is a common way to return a value together with a success flag.",
        "code": "package main;\n\nimport \"io\";\n\nfunc divide(a, b int) (int, bool) {\n    if (b == 0) return 0, false;\n    return a / b, true;\n}\n\nfunc main() {\n    q, ok := divide(12, 3);\n    io.Println(q, \" \", ok);\n    q, ok = divide(1, 0);\n    io.Println(q, \" \", ok);\n}",
        "note": "",
        "after": "A call that returns several values can be passed directly as the whole argument list of another call, or returned directly: `return divide(a, b);`."
      },
      {
        "id": "named-results",
        "title": "Named results",
        "text": "Named results put names before the type, just like parameters. In `(total, count int)`, both results have type `int`. Named results start at their default values, behave like local variables, and are returned by a bare `return;`.",
        "code": "package main;\n\nimport \"io\";\n\nfunc stats(values ...int) (total, count int) {\n    for (_, v := range values) {\n        total += v;\n    }\n    count = len(values);\n    return;\n}\n\nfunc main() {\n    total, count := stats(1, 2, 3);\n    io.Println(total, count);\n}",
        "note": ""
      },
      {
        "id": "variadic",
        "title": "Variadic functions",
        "text": "A final parameter written `name ...T` accepts any number of arguments of type `T`, including none. Inside the function it is an ordinary array of `T`. To pass an existing array as the variadic arguments, follow it with `...`. You can put individual arguments before the expanded array: `sum(10, numbers...)`.\n\nA parameter of type `...any` accepts arguments of different types; that is how `io.Println` takes anything you give it.",
        "code": "package main;\n\nimport \"io\";\n\nfunc sum(values ...int) int {\n    total := 0;\n    for (_, v := range values) {\n        total += v;\n    }\n    return total;\n}\n\nfunc main() {\n    numbers := []int{2, 4, 6};\n    io.Println(sum(), sum(numbers...), sum(10, numbers...));\n}",
        "note": ""
      },
      {
        "id": "value-semantics",
        "title": "Arguments are copies",
        "text": "Ocean passes every argument by value. A function that receives a string, array, map, or struct gets its own complete copy, including copies of everything nested inside it, so changes it makes are invisible to the caller. To let a function modify the caller's variable, pass a pointer: write `&variable` at the call and use a parameter of type `*T`. Inside the function, `*name` reaches the original.",
        "code": "package main;\n\nimport \"io\";\n\nfunc tryChange(value int) {\n    value = 100;     // changes only the local copy\n}\n\nfunc increment(value *int) {\n    *value += 1;\n}\n\nfunc main() {\n    a := 1;\n    tryChange(a);\n    b := 4;\n    increment(&b);\n    io.Println(a, b);\n}",
        "note": "",
        "after": "Copying is predictable but not free: passing a large array by value copies all of it. Pointers are covered in depth on the memory page."
      },
      {
        "id": "function-values",
        "title": "Function values",
        "text": "Functions are values. A function type starts with `func`, followed by the parameter list and optional results. For example, `func(int) int` takes an `int` and returns one, and `func()` takes and returns nothing. A function literal, `func(n int) int { return n * 2; }`, creates a function value on the spot. You can store function values in variables, pass them to other functions, return them, and keep them in structs and arrays. Like strings and dynamic arrays, function values are owned values: a closure owns the storage for the variables it captures, and that storage is released with it. A named function can be used as a value just by writing its name.\n\nFor a function value to fit a function type, the parameter types, result types, and variadic marker must match exactly; parameter names don't matter. Widths count too: `func(i32) int` and `func(int) int` are different types.",
        "code": "package main;\n\nimport \"io\";\n\nfunc apply(values []int, change func(int) int) []int {\n    result := make([]int);\n    for (_, v := range values) {\n        result.append(change(v));\n    }\n    return result;\n}\n\nfunc square(n int) int { return n * n; }\n\nfunc main() {\n    offset := 3;\n    shifted := apply([]int{1, 2}, func(n int) int { return n + offset; });\n    squared := apply([]int{2, 3}, square);\n    io.Println(shifted[0], squared[1]);\n}",
        "note": "",
        "after": "Write `callbacks: [3]func() int;` to declare an array of three functions. A function returning an array of three integers has type `func() [3]int`.\n\nCalling a function variable that was never assigned panics. Generic functions must be given their type arguments before being used as values, as in `identity<int>`."
      },
      {
        "id": "closures",
        "title": "Closures",
        "text": "A function literal can use variables from the function around it. While the closure stays inside the function that created it, it shares those variables: the closure and the surrounding code see each other's updates. A closure stays local when you store it in a local variable (directly, or by copying another local closure variable), call it immediately, as in `func() { … }();`, or defer it.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    count := 0;\n    bump := func() { count++; };\n    bump();\n    bump();\n    again := bump;\n    again();\n    io.Println(count);\n}",
        "note": "",
        "after": "Calling a function value never copies it, so both `bump` and `again` update `count`. A deferred closure also shares the function's variables, which is how a deferred `recover` can set a named result (see the errors page).\n\nInside loops, each iteration gets its own copy of the `range` variables and of variables declared in the loop body, so closures created in different iterations don't interfere. A variable declared in a three-part loop's initializer, like `i` in `for (i := 0; …)`, is a single variable shared by every iteration."
      },
      {
        "id": "escaping-closures",
        "title": "Escaping closures",
        "text": "Every other use of a closure copies it: passing it as an argument, returning it, storing it in a struct field, array, map, global, or through a pointer, putting it in an `any` or interface value, or handing it to `threads.Spawn`. The copy is said to escape. It owns copies of the variables it captured, taken at that moment, just as copying a struct copies the strings inside it. Its updates persist from one call to the next, but the function that created it doesn't see them, and the copy doesn't see that function's later changes.",
        "code": "package main;\n\nimport \"io\";\n\nfunc counter() func() int {\n    count := 0;\n    return func() int {\n        count++;\n        return count;\n    };\n}\n\nfunc twice(f func()) {\n    f();\n    f();\n}\n\nfunc main() {\n    a := counter();\n    b := counter();\n    first := a();\n    second := a();\n    io.Println(first, second, b());\n\n    total := 0;\n    twice(func() { total++; });\n    io.Println(total);\n\n    p := &total;\n    twice(func() { *p += 1; });\n    io.Println(total);\n}",
        "note": "",
        "after": "Each call of `counter` returns a closure with its own `count`, which lives as long as that closure does. The first call to `twice` receives a copy, so it increments its own `total` and the one in `main` stays 0. To share state with an escaping closure, capture a pointer instead, as the second call does. The variable it points to must still exist whenever the closure uses it.\n\nCopying an escaped closure copies its captured variables again, so `c2 := c;` gives `c2` its own state, starting from `c`'s current values."
      },
      {
        "id": "closure-lifetimes",
        "title": "How long captured variables live",
        "text": "A captured variable is released at the end of its block, like any other local variable. So that a closure can never outlive what it shares, storing a closure into a variable declared in an outer block copies it, as if it escaped. Inside the block, that closure then works on its own copies and keeps them after the block ends.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    f: func() int;\n    {\n        n := 0;\n        f = func() int { n++; return n; };\n        f();\n        f();\n        io.Println(n);\n    }\n    io.Println(f());\n}",
        "note": "Methods cannot yet be used as values: `item.Describe` without parentheses is not allowed. Wrap the call in a function literal instead.",
        "after": "The same applies to the variables of an `if`, `for`, or `switch` initializer, and to the variables of a `switch` or `match` clause: each belongs to its own scope.\n\nAn escaped closure's captured variables are released along with the function value that holds them: when its variable goes out of scope or is reassigned, when the struct or collection holding it is released, or when the thread it was given to finishes. In a function that contains `defer`, captured variables are instead kept until the function returns, because deferred calls may still use them.\n\n`new(F)` for a function type `F` allocates a heap slot for a closure and returns a `*F`. You can call it directly, without dereferencing: `p(args)` calls `*p`. Like every `new` allocation, the slot isn't released automatically; `free(p)` releases the closure and then the slot."
      },
      {
        "id": "defer",
        "title": "defer",
        "text": "`defer` schedules a function call to run when the surrounding function returns, however it returns. The call's arguments are evaluated immediately, when the `defer` statement runs; only the call itself is postponed. Deferred calls run in reverse order, so the most recently deferred runs first. This makes `defer` the natural place for cleanup that must not be forgotten, such as closing a file or unlocking a mutex.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    defer io.Println(\"first\");\n    defer io.Println(\"second\");\n    io.Println(\"working\");\n}",
        "note": "",
        "after": "The return value is computed before deferred calls run. Deferred calls also run while a panic is unwinding the stack, which is how `recover` works; see the errors page. When a deferred call passes a fixed buffer (`buffer<T, N>`) to a sized-buffer parameter or directly as a C variadic argument, it borrows the caller's storage only when the expression is statically stable (such as a variable, pointer dereference, or pointer-origin cast view); unstable locations (elements of dynamic, runtime-sized, or length-erased arrays, map entries, or temporaries) are copied at defer registration."
      }
    ]
  },
  {
    "slug": "language/packages-and-imports",
    "group": "Language guide",
    "title": "Packages & imports",
    "description": "Split a program across files and directories, import other packages, and control what each package exports.",
    "sections": [
      {
        "id": "packages",
        "title": "One directory, one package",
        "text": "A package is a directory of `.oc` files. Every file in the directory must start with the same `package` declaration, and together they behave like one unit: functions, types, and globals declared in any of the files can be used from all of them, including private (lowercase) ones. Each subdirectory is a separate package.\n\nThe compiler always works on whole packages. Pointing a command at one file, as in `ocean run main.oc`, selects the entire directory containing it. Files whose names end in `_test.oc` are the exception: they hold tests and are only compiled by `ocean test` and `ocean check`.\n\nOnly a package named `main` that you build directly becomes a program. Any other package builds into a library object, and a function named `main` in an imported package is just an ordinary function.",
        "code": "",
        "note": ""
      },
      {
        "id": "modules",
        "title": "Modules",
        "text": "A module is a project: a directory tree with an `ocean.mod` file at its root. The file gives the module a name, usually where its source is hosted, such as `example.com/app`. Packages inside the module are imported by the module name followed by their directory path. Create the file with `ocean mod init example.com/app`; the tooling page describes it in full.",
        "code": "// file: ocean.mod\nmodule example.com/app\n\nocean 0.1\n// file: main.oc\npackage main;\n\nimport \"io\";\nimport \"example.com/app/greeting\";\n\nfunc main() {\n    io.Println(greeting.Message());\n}\n// file: greeting/greeting.oc\npackage greeting;\n\nfunc Message() string {\n    return \"Hello from \" + name();\n}\n\nfunc name() string {\n    return \"greeting\";\n}",
        "note": "",
        "after": "`main.oc` sits at the module root and `greeting/greeting.oc` in a subdirectory. Because `example.com/app/greeting` lies inside the current module, the compiler finds it on disk; nothing has to be published. Inside the module you may also write the shorter module-relative path, `import \"greeting\";`.",
        "links": [
          {
            "label": "Modules and dependencies",
            "href": "/docs/tooling/packages/"
          }
        ]
      },
      {
        "id": "exports",
        "title": "Exported and private names",
        "text": "By default, top-level functions, globals, types, methods, and enum variants whose names start with an uppercase letter are exported, and lowercase ones are private to their package. Struct fields are exported by default so callers can read and construct them, while `extern` and `extern func` declarations are package-private by default regardless of capitalization.\n\nThe `@export` and `@private` attributes override these defaults on top-level declarations, methods, `extern` and `extern func` declarations, enum variants, and named struct fields. Marking a struct field `@private` hides it from other packages: external callers cannot read, write, address, or pass it in a composite literal, though empty literals (`T{}`) and keyed literals that omit private fields still work and zero-initialize them. Marking a lowercase function `@export` exports it without renaming it, and `@private` hides an uppercase declaration inside its package.",
        "code": "// file: ocean.mod\nmodule example.com/app\n\nocean 0.1\n// file: vault/vault.oc\npackage vault;\n\nstruct Box {\n    Label string;\n    @private secret int;\n}\n\nfunc Open(label string, secret int) Box {\n    return Box{Label: label, secret: secret};\n}\n\nfunc (b Box) Value() int {\n    return b.secret;\n}\n// file: main.oc\npackage main;\n\nimport \"io\";\nimport \"example.com/app/vault\";\n\nfunc main() {\n    b := vault.Open(\"answer\", 42);\n    io.Println(b.Value());\n}",
        "note": "",
        "after": "`@export` and `@private` control Ocean package visibility only; they do not change C or linker symbol linkage. Combining both on the same declaration is a compile error, and neither is allowed on union fields or anonymous-record fields.",
        "links": [
          {
            "label": "Attributes",
            "href": "/docs/language/attributes/"
          }
        ]
      },
      {
        "id": "import-forms",
        "title": "Import forms",
        "text": "An import makes a package available in the current file only; each file lists the imports it uses. By default you refer to an imported package by its declared package name, which does not have to match the last part of its path. The exception is a package at the root of another module, which is named after the last part of the module path.",
        "code": "",
        "note": "",
        "after": "Dot imports save typing but can make it unclear where a name comes from, and two dot-imported packages that export the same name make that name ambiguous. Blank imports are for packages whose global initializers do work you need.",
        "table": {
          "headers": [
            "Form",
            "Effect"
          ],
          "rows": [
            [
              "`import \"io\";`",
              "Use the package as `io.Println(…)`"
            ],
            [
              "`import \"example.com/app/greeting\" as hello;`",
              "Choose your own qualifier: `hello.Message()`"
            ],
            [
              "`import . \"example.com/app/greeting\";`",
              "Use exported names without a qualifier: `Message()`"
            ],
            [
              "`import _ \"example.com/app/setup\";`",
              "Load and initialize the package without using its names"
            ]
          ]
        }
      },
      {
        "id": "use",
        "title": "Bringing names into scope with use",
        "text": "`use` brings specific declarations from an imported package—or variants from an enum—into the current file or block without importing an entire package into file scope. Write a single item, a braced group (with optional `as` aliases), or `*` for every accessible member.",
        "code": "package main;\n\nimport \"io\";\nimport \"math\";\n\nuse math.{Sqrt as root};\n\nenum Signal { Stop, Go }\n\nfunc describe(s Signal) string {\n    use Signal.*;\n    return match (s) {\n        Go => \"go\",\n        Stop => \"stop\",\n    };\n}\n\nfunc main() {\n    io.Println(root(25.0));\n    io.Println(describe(Signal.Go));\n}",
        "note": "",
        "after": "`use` works at file scope (where `@target` is also allowed) and inside any block, taking effect immediately after the semicolon through the end of that scope. Block-level `use` bindings can shadow outer names; duplicate bindings in the same scope are errors. `use` introduces no new package dependency, storage, or re-export, and original qualified names such as `math.Sqrt` remain usable. Elsewhere, `use` is an ordinary identifier (so a struct field or variable may still be named `use`)."
      },
      {
        "id": "resolution",
        "title": "Where imports come from",
        "text": "The compiler looks for an import path in three places: packages inside the current module, the standard library (in the installation's `src` directory, or wherever `OCEAN_SRC` points), and external modules declared in `ocean.mod` and fetched ahead of time with `ocean fetch`. External dependencies are covered on the packages and modules tooling page.",
        "code": "",
        "note": ""
      },
      {
        "id": "methods-ownership",
        "title": "Methods belong to their type's package",
        "text": "Methods can only be declared in the package that defines their receiver type, though they may be in any file of it. You cannot add methods to a type imported from another package. If you need extra behavior for an imported type, define a new type based on it in your package, with `type Local other.Type;`, and give that type methods. An alias, `type Local = other.Type;`, is just another name for the imported type and cannot receive methods.",
        "code": "",
        "note": ""
      },
      {
        "id": "init-order",
        "title": "Initialization order and errors",
        "text": "Imported packages are initialized before the packages that import them. Inside a package, global variables are initialized file by file in filename order, and in declaration order within each file. Import cycles, two files disagreeing about the package name, conflicting declarations, and use of another package's private names are all compile-time errors.",
        "code": "",
        "note": ""
      },
      {
        "id": "target-blocks",
        "title": "Conditional compilation with @target",
        "text": "Some code only makes sense on certain platforms: a C function that exists only on Linux, a path separator, a page size. `@target(selectors)` selects code for matching targets only. Attach it to a `package` declaration to select the whole file, to an `import` or top-level declaration, or to a grouping block `@target(selectors) { … }` at file scope or inside a function.",
        "code": "package main;\n\nimport \"io\";\n\n@target(linux, macos) { kind := \"unix-like\"; }\n@target(windows) { kind := \"windows\"; }\n@target(wasm) { kind := \"webassembly\"; }\n\nfunc main() {\n    io.Println(kind);\n    @target(!windows) {\n        // statements for every target except Windows\n    }\n}",
        "note": "",
        "after": "A selector is an architecture (`x86_64`, `aarch64`, `riscv64`, or `wasm`), an operating system (`linux`, `macos`, `windows`, or `js`), an exact pair such as `aarch64/linux`, or `native` for every target except WebAssembly. `@target` applies when any of its positive selectors matches the target (or it has none) and none of its `!` selectors does, so `@target(linux, macos, !aarch64)` means Linux or macOS, but not on AArch64.\n\nTarget blocks open no scope: the contents of a block that applies belong to the surrounding file or function, as if written there. That is why `kind` above is visible in `main`, and why two blocks that never apply together can declare the same name. Code that doesn't apply must still parse (with valid attribute and selector syntax), and is dropped before imports and names are resolved, so it can use functions and types that only exist on its targets. Blocks can be nested.\n\nSince most builds only check the code for one target, run `ocean check --all-targets` to check a package once for every supported target, without needing their toolchains.",
        "links": [
          {
            "label": "Attributes",
            "href": "/docs/language/attributes/"
          },
          {
            "label": "Platform-specific files",
            "href": "/docs/tooling/packages/#section-target-files"
          }
        ]
      }
    ]
  },
  {
    "slug": "language/strings",
    "group": "Language guide",
    "title": "Strings",
    "description": "Immutable byte strings, indexing and slicing, building text, byte arrays, and Unicode.",
    "sections": [
      {
        "id": "basics",
        "title": "What a string is",
        "text": "A `string` is an immutable sequence of bytes. String literals are stored as UTF-8, so text in any language works, but the string itself knows nothing about characters: `len(text)` counts bytes, and indexing gives you a byte. `text.length` is another way to get the same count.\n\nBecause strings are immutable, you never modify one in place. Operations such as concatenation produce a new string, and assigning it to the variable replaces the old one.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    word := \"héllo\";\n    io.Println(len(word), \" \", word[0], \" \", word[1:3]);\n}",
        "note": "",
        "after": "`héllo` has five characters but six bytes, because `é` takes two bytes in UTF-8. `word[0]` is the byte `104` (the letter `h`) as an `i8`. Slicing with `word[1:3]` selects bytes 1 and 2, which happen to form `é`. Slicing in the middle of a multi-byte character produces invalid UTF-8, so be careful when working with non-ASCII text."
      },
      {
        "id": "building",
        "title": "Building strings",
        "text": "`+` joins two strings, and `+=` appends to a string variable. A single byte, such as a character literal, can also be added to either end: `text + '!'`. To turn other values into text, use `io.Sprint`, which formats anything `io.Println` can print, or `io.Sprintf`, which fills `{}` placeholders.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    count := 3;\n    text := \"Ocean has \" + io.Sprint(count);\n    text += \" seas\";\n    text = text + '!';\n    io.Println(text);\n}",
        "note": ""
      },
      {
        "id": "comparing",
        "title": "Comparing strings",
        "text": "`==` and `!=` compare the full contents of two strings, so two separately built strings with the same text are equal. `<`, `<=`, `>`, and `>=` order strings byte by byte; see the operators page for the exact rule.",
        "code": "",
        "note": ""
      },
      {
        "id": "slicing",
        "title": "Slicing",
        "text": "`text[start:end]` produces a new string containing the bytes from index `start` up to, but not including, `end`. Leave out `start` to begin at zero or `end` to go to the end: `text[:3]`, `text[3:]`. The bounds must satisfy `0 <= start <= end <= len(text)`; anything else stops the program with a bounds error.",
        "code": "",
        "note": ""
      },
      {
        "id": "iterating",
        "title": "Iterating over bytes",
        "text": "A `range` loop over a string visits it one byte at a time, giving the index and the byte. To find a character, compare bytes against character literals.",
        "code": "package main;\n\nimport \"io\";\n\nfunc countSpaces(text string) int {\n    count := 0;\n    for (_, b := range text) {\n        if (b == ' ') count++;\n    }\n    return count;\n}\n\nfunc main() {\n    io.Println(countSpaces(\"a b c\"));\n}",
        "note": ""
      },
      {
        "id": "bytes",
        "title": "Strings and byte arrays",
        "text": "When you need to change bytes, copy the string into a byte array, which is a dynamic array of `i8`. Assigning a string to a `[]i8` variable makes an independent copy, and casting the array back with `-> string` copies it again. `text.array()` also returns a copy of the bytes, as a fixed-size array.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    text := \"hello\";\n    bytes: []i8 = text;\n    bytes[0] = 'H';\n    io.Println(bytes -> string);\n}",
        "note": "",
        "after": "Changes to `bytes` never affect `text`. Printing a byte array directly shows its numbers, such as `[72, 101, 108, 108, 111]`; cast it to `string` to print it as text."
      },
      {
        "id": "common-tasks",
        "title": "Common string tasks",
        "text": "The `strings` package searches, splits, joins, trims, and replaces text, and `strings.Builder` assembles long strings efficiently. `strconv` converts integers to and from text in any base, and `unicode/utf8` steps through the characters of a UTF-8 string. `io.Sprint(value)` turns any value into text, and `io.ParseInt(text)` and `io.ParseFloat(text)` read numbers back, reporting failures as a `Result`.",
        "code": "package main;\n\nimport \"io\";\nimport \"strings\";\n\nfunc main() {\n    parts := strings.Split(\"ocean,sea,wave\", \",\");\n    io.Println(parts);\n    io.Println(strings.ToUpper(strings.Join(parts, \"-\")));\n}",
        "note": "",
        "links": [
          {
            "label": "The strings package",
            "href": "/docs/library/strings/"
          },
          {
            "label": "The strconv package",
            "href": "/docs/library/strconv/"
          },
          {
            "label": "The unicode and utf8 packages",
            "href": "/docs/library/unicode/"
          }
        ]
      },
      {
        "id": "c-strings",
        "title": "Strings and C",
        "text": "Ocean strings are not terminated by a zero byte. When you pass text to a C function, pass `text.data` (a raw pointer to the bytes) and add the terminator yourself, for example `\"hello\\0\".data`. The C interop page covers this in detail.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "language/collections",
    "group": "Language guide",
    "title": "Arrays",
    "description": "Fixed-size arrays, growable dynamic arrays, slicing, concatenation, and bounds checking.",
    "sections": [
      {
        "id": "overview",
        "title": "Two kinds of arrays",
        "text": "Ocean has two array types, and choosing between them is mostly a question of whether the length can change.\n\nA fixed-size array, `[n]T`, holds exactly `n` elements of type `T`. Its length never changes, and its elements are stored directly in the variable (on the stack, for a local). A dynamic array, `[]T`, can grow and shrink: it stores its elements in heap memory and has methods such as `append` and `pop`.\n\nThe brackets always come before the element type. Code written with the older `int[]` and `int[3]` spellings no longer compiles; `ocean fix` updates it.\n\nBoth kinds are values. Assigning an array, passing it to a function, or returning it copies every element, so two variables never secretly share the same array. Every array also checks its indexes: reading or writing outside the array stops the program with an error that shows the offending line and a call trace.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "Compiler & CLI: ocean fix",
            "href": "/docs/tooling/cli/#section-fix"
          }
        ]
      },
      {
        "id": "fixed",
        "title": "Fixed-size arrays",
        "text": "Declare a fixed array with its length in the type: `scores: [3]int;` starts as three zeros. Initialize it with a list in braces; missing elements are filled with zeros. When the length comes from the list itself, write `[...]int{…}`, or let a plain `:=` infer it. The length can also be a runtime value, as in `buffer: [n]int;`, in which case the array is still fixed once created.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    padded: [3]int = {1, 2};\n    counted := [...]int{4, 5};\n    inferred := {6, 7, 8};\n    n := 4;\n    sized: [n]int;\n    io.Println(len(inferred), \" \", padded, \" \", len(counted), \" \", len(sized));\n}",
        "note": ""
      },
      {
        "id": "constant-lengths",
        "title": "Constant lengths",
        "text": "The length of a fixed array in a global, a struct field, or a type declaration must be known when the program is compiled. Besides a number, a constant length can be a `const` integer global whose initializer is itself constant (`N`, or `pkg.N` from another package), `sizeof` of a type with a fixed layout, a cast of a constant length to an integer type, or arithmetic and bitwise operators combining them. A local variable's length can be any integer expression, evaluated once at its declaration.",
        "code": "package main;\n\nimport \"io\";\n\nRows: const int = 3;\n\nstruct Header { tag u8; length u32; }\n\ngrid: [Rows * 2]int;                 // const global arithmetic\nraw: buffer<u8, sizeof(Header)>;     // sizeof\nsmall: [300 -> u8]int;               // a cast wraps: 300 as a u8 is 44\n\nfunc main() {\n    io.Println(len(grid), \" \", len(raw), \" \", len(small));\n}",
        "note": "",
        "after": "A type cannot contain its own size, so `struct S { b buffer<u8, sizeof(S)>; }` is an error, and `sizeof` of a type parameter is not constant. A negative length is a compile-time error for a constant and a runtime error otherwise."
      },
      {
        "id": "array-param",
        "title": "Accepting arrays of any length",
        "text": "To write a function that accepts a fixed array of any length, use the parameter type `array<T>`. A `[n]T` of any length can be passed to it. `array<T>` describes arrays but cannot create one: construct a `[n]T` and pass it.",
        "code": "package main;\n\nimport \"io\";\n\nfunc total(values array<int>) int {\n    sum := 0;\n    for (_, v := range values) {\n        sum += v;\n    }\n    return sum;\n}\n\nfunc main() {\n    io.Println(total([3]int{1, 2, 3}), \" \", total([...]int{4, 5}));\n}",
        "note": ""
      },
      {
        "id": "dynamic",
        "title": "Dynamic arrays",
        "text": "A dynamic array, `[]T`, starts empty unless you give it elements. Create one with a literal, `[]int{1, 2}`, with `make([]int)`, or just by declaring `items: []int;`. It grows as you add to it.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    items := make([]int);\n    items.append(3, 4);       // [3 4]\n    items.prepend(1);         // [1 3 4]\n    items.add(1, 2);          // insert 2 at index 1: [1 2 3 4]\n    io.Println(items, \" \", items.length);\n\n    last := items.pop();      // removes and returns 4\n    first := items.remove(0); // removes and returns 1\n    io.Println(last, \" \", first, \" \", items, \" \", items.contains(3));\n}",
        "note": "",
        "after": "Removing from an empty array, or with an invalid index, is a bounds error. When a dynamic array runs out of room it at least doubles its capacity, so appending one element at a time is efficient on average.\n\n`contains` uses Ocean's normal equality, so strings and structs match by content and NaN never matches. It checks each element in turn.",
        "table": {
          "headers": [
            "Operation",
            "Effect"
          ],
          "rows": [
            [
              "`append(values...)`",
              "Add values at the end"
            ],
            [
              "`prepend(values...)`",
              "Add values at the start"
            ],
            [
              "`add(index, values...)`",
              "Insert values before `index`"
            ],
            [
              "`remove(index)`",
              "Remove and return the element at `index`"
            ],
            [
              "`pop()`",
              "Remove and return the last element"
            ],
            [
              "`array()`",
              "Return a fixed-size copy of the current elements"
            ],
            [
              "`contains(value)`",
              "Report whether any element is equal to `value`"
            ],
            [
              "`length`, `capacity`",
              "Number of elements, and the number of elements that fit before more memory is needed"
            ]
          ]
        }
      },
      {
        "id": "indexing",
        "title": "Indexing and checked reads",
        "text": "`items[i]` reads or writes element `i`, counting from zero. An index outside the array is a runtime error that stops the program. When an index might be out of range, use the two-value form instead: `value, ok := items[i];` gives the element and `true`, or the type's default value and `false`, without stopping.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    items := []int{10, 20};\n    value, ok := items[5];\n    io.Println(value, \" \", ok);\n}",
        "note": ""
      },
      {
        "id": "slicing",
        "title": "Slicing",
        "text": "`items[start:end]` copies the elements from `start` up to but not including `end` into a new dynamic array. Either bound may be left out: `items[:2]`, `items[1:]`, `items[:]`. The slice is a separate array, so changing it does not change the original. The bounds must satisfy `0 <= start <= end <= len(items)`.",
        "code": "",
        "note": ""
      },
      {
        "id": "concatenation",
        "title": "Joining arrays with +",
        "text": "`a + b` produces a new array containing the elements of `a` followed by those of `b`. A single element can be added to either end as well: `items + 5` and `0 + items`. Adding to a fixed-size array builds a larger one: a `[2]int` plus one element is a `[3]int`. `+=` works only on a writable dynamic array, where `items += 5` appends in place and `items += more` appends a whole array. Using `+=` on a fixed-size array is a compile error, so write `bigger := fixed + 5;` instead.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    first := []int{1, 2};\n    joined := first + []int{3, 4};\n    first += 5;\n    io.Println(joined, \" \", 0 + first);\n}",
        "note": ""
      },
      {
        "id": "nested",
        "title": "Arrays of arrays",
        "text": "Array types read left to right: `[2]int` is \"an array of two ints\", so `[3][2]int` is \"three arrays of two ints\". The first index selects one of the three inner arrays. For rows of varying length, use a dynamic array of dynamic arrays, `[][]int`.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    grid: [3][2]int;\n    io.Println(len(grid), \" \", len(grid[0]));\n\n    rows := [][]int{[]int{1, 2}, []int{3}};\n    rows[1].append(4);\n    io.Println(rows);\n}",
        "note": ""
      },
      {
        "id": "literals",
        "title": "Brace lists without a type",
        "text": "A brace list with no type in front, `{…}`, takes its type from wherever it is going: the declared type of a variable, the parameter of a function or method it is passed to, the result type of a `return`, a field or element of another literal, a map key, or the other operand of a comparison. The destination can be a struct, union, fixed array, sized buffer, dynamic array, or map.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Point { x int; y int; }\n\nfunc origin() Point { return {0, 0}; }\nfunc total(p Point) int { return p.x + p.y; }\n\nfunc main() {\n    points: []Point;\n    points.append({x: 1});\n    io.Println(total({3, 4}), \" \", origin(), \" \", points);\n}",
        "note": "For historical reasons, `[5]int` used as an expression on its own (without braces) creates a dynamic array of five zeros. Use `values: [5]int;` or `[5]int{}` when you want a fixed-size array.",
        "after": "Where there is no such destination, as in `values := {1, 2, 3};`, or when the destination is an interface or a generic type parameter, the list becomes a fixed array whose length is its entry count and whose element type is the type of the first entry. `{}` on its own cannot be typed that way. You can always write the type in front, as in `[]int{1, 2}`."
      },
      {
        "id": "data",
        "title": "The size and data fields",
        "text": "Every array has two low-level fields. `.size` is the number of bytes its elements occupy, so `len(items)` equals `items.size / sizeof(element type)`. `.data` is a raw pointer to the first element, used when passing an array's contents to C code. Indexing through `.data` is not bounds-checked. Assigning `items.data = src` copies elements into the existing payload storage without changing `len(items)` (overlap-safe deep copy for owned elements); `src` may be an untyped `{…}` or typed array/buffer literal (zero-padded if shorter) or a buffer assignable to `buffer<const T>` (trapping if a sized buffer is shorter than `len(items)` or if `src` is `0x0` with `len(items) > 0`). The memory and C interop pages explain when to use them.",
        "code": "",
        "note": ""
      },
      {
        "id": "free",
        "title": "Releasing a dynamic array early",
        "text": "A dynamic array's memory is released automatically when its variable goes out of scope. If you are finished with a large array sooner, `free(items)` releases it immediately and leaves the variable empty. The array must be writable storage, such as a variable or a field you can assign to. Using a local variable after freeing it is a compile error until you assign it a new value, such as `items = {};`. A closure cannot free an array or string variable it captures.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "language/maps",
    "group": "Language guide",
    "title": "Maps",
    "description": "Built-in hash maps: creating them, reading safely, updating, deleting, and iterating.",
    "sections": [
      {
        "id": "create",
        "title": "Creating a map",
        "text": "`map[K]V` is a hash map from keys of type `K` to values of type `V`. Write a map literal with `key: value` pairs. A map declared without an initializer, or made with `make(map[K]V)`, starts empty and is ready to use; there is no separate \"nil map\" state.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    ages := map[string]int{\"Ada\": 36, \"Lin\": 28};\n    ages[\"Lin\"] += 1;        // update an entry\n    ages[\"Kai\"] = 3;         // insert a new one\n    delete(ages, \"Kai\");     // removing a missing key is harmless\n    io.Println(len(ages), \" \", ages[\"Ada\"] / 12, \" \", ages[\"Lin\"] - 27);\n}",
        "note": ""
      },
      {
        "id": "reading",
        "title": "Reading safely",
        "text": "Reading a key with `m[key]` alone expects the key to exist and panics if it does not. When a key might be missing, use the two-value form: `value, found := m[key];` returns the stored value and `true`, or the value type's default and `false`. Neither form adds an entry to the map.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    ages := map[string]int{\"Ada\": 36};\n    age, found := ages[\"Grace\"];\n    io.Println(age, \" \", found);\n}",
        "note": ""
      },
      {
        "id": "iterate",
        "title": "Iterating",
        "text": "A `range` loop over a map visits each key, or each key and value. The order is not specified and can differ from insertion order, so if order matters, get the keys with `m.keys()` and sort them with `sort.Strings` or `sort.Ints`. The loop walks a snapshot, so modifying the map inside the loop does not disturb the iteration.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    stock := map[string]int{\"rope\": 3, \"sail\": 1};\n    for (item, count := range stock) {\n        io.Printfln(\"{}: {}\", item, count);\n    }\n}",
        "note": ""
      },
      {
        "id": "listing",
        "title": "Listing keys and values",
        "text": "`m.keys()` returns a new dynamic array holding every key, and `m.values()` one holding every value. Both are independent copies, so changing them does not affect the map. The order is not specified, but for a map you have not changed in between, `keys()[i]` and `values()[i]` belong to the same entry. When the key or value type is an interface such as `any`, the result is a `mixed` array, because entries may hold different concrete types.",
        "code": "package main;\n\nimport \"io\";\nimport \"sort\";\n\nfunc main() {\n    stock := map[string]int{\"sail\": 1, \"rope\": 3};\n    names := stock.keys();\n    sort.Strings(&names);\n\n    total := 0;\n    for (_, count := range stock.values()) total += count;\n    io.Println(names, \" \", total);\n}",
        "note": ""
      },
      {
        "id": "keys",
        "title": "Keys and values",
        "text": "Keys are compared with Ocean's normal equality rules: strings and structs by content, pointers by address. Values can be any type, including arrays, structs, and other maps. Type modifiers are prefixes, so `map[string][]int` maps strings to dynamic arrays of integers, while `[]map[string]int` is a dynamic array of maps.\n\nInterface types, including `any`, can be used for keys, values, or both, and then each entry may hold a different concrete type: `map[any]any{1: \"one\", \"two\": 2}`. With `any` keys, numbers compare by value, so `1` and `1.0` are the same key.",
        "code": "",
        "note": ""
      },
      {
        "id": "semantics",
        "title": "Copying and limits",
        "text": "Like arrays, maps are values: assigning or passing a map copies all of its entries. Use a pointer, `*map[K]V`, to share one map. Two maps compare equal with `==` when they hold the same entries.\n\nYou cannot take the address of a map entry, because entries may move when the map grows. Printing a map directly with `io.Println` is not supported yet; loop over its entries instead.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "language/types",
    "group": "Language guide",
    "title": "Structs & methods",
    "description": "Group data in structs, attach behavior with methods, and create distinct types and aliases.",
    "sections": [
      {
        "id": "structs",
        "title": "Declaring structs",
        "text": "A struct groups named fields. Each field is a name followed by a type, and fields with the same type can share a declaration: `x, y int;`. Create a struct value with a literal, listing values in field order or naming the fields you want to set. Fields you leave out get their default values. Read and write fields with a dot.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Person {\n    name string;\n    age int;\n    visits int;\n}\n\nfunc main() {\n    ada := Person{\"Ada\", 36, 0};\n    lin := Person{name: \"Lin\"};\n    ada.age++;\n    io.Println(ada.name, \" \", ada.age, \" \", lin.visits);\n}",
        "note": "",
        "after": "A struct literal used as a function argument or return value must name its type, `Person{…}`; when assigned to a variable of known type, the type may be omitted: `p: Person = {\"Kai\", 9, 0};`. Structs can contain any type, including arrays, maps, and other structs. Types cannot contain themselves by value (directly or through structs, enums, fixed arrays, sized buffers, or aliases); use a pointer field such as `next *Node`, a dynamic array, a map, or an interface for recursive structures."
      },
      {
        "id": "copies",
        "title": "Structs are values",
        "text": "Assigning a struct copies all of its fields, including any strings, arrays, and maps inside it. The copy and the original are completely independent. To share a struct, use a pointer: `p := &ada;` and then `p.age` reads through it (no explicit `*` is needed for field access).",
        "code": "",
        "note": ""
      },
      {
        "id": "methods",
        "title": "Methods",
        "text": "A method is a function with a receiver, written in parentheses before the name. A value receiver, `(p Person)`, gets a copy of the struct. A pointer receiver, `(p *Person)`, gets the address of the original and can modify it. You call a pointer-receiver method on an ordinary variable without writing `&`; Ocean takes the address for you.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Person {\n    name string;\n    age int;\n}\n\nfunc (p Person) Greeting() string {\n    return \"Hi, I'm \" + p.name + \" (\" + io.Sprint(p.age) + \")\";\n}\n\nfunc (p *Person) Birthday() {\n    p.age++;\n}\n\nfunc main() {\n    ada := Person{\"Ada\", 36};\n    ada.Birthday();\n    io.Println(ada.Greeting());\n}",
        "note": "",
        "after": "Methods follow the same export rule as everything else: `Greeting` is visible to other packages, a lowercase method would not be."
      },
      {
        "id": "value-parameters",
        "title": "Struct parameters",
        "text": "A struct can declare value parameters in parentheses after its name. They become read-only fields at the front of the struct, set once when the value is created. Later fields can use them, for example as array lengths. This is how you write a struct whose shape is chosen at creation time.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Grid(width, height int) {\n    cells [height][width]int;\n}\n\nfunc main() {\n    grid := Grid{3, 2};\n    grid.cells[1][2] = 7;\n    io.Println(grid.width, \" \", grid.height, \" \", grid.cells[1][2]);\n}",
        "note": "",
        "after": "`grid.width = 4;` would be a compile-time error: parameters can't change after construction. Because `cells` is `[height][width]int`, it holds `height` rows of `width` integers; see Arrays of arrays on the arrays page."
      },
      {
        "id": "bitfields",
        "title": "Bitfields",
        "text": "To pack several small values into as few bytes as possible, give a field a size in bits: `name Type : bits;`. Each bitfield stores only that many bits of its value. The type must be an integer type (including `varint(n)` or a type defined from one) or `bool` with a size of 1. Sizes run from 1 to 64 bits and can't exceed the width of the field's type.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Pixel {\n    red, green, blue u8 : 5;\n    visible bool : 1;\n    alpha int : 4;\n}\n\nfunc main() {\n    p: Pixel;\n    p.red = 31;\n    p.green = 40;               // keeps only the low 5 bits: 8\n    p.visible = true;\n    p.alpha = 9;                // a signed 4-bit field holds -8 to 7: reads back -7\n    io.Println(p.red, \" \", p.green, \" \", p.visible, \" \", p.alpha, \" \", sizeof(Pixel));\n}",
        "note": "",
        "after": "Adjacent bitfields share storage. They fill it in order, starting from the lowest bits, until the next one would take the group past 64 bits. An ordinary field between bitfields starts a new group. Here all five fields fit in 20 bits, so the whole struct takes 4 bytes. Writing a value that doesn't fit keeps its low bits and leaves the neighboring fields alone. Reading a signed field sign-extends it. An assignment or a prefix `++`/`--` used as a value gives back what was actually stored, so `++p.alpha` on a field holding 7 is -8. Postfix `p.alpha++` gives back the old value, 7, and still stores -8. Enum variant payloads can't contain bitfields.\n\nA bitfield has no address of its own, so `&p.red` is an error, and so is calling a method with a pointer receiver on one. If you write the type as `varint(n)` and then give the field fewer than `n` bits, as in `num varint(6) : 5;`, the compiler warns that the two sizes disagree. Defined types are exempt from the warning, so `type Nibble varint(4);` followed by `low Nibble : 3;` compiles quietly."
      },
      {
        "id": "unions",
        "title": "Unions",
        "text": "A `union` is declared like a struct, but all of its fields share the same bytes, starting at offset 0. It is as large as its largest field. Writing one field changes what every other field reads, and reading a field reinterprets whatever bytes are there. Ocean does not record which field was written last; when you need to know, keep a separate tag, or use an enum instead.",
        "code": "package main;\n\nimport \"io\";\n\nunion Value {\n    integer int;\n    floating float;\n}\n\nfunc main() {\n    v := Value{floating: 1.0};\n    io.Println(v.integer);      // the same 8 bytes, read as an int\n}",
        "note": "",
        "after": "A union literal initializes at most one field, by name or positionally the first, and the rest of the bytes are zero. Equality and hashing compare a union's raw bytes. Otherwise unions behave like structs: they can have methods, be fields and elements, be boxed in `any`, and be passed to C.\n\nA union cannot copy or release data it doesn't know is there, so its fields must be plain data: booleans, numbers, pointers, buffers, and structs or unions made only of those. Strings, arrays, dynamic arrays, maps, interfaces, function values, and enums are rejected. Use `buffer<T, N>` instead of a fixed array. Unions cannot have type parameters, value parameters, or bitfields."
      },
      {
        "id": "anonymous",
        "title": "Anonymous structs and unions",
        "text": "`struct { … }` and `union { … }` can be written directly as a type, without declaring a name: for a variable, a parameter, a result, an element, or a field. As a field type they give a nested member, as in C.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Shape {\n    kind int;\n    size union { radius float; sides struct { w float; h float; }; };\n}\n\nfunc pair<T>(a, b T) struct { first T; second T; } {\n    return {a, b};\n}\n\nfunc main() {\n    p := pair<int>(1, 2);\n    v := struct { a int; b string; }{a: 1, b: \"x\"};\n    s := Shape{kind: 1};\n    s.size.sides.w = 2.0;\n    io.Println(p.first + p.second, \" \", v.b);\n}",
        "note": "",
        "after": "Two anonymous types are the same type when they have the same kind, field names, field types, and modifiers, wherever they are written, even in different packages. They are never the same as a named struct. Their fields follow the rules of named structs and unions, except that array lengths in them must be number literals. They can use the type parameters of an enclosing generic declaration, as `pair` does above: `pair<int>` returns exactly `struct { first int; second int; }`. Anonymous types have no methods.\n\n`type Name struct { … }` (or `union`) is another way to declare a named struct, the same as `struct Name { … }`, and `type Name = struct { … };` gives an anonymous type a shorter name."
      },
      {
        "id": "blank-fields",
        "title": "Blank fields",
        "text": "A field named `_` is padding: it takes up space and alignment like any field, but has no name, so nothing can read or write it. Blank fields are zeroed, copied along with their struct, and ignored by equality, hashing, printing, and reflection. A positional literal skips them, so `Reserved{1, 64}` below sets `version` and `size`.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Reserved {\n    version u16;\n    _ buffer<u8, 6>;\n    size int;\n}\n\nfunc main() {\n    r := Reserved{1, 64};\n    io.Println(r, \" \", sizeof(Reserved));\n}",
        "note": "",
        "after": "Blank fields are mostly used to reproduce a C struct's layout exactly, including bytes C reserves for later use. They must be plain data, as union fields must. A blank bitfield, such as `_ u8 : 2;`, is that many padding bits between bitfields."
      },
      {
        "id": "pack-align",
        "title": "Packed and aligned records and fields",
        "text": "Normally each field starts at the next offset that is a multiple of its alignment, and the struct's size is rounded up to its largest alignment, as in C. Two attributes change this. `@pack` on a field gives it alignment 1, so it starts right after the previous field with no padding. `@align(n)` on a field raises its placement alignment to at least `n`, a power of two from 1 to 4096, and `@pack @align(n)` sets it to exactly `n`.\n\nBoth attributes also apply to a whole `struct` or `union`. `@pack struct` packs every immediate field (without recursing into nested records). `@align(n) struct` raises the record's overall alignment to at least `n` and rounds its size up to match without moving its internal fields, which is distinct from aligning the first field.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Header { tag u8; @pack length u32; @align(16) body buffer<u8, 16>; }\n@pack struct Wire { kind u8; id u64; }\nstruct Line { @align(64) counter int; }\n@pack @align(16) struct Packet { tag u8; value u32; }\n\nfunc main() {\n    h: Header;\n    h.length = 7;\n    h.length += 1;\n    io.Println(sizeof(Header), \" \", sizeof(Wire), \" \", sizeof(Line), \" \", sizeof(Packet), \" \", h.length);\n}",
        "note": "",
        "after": "In `Header`, `length` sits at offset 1 instead of 4, and `body` starts at 16. `Wire` has no padding at all. `Packet` has alignment and size 16 while `value` still sits at offset 1. These match GCC and Clang's `packed` and `aligned(n)` attributes on members and records, which is what they are mainly for: matching the layout of C structs, file formats, and network packets. Heap allocations are aligned to 16 bytes, or to the allocated type's alignment when that is larger, so only values of over-aligned types pay for the extra space.\n\nA packed field may have any type. A field whose guaranteed alignment is below its natural alignment can be read, written, and updated with `+=` or `++` directly, but it has no usable address: `&h.length`, calling a pointer-receiver method on it, and converting a sized buffer stored in it to a pointer, or passing it to a sized-buffer parameter, are compile errors. A pointer to the whole struct is fine. Deferring `append`, `delete`, or `free` on a packed field is also an error; copy it to a local first.\n\n`@pack` and `@align(n)` on a bitfield apply to the storage unit it shares with its neighbors: `struct { c u8; @pack a i32 : 20; }` stores `a` in the 3 bytes after `c`. Because attributes live in the `@name` namespace, `pack` and `align` remain ordinary identifiers for variables and fields.",
        "links": [
          {
            "label": "Attributes",
            "href": "/docs/language/attributes/"
          },
          {
            "label": "Matching packed and aligned layouts in C",
            "href": "/docs/c-interop/structs/#section-layout"
          }
        ]
      },
      {
        "id": "defined-types",
        "title": "Defining new types",
        "text": "`type Name Existing;` defines a new type with the same representation as an existing one but its own identity. A `UserID` defined from `int` is not interchangeable with `int` or with another type defined from `int`; converting requires a cast. This catches mix-ups, such as passing a user ID where an order ID is expected. Defined types can have their own methods.",
        "code": "package main;\n\nimport \"io\";\n\ntype UserID int;\n\nfunc (id UserID) Label() string {\n    return \"user #\" + io.Sprint(id -> int);\n}\n\nfunc main() {\n    id := 42 -> UserID;\n    io.Println(id.Label());\n}",
        "note": ""
      },
      {
        "id": "aliases",
        "title": "Aliases",
        "text": "`type Name = Existing;` creates an alias: another name for exactly the same type. Aliases need no casts and share their target's methods. They are useful for shortening long types, such as `type Callback = func(int) bool;`.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "language/enums",
    "group": "Language guide",
    "title": "Enums & match",
    "description": "Model values that can be one of several variants, each with its own data, and take them apart with match.",
    "sections": [
      {
        "id": "declaring",
        "title": "Declaring an enum",
        "text": "An enum lists the variants a value can be. Each variant can carry its own data: nothing (a unit variant), a list of positional values (a tuple variant), named fields (a record variant), or a fixed value set in the declaration. Variants belong to their enum, so two enums can reuse the same variant names. You can write them qualified (`Shape.Circle`), with a leading dot (`.Circle`) whenever the enum type is known from context, or unqualified after bringing them into scope with `use`.",
        "code": "package main;\n\nimport \"io\";\n\nenum Shape {\n    Dot,\n    Circle(float),\n    Rect{w, h int},\n}\n\nfunc main() {\n    io.Println(Shape.Dot);\n    io.Println(Shape.Circle(1.5));\n    io.Println(Shape.Rect{w: 2, h: 3});\n}",
        "note": "",
        "after": "Enums are not integers in disguise. A fixed variant, declared as `One := 1` or `Red: []int = {255, 0, 0}`, is still a variant that carries that value, not a numeric constant. The data inside a variant can't be modified after creation."
      },
      {
        "id": "contextual",
        "title": "Contextual variants",
        "text": "Whenever the compiler already knows the enum type—from a variable's type, assignment target, function parameter or return type, `match` or `switch` subject, `==`/`!=` sibling, ternary branch, or map key—you can omit the enum name and write a leading dot: `.Red`, `.Circle(1.5)`, or `.Rect{w: 2, h: 3}`. Lookup is confined to that expected enum and never searches across unrelated enums.",
        "code": "package main;\n\nimport \"io\";\n\nenum Color { Red, Green, Blue }\n\nfunc next(c Color) Color {\n    if (c == .Red) return .Green;\n    return c == .Green ? .Blue : .Red;\n}\n\nfunc main() {\n    c: Color = .Red;\n    io.Println(next(c));\n    counts := map[Color]int{.Red: 1, .Green: 2};\n    io.Println(counts[.Green]);\n}",
        "note": "",
        "after": "The enum type must be known statically: `x := .Red;` and `.Red == .Blue` are errors because neither side names an enum. For an `Optional<Color>`, a leading dot selects variants of `Optional` itself (`.none` or `.value(.Red)`), not `Color` directly."
      },
      {
        "id": "match",
        "title": "Taking enums apart with match",
        "text": "`match` checks which variant a value holds and runs the matching arm. Patterns can use qualified names (`Shape.Circle(r)`), leading-dot names (`.Circle(r)`), or `use`-bound variants. Tuple patterns bind positions (using `_` to ignore a position), and record patterns bind named fields (or `alias = field`). Separate multiple patterns with `|` when they bind the same names with identical types. `_ =>` (or the enum name, `Shape =>`) is the default arm.\n\n`match` works both as a **statement** (each arm is a statement or block) and as an **expression** (arms are comma-separated values). Incomplete coverage is a warning on a `match` statement and a compile-time error on a `match` expression.",
        "code": "package main;\n\nimport \"io\";\n\nenum Shape {\n    Dot,\n    Circle(float),\n    Rect{w, h int},\n}\n\nenum Input {\n    Down(int, int),\n    Up(int, int),\n    Leave,\n}\n\nfunc area(s Shape) float {\n    return match (s) {\n        .Circle(r) => 3.0 * r * r,\n        .Rect{width = w, height = h} => (width * height) -> float,\n        _ => 0.0,\n    };\n}\n\nfunc firstX(e Input) int {\n    match (e) {\n        .Down(x, _) | .Up(x, _) => return x;\n        .Leave => return 0;\n    }\n}\n\nfunc main() {\n    io.Println(area(.Circle(1.0)), area(.Rect{w: 2, h: 3}), area(.Dot));\n    io.Println(firstX(.Up(10, 20)));\n}",
        "note": "",
        "after": "When every arm of an exhaustive `match` statement returns, the compiler knows the function can't fall off the end."
      },
      {
        "id": "testing-variants",
        "title": "Checking, unpacking, and extracting a single variant",
        "text": "To test or extract a single variant without a full `match`, call the variant name directly on the enum value with zero arguments (`e.V()`).\n\n- **Unit variants** return `bool` and never panic (`event.Load()`). - **Single-field tuple and fixed-payload variants** return the payload value (`key := event.Key();`). - **Multi-field tuple variants** return multiple values (`dx, dy := move.Move();`). - **Record variants** return an immutable payload record (`c := click.Click();`, with `c.x` and `c.y`).\n\nPointer values auto-dereference through any number of `*T` / `*const T` layers. Calling a non-unit variant on a value holding a different variant raises a caller-attributed recoverable panic (interceptable with `defer` + `recover()`, and subject to `forward panic`). Bare `e.V` without `()` is a compile-time error; you can still compare tags with `shape == .Circle` (or values with `shape == .Circle(1.0)`).\n\nFor fallible unpacking without panicking, place an unparenthesized non-unit extraction call in an `if` or `for` header—optionally followed by a `; guard` expression:\n\n- `if (dx, dy := move.Move())` binds `dx` and `dy` only when `move` holds `.Move`; the bindings are in scope for the optional `; guard` and the `if` body, and excluded from `else`. - `for (c := nextEvent().Click(); c.y > 0)` repeats while the variant matches and the guard holds, with fresh per-iteration bindings.\n\nBuilt-in `Result<V, E>.error()` participates in conditional unpacking (`if (err := res.error())`) as well as `try`.",
        "code": "package main;\n\nimport \"io\";\n\nenum Event {\n    Load,\n    Move(int, int),\n    Click{x, y int},\n}\n\nfunc main() {\n    move := Event.Move(7, 8);\n    dx, dy := move.Move();\n\n    click := Event.Click{x: 1, y: 9};\n    if (c := click.Click(); c.y > 0) {\n        io.Println(dx, dy, c.x, c.y);\n    }\n}",
        "note": ""
      },
      {
        "id": "methods",
        "title": "Methods on enums",
        "text": "Enums can have methods, with value or pointer receivers, just like structs. A method may not share its name with a variant or a record field of its enum.",
        "code": "package main;\n\nimport \"io\";\n\nenum Light { Red, Amber, Green }\n\nfunc (l Light) CanGo() bool {\n    return l == Light.Green;\n}\n\nfunc main() {\n    io.Println(Light.Green.CanGo(), Light.Red.CanGo());\n}",
        "note": ""
      },
      {
        "id": "generic-enums",
        "title": "Generic enums",
        "text": "An enum can take type parameters, written in angle brackets after its name. When creating a value you supply the type arguments, `Tree<int>.Node(5)`. In patterns and extractions the type arguments can be left out, because they are known from the value being matched. Each set of type arguments makes a distinct type.",
        "code": "",
        "note": ""
      },
      {
        "id": "optional",
        "title": "Optional<T>",
        "text": "`Optional<T>` is a built-in generic enum for a value that may be absent. It has two variants, `.none` and `.value(x)`. `none` is equal to `null`, so you can assign `null` to an optional and test `opt == null`. An optional declared without a value is `.none`.\n\nWhere an `Optional<T>` is expected (such as a return value, assignment, or parameter), a plain `T` value wraps automatically into `.value(x)`. Implicit wrapping applies to a single layer only—an `int` does not double-wrap into `Optional<Optional<int>>`.\n\n`hasValue()` reports whether a value is present, `unwrap()` returns it (panicking on `.none`), `try` propagates `.none` (or runs a diverging `else` branch), and `if (x := o.value())`, `o.none()`, or `match` handles both cases explicitly.",
        "code": "package main;\n\nimport \"io\";\n\nfunc find(items []string, wanted string) Optional<int> {\n    for (i, item := range items) {\n        if (item == wanted) return i;\n    }\n    return null;\n}\n\nfunc main() {\n    items := []string{\"rope\", \"sail\", \"oar\", \"net\"};\n    if (index := find(items, \"net\").value()) {\n        io.Println(\"found \", index);\n    }\n    if (find(items, \"anchor\").none()) io.Println(\"missing\");\n}",
        "note": "",
        "after": "The other built-in enum, `Result<V, E = string>`, carries either a value or an error. It is the standard way to report recoverable errors, and has its own section on the errors page alongside `Error` and `try`.",
        "links": [
          {
            "label": "Errors, Result, and try",
            "href": "/docs/language/errors/"
          }
        ]
      }
    ]
  },
  {
    "slug": "language/errors",
    "group": "Language guide",
    "title": "Errors",
    "description": "Report recoverable failures with Result, stop on bugs with panic, and recover when you must.",
    "sections": [
      {
        "id": "two-kinds",
        "title": "Two kinds of failure",
        "text": "Ocean separates failures you expect from failures that indicate a bug.\n\nAn expected failure, such as a missing file or text that isn't a number, is returned as a value of the built-in type `Result<T>`. The caller decides what to do about it. The standard library reports all recoverable errors this way.\n\nA failure that should never happen, such as an index out of range or a broken assumption, is a panic. A panic prints a message, the source location, and a call trace, then ends the program with exit status 1 unless something recovers it.",
        "code": "",
        "note": ""
      },
      {
        "id": "result",
        "title": "Error and Result<V, E = string>",
        "text": "`Error` is a built-in interface requiring a single method: `String() string`. `string` itself implements `Error`, so plain error messages work out of the box, and any custom struct or enum with a `String() string` method can be used as an error type.\n\n`Result<V, E Error = string>` is a built-in enum with two variants: `.value(x)` holds a successful value of type `V`, and `.error(e)` holds an error of type `E` (constrained by `Error`, defaulting to `string`—so `Result<V>` is identical to `Result<V, string>`). Use `Result<V, Error>` when a function may return several different error types. It has methods for the common ways of handling it.",
        "code": "",
        "note": "",
        "after": "`unwrapOrElse` takes a plain value, not a function, and that value is always evaluated, even when the result is a success.",
        "table": {
          "headers": [
            "Method",
            "On a value",
            "On an error"
          ],
          "rows": [
            [
              "`unwrap()`",
              "Returns the value",
              "Panics with `e.String()`"
            ],
            [
              "`unwrapOrElse(fallback)`",
              "Returns the value",
              "Returns `fallback`"
            ],
            [
              "`unwrapOrZero()`",
              "Returns the value",
              "Returns the type's default value"
            ],
            [
              "`hasError()`",
              "`false`",
              "`true`"
            ],
            [
              "`error()`",
              "Panics",
              "Returns the error value (`E`)"
            ]
          ]
        }
      },
      {
        "id": "handling",
        "title": "Handling a Result",
        "text": "Use `unwrap()` when an error really is unexpected and stopping is the right response, as in a quick script. When you can do something sensible instead, check `hasError()`, use a fallback, unpack with `if (v := res.value())` / `if (err := res.error())`, or `match` on the two variants.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    io.Println(io.ParseInt(\"42\").unwrap());\n    io.Println(io.ParseInt(\"forty\").unwrapOrElse(0));\n\n    match (io.ParseInt(\"seven\")) {\n        .value(n) => io.Println(n);\n        .error(message) => io.Printfln(\"could not read \\\"seven\\\": {}\", message);\n    }\n}",
        "note": ""
      },
      {
        "id": "try",
        "title": "Propagating errors, absence, and enum variants with try",
        "text": "Prefix `try` unwraps a `Result<V, E>`, an `Optional<T>`, or an unparenthesized non-unit enum variant extraction call (`try e.V()`, including `try r.error()`)—either returning early from the enclosing function on failure or transferring control through a diverging `else` statement.\n\n- On a `Result<V, E>`, `try r` yields `V` on `.value(v)` and returns `.error(e)` on failure. Without `else`, the enclosing function must return a single `Result<W, F>` where `E` converts safely to `F` (identical types, boxing a concrete error into `Error`, or statically widening an interface). - On an `Optional<T>` or an unparenthesized non-unit `e.V()`, `try` yields the payload (including multi-value tuple payloads `w, h := try e.Resize();`) and, without `else`, returns `.none` if the function returns a single `Optional<U>`, or executes `return;` if the function has no results or all named results (preserving their current values). - With `else`, `try expr else Statement` works in **any** function signature (for example inside `main()` or a loop): the `else` statement must diverge (`return`, `break`, `continue`, `goto`, `panic`, or a diverging block). On a direct `Result<V, E>`, you can bind the error with `else (err)` (or discard it with `else (_)`) in scope for the `else` branch. `try ... else` attaches to variable declarations, plain assignments, or standalone expression statements.\n\nPostfix operations bind tighter than `try`: `try f().g()` applies `try` to the result of `g()`, while `(try f()).g()` calls `g()` on the unwrapped payload.",
        "code": "package main;\n\nimport \"io\";\n\nfunc ratio(a, b string) Result<float> {\n    top := try io.ParseFloat(a);\n    bottom := try io.ParseFloat(b);\n    if (bottom == 0) return .error(\"cannot divide by zero\");\n    return .value(top / bottom);\n}\n\nfunc firstPositive(o Optional<int>) (value int, found bool) {\n    value = -1;\n    v := try o;\n    if (v <= 0) return;\n    return v, true;\n}\n\nfunc parseOrLog(text string) int {\n    n := try io.ParseInt(text) else (err) {\n        io.Println(\"fallback: \", err);\n        return 0;\n    }\n    return n;\n}\n\nfunc main() {\n    io.Println(ratio(\"3\", \"2\").unwrap());\n    if (msg := ratio(\"1\", \"0\").error()) io.Println(\"error: \", msg);\n    v, ok := firstPositive(null);\n    io.Println(v, \" \", ok);\n    _ = parseOrLog(\"nope\");\n}",
        "note": "",
        "after": "`try` is a normal early return, not a panic: registered `defer` calls run as usual, and any expression or defer registration that depends on a failing `try` is skipped."
      },
      {
        "id": "returning",
        "title": "Custom error types",
        "text": "To return structured errors, implement `String() string` on your error type and pass it as the second type argument to `Result`, or box it into `Result<T, Error>`.",
        "code": "package main;\n\nimport \"io\";\n\nenum ParseError { Invalid }\n\nfunc (e ParseError) String() string {\n    return \"invalid input\";\n}\n\nfunc parsePositive(n int) Result<int, ParseError> {\n    if (n <= 0) return .error(.Invalid);\n    return .value(n);\n}\n\nfunc checked(n int) Result<bool, Error> {\n    v := try parsePositive(n);\n    return .value(v > 10);\n}\n\nfunc main() {\n    if (checked(-1) == .error(err)) io.Println(err.String());\n}",
        "note": ""
      },
      {
        "id": "panic",
        "title": "panic",
        "text": "`panic \"message\";` stops the current function and starts unwinding the call stack. Deferred calls run on the way out. If nothing recovers, the program prints `Panic:` with the message, the file, line, and column, the offending source line, and a call trace, then exits with status 1. The message must be a string. Because a panic never returns, a function may end in a panic instead of a `return`.\n\nThe runtime raises the same kind of error for problems it detects, such as an out-of-range array index, a missing map key, integer division or remainder by zero, or a negative shift count. Those reports work without debug symbols or source files, because the compiler embeds the needed source snippets in the executable.",
        "code": "",
        "note": ""
      },
      {
        "id": "return-panic",
        "title": "return panic: blaming the caller",
        "text": "Often a function panics because it was called incorrectly. `return panic \"message\";` reports the panic at the place where the current function was called, rather than inside it, so the diagnostic points at the code that needs fixing. The full call trace is still shown.",
        "code": "package main;\n\nimport \"io\";\n\nfunc check(n int) int {\n    if (n < 0) return panic \"negative input\";\n    return n;\n}\n\nfunc main() {\n    io.Println(check(-1));    // the panic is reported here\n}",
        "note": "",
        "after": "`return panic` skips the deferred calls of the function it appears in. `forward panic` extends this through helper layers: write `forward panic return helper();`, or `forward panic { first(); second(); }` around several statements, and a `return panic` coming out of those calls is reported at your caller instead. Only panics that originate from `return panic` are forwarded; an ordinary `panic` keeps its own location. Owned arguments and receivers captured by skipped deferred calls are still released."
      },
      {
        "id": "recover",
        "title": "Recovering from a panic",
        "text": "`recover()` stops a panic, but only when it is called directly inside a deferred function while that panic is unwinding. It returns the panic message as an `any` holding a `string`. In any other situation it returns `null`. After recovery, the function that panicked returns normally to its caller: named results keep their current values, and other results are default values.",
        "code": "package main;\n\nimport \"io\";\n\nfunc divide(a, b int) (result int) {\n    defer func() {\n        message := recover();\n        if (message != null) {\n            io.Println(\"recovered: \", message.(string));\n            result = -1;\n        }\n    }();\n    if (b == 0) panic \"division by zero\";\n    return a / b;\n}\n\nfunc main() {\n    io.Println(divide(1, 0));\n}",
        "note": "",
        "after": "Recover from panics sparingly. A deferred cleanup that needs to run is a good use; using panics for ordinary error handling is not, because `Result` makes those paths visible in function signatures."
      }
    ]
  },
  {
    "slug": "language/interfaces",
    "group": "Language guide",
    "title": "Interfaces & any",
    "description": "Describe behavior with interfaces, hold any value with any, and recover concrete types with assertions and type switches.",
    "sections": [
      {
        "id": "interfaces",
        "title": "Declaring and satisfying interfaces",
        "text": "An interface lists method signatures. Any type that has those methods satisfies the interface automatically; there is no `implements` declaration. A variable of an interface type can hold a value of any satisfying type, and calling a method on it runs the concrete type's method.",
        "code": "package main;\n\nimport \"io\";\n\ninterface Shape {\n    Area() float;\n    Name() string;\n}\n\nstruct Square { side float; }\nstruct Circle { radius float; }\n\nfunc (s Square) Area() float { return s.side * s.side; }\nfunc (s Square) Name() string { return \"square\"; }\nfunc (c Circle) Area() float { return 3.14 * c.radius * c.radius; }\nfunc (c Circle) Name() string { return \"circle\"; }\n\nfunc report(shape Shape) {\n    io.Println(shape.Name(), \" \", shape.Area());\n}\n\nfunc main() {\n    report(Square{2.0});\n    report(Circle{1.0});\n}",
        "note": "",
        "after": "In an interface, parameter names are optional (`Scale(float) float`), and the `func` keyword before a method is allowed but not required."
      },
      {
        "id": "pointer-methods",
        "title": "Pointer receivers",
        "text": "If a type's methods use a pointer receiver, only a pointer to it satisfies the interface: store `&value`, not `value`. Calls through the interface then modify the original. Methods with value receivers work on a copy of the value stored in the interface.",
        "code": "",
        "note": ""
      },
      {
        "id": "any",
        "title": "any",
        "text": "`any` is the interface with no methods, so every value satisfies it. Use it when a function must accept values of many unrelated types, as `io.Println` does. A value of type `any` has no methods you can call; to use it, find out its concrete type first.\n\nInterface values, including `any`, can be `null`, and that is their default value. Calling a method on a null interface panics.",
        "code": "",
        "note": ""
      },
      {
        "id": "assertions",
        "title": "Type assertions",
        "text": "`value.(Type)` extracts the concrete value from an interface (unboxing to a concrete type uses assertions or type switches, not `->` casts). If the value holds some other type, the program stops, so only assert this way when you know the type. Narrowing one interface type to another can use `value -> NarrowInterface`, which preserves `null` and traps if a non-null value does not satisfy the narrower interface.\n\nTo test the type instead, assign the assertion to two names: `msg, ok := value.(string);`. The second name is a `bool` that reports whether the value held that type. When it is `false`, the first name holds the type's zero value and the program keeps running. The two-name form also works with `=` and in an `if` initializer. To choose between several types, use a type switch.",
        "code": "package main;\n\nimport \"io\";\n\nfunc show(value any) {\n    if (msg, ok := value.(string); ok) {\n        io.Println(\"text \" + msg);\n        return;\n    }\n    io.Println(\"not text\");\n}\n\nfunc main() {\n    show(\"hi\");\n    show(42);\n}",
        "note": ""
      },
      {
        "id": "type-switch",
        "title": "Type switches",
        "text": "A type switch, `switch (v := value.(type))`, tests the value's concrete type against each case in order. In a case that names a single type, `v` has that type. In a case listing several types, and in `default`, `v` keeps the original interface type.",
        "code": "package main;\n\nimport \"io\";\n\nfunc describe(value any) string {\n    switch (v := value.(type)) {\n        case int:\n            return \"number \" + io.Sprint(v);\n        case string:\n            return \"text \" + v;\n        default:\n            return \"something else\";\n    }\n}\n\nfunc main() {\n    io.Println(describe(4));\n    io.Println(describe(\"hi\"));\n    io.Println(describe(true));\n}",
        "note": ""
      },
      {
        "id": "arrays",
        "title": "Arrays of interface values",
        "text": "An array whose element type is an interface, such as `[]Shape`, is uniform by default: every element must have the same concrete type. To hold different types in one array, mark it `mixed`. A `mixed []any` can hold anything.",
        "code": "package main;\n\nimport \"io\";\n\ninterface Named { Name() string; }\nstruct Square {}\nstruct Circle {}\nfunc (s Square) Name() string { return \"square\"; }\nfunc (c Circle) Name() string { return \"circle\"; }\n\nfunc main() {\n    shapes: mixed []Named = {Square{}, Circle{}};\n    for (_, shape := range shapes) {\n        io.Println(shape.Name());\n    }\n    anything := mixed []any{1, \"two\", true};\n    anything.append(3.5);\n}",
        "note": "",
        "after": "A variadic `...any` parameter is a `mixed []any`, which is why `io.Println(1, \"two\")` works."
      },
      {
        "id": "type-lists",
        "title": "Type-list interfaces",
        "text": "Instead of methods, an interface can contain a list of types separated by `|`. Such an interface is satisfied by exactly those types. Prefix a type with `~` to also accept defined types built on it: `~int` matches `int` and `type UserID int`, but not narrower types such as `i32`. Type lists are mostly used as constraints for generics, described on the next page, but they can also be used directly as parameter types.",
        "code": "interface Number { int | float }\ninterface IntLike { ~int }",
        "note": "An interface contains either methods or one type list, never both."
      }
    ]
  },
  {
    "slug": "language/generics",
    "group": "Language guide",
    "title": "Generics",
    "description": "Write functions, structs, and methods that work across many types, and constrain what those types may be.",
    "sections": [
      {
        "id": "functions",
        "title": "Generic functions",
        "text": "Type parameters are written in angle brackets after a function's name. Each parameter can have a constraint that limits which types are allowed; without one, any type is allowed. When calling a generic function you must supply the type arguments explicitly: Ocean does not infer them.",
        "code": "package main;\n\nimport \"io\";\n\nfunc larger<T int | float>(a, b T) T {\n    return a > b ? a : b;\n}\n\nfunc indexOf<T>(items array<T>, wanted T) int {\n    for (i := 0; i < len(items); i++) {\n        if (items[i] == wanted) return i;\n    }\n    return -1;\n}\n\nfunc main() {\n    io.Println(larger<int>(3, 9), \" \", larger<float>(1.5, 0.5));\n    io.Println(indexOf<string>([...]string{\"a\", \"b\"}, \"b\"));\n}",
        "note": "",
        "after": "Every type supports `==` and `!=`, so `indexOf` works for any `T`. Other operators are allowed only if the constraint guarantees them for every permitted type: `int | float` allows arithmetic and ordering, while an unconstrained `T` allows only equality. The compiler checks generic function bodies even if they are never called."
      },
      {
        "id": "constraints",
        "title": "Constraints",
        "text": "A constraint can be an interface with methods (the type must have those methods), a type-list interface or an inline type list such as `int | float`, a `~T` underlying-type match, or a generic struct or enum family as described below. Type parameters that share a constraint can be grouped, as in `<K, V any>`, and trailing parameters may declare defaults, as in `enum Result<V, E Error = string>`. Leaving the constraint off is the same as writing `any`.",
        "code": "",
        "note": ""
      },
      {
        "id": "structs",
        "title": "Generic structs",
        "text": "Structs take type parameters the same way. Every use of the struct names its type arguments, such as `Stack<string>`. Methods of a generic struct name the parameters in the receiver, `(s *Stack<T>)`, and can use `T` throughout.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Stack<T> {\n    items []T;\n}\n\nfunc (s *Stack<T>) Push(value T) {\n    s.items.append(value);\n}\n\nfunc (s *Stack<T>) Pop() T {\n    return s.items.pop();\n}\n\nfunc (s Stack<T>) Size() int {\n    return len(s.items);\n}\n\nfunc main() {\n    names: Stack<string>;\n    names.Push(\"a\");\n    names.Push(\"b\");\n    io.Println(names.Size(), \" \", names.Pop());\n}",
        "note": ""
      },
      {
        "id": "methods",
        "title": "Generic methods",
        "text": "A method can declare its own type parameters after its name, in addition to those of its receiver. They need different names, and, as with functions, you supply them at each call.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Box<T> { value T; }\n\nfunc (b Box<T>) Pair<U>(other U) (T, U) {\n    return b.value, other;\n}\n\nfunc main() {\n    box := Box<int>{3};\n    number, flag := box.Pair<bool>(true);\n    io.Println(number, \" \", flag);\n}",
        "note": ""
      },
      {
        "id": "families",
        "title": "Struct families",
        "text": "The bare name of a generic struct, without type arguments, stands for every version of it. As a parameter type or constraint, `Box` accepts `Box<int>`, `Box<string>`, and so on, while `Box<int>` accepts only that one. Combine this with a type switch to handle particular versions specially. List specific cases before general ones, since cases are tried in order.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Box<T> { value T; }\n\nfunc inspect(box Box) int {\n    switch (b := box.(type)) {\n        case Box<int>:\n            return b.value;\n        default:\n            return 0;\n    }\n}\n\nfunc main() {\n    io.Println(inspect(Box<int>{5}), \" \", inspect(Box<string>{\"x\"}));\n}",
        "note": ""
      },
      {
        "id": "zero",
        "title": "Default values in generic code",
        "text": "`zero(T)` gives the default value of a type parameter, which is handy for initializing a result or resetting a value whose type you don't know in advance.",
        "code": "package main;\n\nimport \"io\";\n\nfunc reset<T>(value *T) {\n    *value = zero(T);\n}\n\nfunc main() {\n    count := 42;\n    reset<int>(&count);\n    io.Println(count);\n}",
        "note": "Generic code is specialized: the compiler produces a separate copy for each set of type arguments you use, so there is no runtime cost for genericity itself. Type arguments always use angle brackets; square brackets are reserved for indexing and map types."
      }
    ]
  },
  {
    "slug": "language/memory",
    "group": "Language guide",
    "title": "Memory & pointers",
    "description": "How Ocean manages memory without a garbage collector, and how to share and allocate data with pointers.",
    "sections": [
      {
        "id": "ownership",
        "title": "Values own their data",
        "text": "Ocean has no garbage collector. Instead, every variable owns its value outright. Strings, dynamic arrays, and maps store their contents in heap memory, and that memory belongs to exactly one variable. When the variable goes out of scope (when its block ends, or the function returns early, or a loop exits) the compiler releases the memory automatically. When you assign a new value to a variable, the old contents are released.\n\nThis is why assignment, argument passing, and returns copy: if two variables shared the same storage, it would be unclear which one should free it. A copy is fully independent, including all the data nested inside it.\n\nFunction values follow the same rules. A closure that leaves the function that created it owns copies of the variables it captured, and that storage is released with the function value. Variables captured by a closure that stays local are ordinary locals, released at the end of their block (or, in a function that contains `defer`, when the function returns). See the closures section of the functions page.",
        "code": "",
        "note": ""
      },
      {
        "id": "pointers",
        "title": "Pointers",
        "text": "A pointer holds the address of a value. `&x` takes the address of `x`, giving a `*T` (pointer to `T`). `*p` reaches the value it points at, for reading or writing. Field access works directly through a pointer to a struct: `p.name` means `(*p).name`.\n\nPointers do not own what they point to. Copying a pointer copies only the address, so both copies refer to the same value. Use a pointer when you want several parts of a program to see and modify the same value.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Account { balance int; }\n\nfunc deposit(account *Account, amount int) {\n    account.balance += amount;\n}\n\nfunc main() {\n    savings := Account{5};\n    alias := &savings;\n    deposit(&savings, 2);\n    io.Println(savings.balance, \" \", alias.balance);\n}",
        "note": "",
        "after": "A pointer to a local variable is valid only while that variable exists. Don't return the address of a local, and don't keep one after its block has ended. When data must outlive the function that creates it, allocate it with `new`.\n\nRead pointer and array types from left to right. `*[]int` is a pointer to a dynamic array of integers, while `[]*int` is a dynamic array of pointers.\n\nUse `p + n`, `n + p`, or `p - n` to move a pointer by `n` elements of its pointee type. For example, if `p := &items[0]`, then `*(p + 1)` accesses the second item. The operators `+=`, `-=`, `++`, and `--` update the pointer. Subtracting two pointers of the same type into one array gives the signed element distance. Pointer arithmetic performs no bounds checks.\n\n`ip: *int = 5;` and `ip := 5->(*int);` both initialize a pointer to address `0x5`. Use an explicit cast for integer addresses in reassignments and function arguments, as in `ip = 5->(*int)` or `f(5->(*int))`. Only dereference an address when it points to a live value of the right type."
      },
      {
        "id": "read-only",
        "title": "Read-only pointers",
        "text": "`*const T` is a pointer through which the value can be read but not changed. Assigning through it, incrementing through it, calling a pointer-receiver method, or freeing it are compile errors, while reading, copying the value out, calling value-receiver methods, and pointer arithmetic all work. A `*T` converts to `*const T` automatically, so a function that takes `*const T` accepts any pointer and promises not to change what it points at.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Account { balance int; }\n\nfunc (a Account) report() int { return a.balance; }\n\nfunc show(account *const Account) {\n    io.Println(account.balance, \" \", account.report());\n}\n\nfunc sum(values buffer<const int>, count int) int {\n    total := 0;\n    for (i := 0; i < count; i++) total += values[i];\n    return total;\n}\n\nfunc main() {\n    savings := Account{5};\n    show(&savings);\n    items := []int{1, 2, 3};\n    io.Println(sum(items.data, len(items)));\n}",
        "note": "",
        "after": "`buffer<const T>` is the read-only form of an unsized buffer, and any buffer (sized or not) of `T` converts to it. Together they are C's `const T *`. Any pointer converts to `*const void`.\n\nThe value is read-only through the pointer, not immutable: other code holding a `*T` can still change it, and reads see the current value. Going from `*const T` back to `*T` takes an explicit cast, `p -> (*T)`, which deliberately drops the protection. Read-only is also shallow: if the value holds a pointer field, what that field points at can still be changed. The address of a `const` global is a `*const T`, and the `.data` of a const array or string is a `buffer<const T>`. `*const T` is a type of its own, so a boxed `*const T` asserts as `*const T`, not as `*T`."
      },
      {
        "id": "new-free",
        "title": "new and free",
        "text": "`new(T)` allocates a value of type `T` on the heap, sets it to `zero(T)`, and returns a `*T`. The memory stays allocated until you release it with `free(pointer)`. Ocean never frees it for you, because a pointer doesn't own its target: forgetting to call `free` leaks the memory. `free` releases the value and anything it owns, such as strings and arrays inside a struct, but it does not follow pointer fields. Calling `free(&local)` or `free(&global)` is a compile-time error. `free(p)` leaves the pointer value unchanged and invalidates all aliases to that allocation; the compiler does not track freed raw pointers, so accessing a released allocation or freeing it twice is undefined behavior.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Node {\n    value int;\n    next Optional<*Node>;\n}\n\nfunc main() {\n    first := new(Node);\n    first.value = 1;\n\n    second := new(Node);\n    second.value = 2;\n    second.next = Optional<*Node>.value(first);\n\n    cur := Optional<*Node>.value(second);\n    for (cur != null) {\n        n := cur.unwrap();\n        io.Println(n.value);\n        cur = n.next;\n    }\n    free(second);\n    free(first);\n}",
        "note": ""
      },
      {
        "id": "null",
        "title": "Non-nullable pointers and Optional<*T>",
        "text": "Raw pointers (`*T` and `*void`) and unsized buffers (`buffer<T>`) are non-nullable: `null` cannot be assigned to or compared with them. An uninitialized pointer (or `zero(*T)`) holds address zero (`0x0`), which is a valid machine address on flat-memory targets and corresponds directly to C's `NULL`.\n\nWhen a pointer may be absent, wrap it in `Optional<*T>`, as in the linked list above. An uninitialized `Optional<*T>` starts as `none` (which equals `null`), and `null` can be assigned to and compared with it. Only interfaces, `any`, `Optional<T>`, and unions can be `null`, and `p := null` is not allowed because `null` requires an explicit nullable type.",
        "code": "",
        "note": "When calling C `extern` functions, pass `zero(*void)` (or `zero(*T)`) for C `NULL`, and test pointers returned by C with `pointer == zero(*void)` or `(pointer -> int) == 0`."
      },
      {
        "id": "buffers",
        "title": "Raw buffers",
        "text": "Most code never needs anything below arrays, but for low-level work and C interop Ocean has raw buffers. A buffer is contiguous storage with no bounds checks and no length header.",
        "code": "package main;\n\nimport \"io\";\n\nfunc fill(data buffer<int>, count int) {\n    for (i := 0; i < count; i++) {\n        data[i] = i;\n    }\n}\n\nfunc main() {\n    values := []int{0, 0, 0, 0};\n    fill(values.data, len(values));\n    io.Println(values[3]);\n}",
        "note": "",
        "after": "Indexing a buffer is never checked, so going out of range corrupts memory instead of stopping the program. A buffer's length is not passed along with it: a function that receives a buffer needs a separate count. Every array has a `.data` field that gives a raw buffer view of its elements.\n\nPassing an addressable mutable sized buffer (`buffer<T, N>`) to a `buffer<T>` or `buffer<T, N>` parameter does not copy it. The function works on the caller's storage, so its element writes are visible to the caller, and the caller still owns the buffer (non-addressable rvalues—including packed fields of temporary records such as `P{}.buf`—and map entries copy into an aligned call-scoped temporary, while addressable read-only fixed buffers and unaddressable packed fields of addressable records are rejected). A defined type over a fixed buffer (`type MyBuf buffer<T, N>;`) is an ordinary value type that passes by copy instead of borrowing. A `range` loop works over sized buffers, both `buffer<T, 4>` and runtime-sized `buffer<T, n>`, but not over unsized `buffer<T>`.\n\nRuntime `buffer<T, n>` allocations (`x: buffer<T, n>;`, or bodyless `buffer<T, n>` expressions) and `buffer<T>{…}` literals evaluated inside a function body are block-scoped stack views whose elements are zero-initialized and live until the end of the enclosing block (or function exit when `defer` is present; repeated evaluations inside a loop do not invalidate earlier live views in the same block); a `buffer<T>{…}` literal evaluated directly in a package-level global initializer has process-lifetime storage instead. Both bodyless `buffer<T, n>` allocations and unsized buffer literals are rejected when evaluated directly in an enum fixed-variant payload expression (even for an enum declared inside a function body). A runtime length `n == 0` is permitted (unlike constant `buffer<T, 0>`), while a negative length traps. Runtime-sized buffers cannot have their address taken with `&` or be captured by closures; binding or reassigning one aliases its storage and adopts its length. Returning a stack-allocated buffer as an unsized view, or assigning it to an outer-scope local or global, emits a compiler warning.",
        "table": {
          "headers": [
            "Type",
            "Meaning"
          ],
          "rows": [
            [
              "`buffer<T, 4>`",
              "Four elements of `T`, stored inline, with a length known at compile time"
            ],
            [
              "`buffer<T, n>`",
              "A runtime-sized, block-scoped buffer on the stack; its elements are zero-initialized"
            ],
            [
              "`buffer<T>`",
              "A non-nullable raw pointer to elements of `T`, with no length and no ownership (`zero(buffer<T>)` is `0x0`; use `Optional<buffer<T>>` if nullable)"
            ],
            [
              "`buffer<const T>`",
              "The same, but the elements cannot be changed through it"
            ]
          ]
        }
      },
      {
        "id": "copying-bytes",
        "title": "Copying raw bytes",
        "text": "For moving raw memory, the standard `mem` package provides `mem.Copy(source, destination, byteCount)`, which handles overlapping regions correctly. It copies bytes only; use ordinary assignment for values that own strings or arrays.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "The mem package",
            "href": "/docs/library/mem/"
          }
        ]
      }
    ]
  },
  {
    "slug": "language/attributes",
    "group": "Language guide",
    "title": "Attributes",
    "description": "Attach compiler-checked @attributes to control visibility, targets, memory layout, C ABI, inlining, deprecations, and tests.",
    "sections": [
      {
        "id": "syntax",
        "title": "Attribute syntax",
        "text": "Attributes attach compiler-checked metadata and modifiers to declarations, struct fields, enum variants, target blocks, and specific type forms. Every attribute starts with `@` followed directly by its name (no space or comment in between), with optional parenthesized compile-time arguments: `@pack`, `@align(16)`, `@deprecated(\"use NewName\")`.\n\nAttributes come before the construct they modify, in any order, and may sit on the line above it. Omit parentheses when an attribute takes no arguments (`@export()`, for example, is a syntax error). Unknown attributes, wrong argument counts or types, unsupported subjects, duplicates, and conflicting pairs such as `@export` with `@private` are all compile errors.",
        "code": "package main;\n\nimport \"io\";\n\n@abi(\"vector\")\nstruct Vec4 {\n    x, y, z, w f32;\n}\n\n@inline(\"always\")\nfunc sum(v Vec4) f32 {\n    return v.x + v.y + v.z + v.w;\n}\n\nfunc main() {\n    v := Vec4{1, 2, 3, 4};\n    io.Println(sizeof(Vec4), sum(v) -> int);\n}",
        "note": "",
        "after": "Attribute names live in their own namespace, separate from ordinary identifiers, so words like `pack`, `align`, `export`, `target`, and `test` remain free for variables, functions, and fields."
      },
      {
        "id": "reference",
        "title": "Built-in attributes",
        "text": "",
        "code": "",
        "note": "",
        "after": "On a struct field whose type is an anonymous record, attributes before the field name modify the field (`@align(16) first struct { x i32; };`), while attributes before `struct` or `union` modify the anonymous type itself (`second @align(16) struct { x i32; };`).",
        "table": {
          "headers": [
            "Attribute",
            "Valid subjects",
            "Effect"
          ],
          "rows": [
            [
              "`@export`, `@private`",
              "Top-level declarations, methods, `extern`, `extern func`, named struct fields, enum variants",
              "Override package visibility"
            ],
            [
              "`@target(selectors)`",
              "`package`, top-level declarations, imports, `{ … }` blocks",
              "Compile only for matching targets"
            ],
            [
              "`@pack`",
              "`struct`, `union`, record fields",
              "Pack fields to alignment 1"
            ],
            [
              "`@align(n)`",
              "`struct`, `union`, record fields",
              "Raise alignment to at least `n` (power of 2, 1–4096)"
            ],
            [
              "`@abi(\"vector\" | \"transparent\")`",
              "`struct` (named or anonymous)",
              "Pass as a SIMD vector or transparently as its single field"
            ],
            [
              "`@symbol(\"name\")`",
              "`extern`, `extern func`",
              "Bind or define an exact assembler-level symbol name"
            ],
            [
              "`@callconv(\"conv\")`",
              "`extern`, `extern func` declarations and types",
              "Select the foreign calling convention (`\"c\"`, etc.)"
            ],
            [
              "`@thread_local`",
              "`extern` global variables",
              "Bind a C `_Thread_local` variable"
            ],
            [
              "`@inline(\"always\" | \"never\")`",
              "Functions, methods, `extern func`",
              "Force or prevent LLVM inlining"
            ],
            [
              "`@deprecated`, `@deprecated(\"msg\")`",
              "Top-level declarations, methods, `extern`, `extern func`, named record fields, enum variants",
              "Emit a compile-time warning on every use"
            ],
            [
              "`@test`",
              "Top-level functions in `_test.oc` files",
              "Mark a function as a unit test for `ocean test`"
            ]
          ]
        }
      },
      {
        "id": "abi",
        "title": "ABI attributes: @abi(\"vector\") and @abi(\"transparent\")",
        "text": "`@abi(\"vector\")` marks a struct of identical primitive numeric lanes (`i8`–`u64`, `f16`, `bf16`, `f32`, or `f64`) with a power-of-two lane count (`>= 2`) and total size of 8, 16, 32, or 64 bytes. The struct keeps its ordinary named fields (`v.x`, `v.y`, …), takes Clang's vector alignment for `T __attribute__((vector_size(S)))`, and is passed and returned as a vector across both Ocean and C calls (including when nested in outer structs, unions, or buffers).\n\n`@abi(\"transparent\")` marks a single-field struct so it has the exact size, alignment, and passing convention of its inner field across both Ocean and C calls. It is useful for strongly typed wrapper structs that must have zero ABI overhead at C boundaries.",
        "code": "",
        "note": ""
      },
      {
        "id": "inline-deprecated",
        "title": "Inlining and deprecation warnings",
        "text": "`@inline(\"always\")` and `@inline(\"never\")` attach LLVM's `alwaysinline` or `noinline` hint to a function, method, or `extern func`.\n\n`@deprecated` and `@deprecated(\"message\")` warn at compile time whenever another declaration refers to the marked function, type, variable, field, method, or enum variant, pointing at the use site and including the optional message. References inside the deprecated declaration itself, or inside another `@deprecated` declaration, do not warn.",
        "code": "@deprecated(\"use ComputeV2 instead\")\nfunc Compute(x int) int {\n    return x * 2;\n}",
        "note": "",
        "links": [
          {
            "label": "Exported and private names",
            "href": "/docs/language/packages-and-imports/#section-exports"
          },
          {
            "label": "Conditional compilation",
            "href": "/docs/language/packages-and-imports/#section-target-blocks"
          },
          {
            "label": "Packed and aligned records",
            "href": "/docs/language/types/#section-pack-align"
          },
          {
            "label": "Migrating older syntax",
            "href": "/docs/tooling/cli/#section-migrate"
          }
        ]
      }
    ]
  },
  {
    "slug": "language/inline-assembly",
    "group": "Language guide",
    "title": "Inline assembly",
    "description": "Embed architecture-specific assembly in a function, select it per platform, and exchange values with Ocean variables.",
    "sections": [
      {
        "id": "blocks",
        "title": "Assembly blocks",
        "text": "Inside a function, `asm architecture { … }` embeds assembly instructions. The architecture is required and is one of `x86_64`, `aarch64`, `riscv64`, or `wasm`. Add `/linux`, `/macos`, or `/windows` to restrict a block to one operating system. Blocks that don't match the target are left out without being assembled, so one function can contain a version for each platform. Blocks that match run in source order.",
        "code": "package main;\n\nfunc main() {\n    asm x86_64/linux {\n        nop\n    }\n    asm aarch64 {\n        nop\n    }\n}",
        "note": "",
        "after": "x86-64 assembly uses Intel syntax; AArch64 and RISC-V use the standard LLVM assembler syntax. Put each instruction on its own line: on macOS AArch64, `;` starts a comment, so anything after it on the line is ignored. Comments are `#` on x86-64 and RISC-V, `//` on AArch64, and `/* … */` on all of them."
      },
      {
        "id": "operands",
        "title": "Reading and writing variables",
        "text": "Write `${name}` to refer to an Ocean variable. Each placeholder is a memory operand of the variable's width, not a register, so use an instruction of the matching width. The variable must be an initialized scalar (a number, boolean, or pointer); collections, structs, and expressions can't be operands.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    value := 7;\n    asm x86_64 {\n        mov rax, ${value}\n        add rax, 3\n        mov ${value}, rax\n    }\n    io.Println(value);\n}",
        "note": "",
        "after": "On AArch64 and RISC-V, a block can refer to at most four distinct variables; x86-64 has no such limit. Using the same variable several times counts once. WebAssembly blocks do not support operands yet.\n\nOn x86-64, each operand is a stack slot that holds a copy of the variable during the block and is written back afterwards. If the block also changes the variable's own storage through a pointer, that change wins over anything written to the slot."
      },
      {
        "id": "rules",
        "title": "Rules for safe blocks",
        "text": "The compiler assumes a block may change any ordinary register and memory, so you don't need to save general-purpose registers. You must, however, leave certain registers alone: `rbp` on x86-64, `x18` and `x29` on AArch64, and `gp`, `tp`, and `s0` on RISC-V. When a block uses operands, the compiler uses AArch64 `x9`–`x15` and RISC-V `t3`–`t6` to address them, so preserve those too.\n\nEach block starts with an aligned stack. Restore the stack pointer exactly before the block ends, follow the platform calling convention if you call native functions, and never return, jump out of the block, or unwind through it. Use numeric local labels, because a block may be duplicated.\n\nOnly instructions the target supports are accepted; there is no CPU-feature selection. Assembly errors are reported by Clang during `ocean check` or `ocean build`.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "c-interop/calling-c",
    "group": "C interop",
    "title": "Calling C functions",
    "description": "Declare C functions with extern, call them with extern.name, pass strings, pointers, and variadic arguments, and share declarations between packages.",
    "sections": [
      {
        "id": "overview",
        "title": "How Ocean talks to C",
        "text": "Ocean compiles to native code with the C calling convention available on every target, so it can call C libraries directly, with no wrapper code. You describe each C function with an `extern` declaration, and the linker finds it when the program is built. The pages in this section cover the whole boundary:",
        "code": "",
        "note": "",
        "after": "For a large C library you rarely write the declarations yourself: `ocean cgen` reads the C headers and writes an Ocean package that declares everything for you.",
        "links": [
          {
            "label": "Calling C functions (this page)",
            "href": "/docs/c-interop/calling-c/"
          },
          {
            "label": "C types in Ocean",
            "href": "/docs/c-interop/types/"
          },
          {
            "label": "Structs and unions",
            "href": "/docs/c-interop/structs/"
          },
          {
            "label": "Function pointers and C variables",
            "href": "/docs/c-interop/callbacks-and-variables/"
          },
          {
            "label": "Calling Ocean from C",
            "href": "/docs/c-interop/calling-ocean/"
          },
          {
            "label": "Linking C libraries",
            "href": "/docs/c-interop/linking/"
          },
          {
            "label": "Generating bindings with ocean cgen",
            "href": "/docs/c-interop/cgen/"
          }
        ]
      },
      {
        "id": "extern",
        "title": "Declaring C functions",
        "text": "An `extern` declaration describes a function provided by a C library or the C runtime. It uses C's order: the result type, the name, and the parameters with their types first and optional names after. Use Ocean's type names, `void` for \"no result\", and `()` or `(void)` for no parameters. Declarations go at file scope.\n\nCall an extern function with the `extern.` prefix. Calling it by its bare name is an error, so every call that crosses into C is visible in the source.",
        "code": "package main;\n\nextern i32 puts(buffer<const i8> text);\n\nfunc main() {\n    extern.puts(\"Hello from C\\0\".data);\n}",
        "note": "",
        "after": "Extern declarations are package-wide: a declaration in any file of a package is visible as `extern.name` in all of its files. You may declare the same function again in another file, but only with the same types. Declarations of one C function in different packages must agree too, since they all bind the same C symbol."
      },
      {
        "id": "types",
        "title": "Matching the C signature",
        "text": "You are responsible for matching the C function's real signature: the compiler checks your calls against your declaration, not against the C header. The most common mistake is `int`: Ocean's `int` is 64 bits, while C's `int` is 32 bits, so declare C `int` as `i32`. The next page lists every C type and its Ocean equivalent.",
        "code": "",
        "note": "",
        "table": {
          "headers": [
            "C type",
            "Ocean type"
          ],
          "rows": [
            [
              "`int`, `unsigned int`",
              "`i32`, `u32`"
            ],
            [
              "`long long`, `size_t`",
              "`int`, `uint` (on 64-bit platforms)"
            ],
            [
              "`double`, `float`",
              "`float`, `f32`"
            ],
            [
              "`char *`",
              "`buffer<i8>`"
            ],
            [
              "`const char *`",
              "`buffer<const i8>`"
            ],
            [
              "`void *`, `const void *`",
              "`*void`, `*const void`"
            ],
            [
              "`T *`, `const T *`",
              "`*T`, `*const T`"
            ]
          ]
        },
        "links": [
          {
            "label": "C types in Ocean",
            "href": "/docs/c-interop/types/"
          }
        ]
      },
      {
        "id": "strings",
        "title": "Passing strings and arrays",
        "text": "Ocean strings and arrays are not C pointers: they carry a header. Pass their `.data` field, which is a raw pointer to their bytes or elements. C strings also need a terminating zero byte, which Ocean strings do not have, so add one: `\"text\\0\".data`, or `(text + \"\\0\").data` for a variable.\n\nA string's `.data` used as an argument is a temporary copy that is valid only during that call, so C code cannot modify the original string. This also means the `.data` of a `const` string can be passed. If C needs to keep the pointer or write into the bytes, pass the `.data` of a named `[]i8` array that outlives the call.",
        "code": "",
        "note": ""
      },
      {
        "id": "pointers",
        "title": "Pointers, void *, and NULL",
        "text": "Any typed pointer converts automatically to `*void`, and any pointer converts to `*const void`. Converting back requires a cast, written with parentheses because the target type is more than one word: `raw -> (*int)`.",
        "code": "package main;\n\nimport \"io\";\n\nextern *void malloc(uint bytes);\nextern void free(*void memory);\n\nfunc main() {\n    raw := extern.malloc(sizeof(int) -> uint);\n    if ((raw -> int) == 0) panic \"allocation failed\";\n    number := raw -> (*int);\n    *number = 42;\n    io.Println(*number);\n    extern.free(number);\n}",
        "note": "",
        "after": "Ocean pointers are non-nullable, but their default value is address zero, which is C's `NULL`. Pass `zero(*void)` (or `zero(*T)`, `zero(buffer<T>)`) where C expects `NULL`, and test a returned pointer with `(raw -> int) == 0`.\n\nDeclaring a parameter `*const T` or `buffer<const T>` (C's `const T *`) promises that the C function only reads through it. An Ocean `*T` or `buffer<T>` converts to it automatically. A pointer C returns as `const T *` comes back read-only, so Ocean code cannot write through it without an explicit cast. The memory page describes read-only pointers."
      },
      {
        "id": "variadic",
        "title": "C variadic functions",
        "text": "End the parameter list with `...` to declare a variadic C function such as `printf`. Extra arguments are passed with their Ocean types, except that C's default promotions apply: booleans and integers narrower than 32 bits are widened to C `int`, and `f32` is passed as `double`. A `varint(n)` or `varuint(n)` is widened to 32 or 64 bits. Strings, pointers, buffers, and C-compatible structs may be passed too, and an Ocean `...any` parameter can be forwarded straight into a C variadic call.",
        "code": "package main;\n\nextern i32 printf(buffer<const i8> format, ...);\n\nfunc main() {\n    extern.printf(\"%d %.1f %s\\n\\0\".data, 7 -> i32, 2.5, \"ok\\0\".data);\n}",
        "note": "C's `stdio` keeps its own output buffer, separate from Ocean's `io` package. When a program prints with both `printf` and `io.Println`, the lines can appear out of order. Call `fflush(stdout)` from C, or print through one of them only.",
        "after": "A variadic declaration needs at least one fixed parameter. Fixed buffers (`buffer<T, N>`) passed directly as C variadic arguments pass a `T *` pointer under the same borrowing, temporary-copy, and read-only/packed rules as sized-buffer parameters (boxed `any`, union, and array-spread buffers always pass a call-scoped copy); defined types over fixed buffers (`type MyBuf buffer<T, N>;`) are rejected. Calls whose argument list is only known at run time (forwarding `...any`) go through libffi, which Ocean links automatically for programs that use them."
      },
      {
        "id": "asm-labels",
        "title": "Binding a different C symbol",
        "text": "Some C functions are not linked under the name the header uses. glibc's `scanf`, for example, is really the symbol `__isoc99_scanf`, because the header redirects it with an asm label. Ocean declarations can do the same: prefix the declaration with `@symbol(\"name\")`, and the declaration is called by its Ocean name but links to that symbol.",
        "code": "package main;\n\n@symbol(\"puts\")\nextern i32 print_line(buffer<const i8> text);\n\nfunc main() {\n    extern.print_line(\"hello\\0\".data);\n}",
        "note": "",
        "after": "The label is used exactly as written. The target's C symbol prefix is not added, so on macOS, where C symbols start with an underscore, you write `@symbol(\"_puts\")`. `@symbol` also lets you call a C function whose name is an Ocean keyword or type name, such as `match` or `string`: declare it as `match_` with `@symbol(\"match\")`. `@symbol` works on `extern func` definitions as well to define an exact assembler-level symbol name. Two declarations that bind the same symbol must agree, however they are named."
      },
      {
        "id": "export-extern",
        "title": "Sharing declarations between packages",
        "text": "Without anything extra, externs are private to their package. Put `@export` before `extern` to make the declaration a member of its package under its C name, whatever its capitalization. Other packages then call it as `pkg.name(...)`, with the C calling convention, exactly as the declaring package uses `extern.name(...)`.",
        "code": "// file: ocean.mod\nmodule example.com/app\n\nocean 0.1\n// file: clib/clib.oc\npackage clib;\n\n@export extern i32 abs(i32 value);\n// file: main.oc\npackage main;\n\nimport \"io\";\nimport \"example.com/app/clib\";\n\nfunc main() {\n    io.Println(clib.abs(-3));\n}",
        "note": "",
        "after": "This is how binding packages work: one package declares a C library's interface with `@export extern`, and the rest of the program imports it. `ocean cgen` generates such packages. Inside its own package an exported extern is still only `extern.name`, so `@export extern void free(*void p);` does not hide the built-in `free` there. An exported extern is not reachable through a dot import."
      }
    ]
  },
  {
    "slug": "c-interop/types",
    "group": "C interop",
    "title": "C types in Ocean",
    "description": "The Ocean type for every C type: integers, floats, long double, _Float16, __int128, complex numbers, pointers, arrays, and enums.",
    "sections": [
      {
        "id": "integers",
        "title": "Integers and booleans",
        "text": "C's integer types have different sizes on different platforms, while Ocean's have the same size everywhere. Choose the Ocean type with the C type's size on your target. `long` is the usual trap: it is 64 bits on Linux and macOS but 32 bits on Windows and WebAssembly.",
        "code": "",
        "note": "",
        "after": "Booleans and integers narrower than 32 bits are extended to 32 bits the way C requires when they are passed. `varint(n)` and `varuint(n)` can cross the boundary only with a width C has (8, 16, 32, 64, or 128 bits); any other width is an error in the declaration. Passing an integer wider than 64 bits anywhere other than a 128-bit parameter is an error, so narrow it with `->` first.",
        "table": {
          "headers": [
            "C type",
            "Ocean type"
          ],
          "rows": [
            [
              "`bool`, `_Bool`",
              "`bool`"
            ],
            [
              "`char`, `signed char`, `unsigned char`",
              "`i8`, `i8`, `u8`"
            ],
            [
              "`short`, `unsigned short`",
              "`i16`, `u16`"
            ],
            [
              "`int`, `unsigned int`",
              "`i32`, `u32`"
            ],
            [
              "`long`, `unsigned long`",
              "`int`, `uint` (`i32`, `u32` on Windows and WebAssembly)"
            ],
            [
              "`long long`, `unsigned long long`",
              "`int`, `uint`"
            ],
            [
              "`size_t`, `ptrdiff_t`, `intptr_t`",
              "`uint`, `int`, `int` (32-bit on WebAssembly)"
            ],
            [
              "`__int128`, `unsigned __int128`",
              "`varint(128)`, `varuint(128)`"
            ],
            [
              "`int8_t` … `uint64_t`",
              "`i8` … `u64`"
            ]
          ]
        }
      },
      {
        "id": "floats",
        "title": "Floating point",
        "text": "",
        "code": "",
        "note": "",
        "after": "`f16` and `bf16` are passed exactly like C's `_Float16` and `__bf16`, including as variadic arguments, where C does not promote them.\n\n`f80` (the x87 80-bit format, available only on x86 targets) and `f128` (IEEE binary128, on every target) are passed like C's `long double` and `__float128`: directly on Linux, macOS, and WebAssembly, and through a pointer to a copy on Windows x86-64, as MinGW passes them. As variadic arguments they are not promoted, so `printf(\"%Lf\", x)` takes an `f80` on x86-64. Structs, unions, and complex numbers that hold them pass by value as Clang passes the same C aggregate of `long double` or `__float128`.\n\nA float type can only appear in a C declaration on targets where C has it. C has no 16-bit floats on WebAssembly, and no binary128 type on macOS or on Windows on ARM, so an `extern` declaration, `extern func`, or extern variable that uses one there is a compile error. Keep such declarations in a target block for the targets that have the type. 16-bit floats, `f80`, and `f128` also cannot be passed in calls whose arguments are only known at run time, because libffi has no such types.",
        "table": {
          "headers": [
            "C type",
            "Ocean type"
          ],
          "rows": [
            [
              "`float`, `double`",
              "`f32`, `float` (also written `f64`)"
            ],
            [
              "`_Float16`, `__fp16`",
              "`f16`"
            ],
            [
              "`__bf16`",
              "`bf16`"
            ],
            [
              "`long double`",
              "`f80` on x86-64, `f128` on AArch64 Linux, RISC-V, and WebAssembly, `float` on Windows on ARM and Apple silicon"
            ],
            [
              "`_Float128`, `__float128`",
              "`f128`"
            ]
          ]
        }
      },
      {
        "id": "complex",
        "title": "Complex numbers",
        "text": "`complex<T>` is C's `T _Complex`. `complex64` is `float _Complex`, `complex128` is `double _Complex`, and `long double _Complex` is `complex<f80>` or `complex<f128>`, following `long double`. They are passed and returned as Clang passes them on every target.",
        "code": "// file: ocean.mod\nmodule example.com/app\n\nocean 0.1\n\nlink m\n// file: main.oc\npackage main;\n\nimport \"io\";\n\nextern complex128 cpow(complex128 base, complex128 exponent);\n\nfunc main() {\n    z := extern.cpow(complex(1.0, 2.0), 2.0);\n    io.Println(real(z) -> int, imag(z) -> int);\n}",
        "note": "",
        "after": "`cpow` lives in the C math library, so the module's `ocean.mod` links it with `link m`. Complex arithmetic itself is part of the language, described on the variables page.",
        "links": [
          {
            "label": "Complex numbers",
            "href": "/docs/language/variables/#section-complex"
          }
        ]
      },
      {
        "id": "pointers",
        "title": "Pointers, strings, and arrays",
        "text": "",
        "code": "",
        "note": "",
        "after": "Every pointer-like type (`*T`, `*void`, unsized buffers, and `extern func` types) is one C pointer at the boundary, so you can choose whichever is most convenient. A buffer is indexable, which suits arrays and strings, while `*T` suits a single value.\n\nOcean's fixed arrays `[N]T` carry a length header and are not laid out like C arrays. Use `buffer<T, N>` for a C array inside a struct or global.\n\nA `va_list` (for functions such as `vprintf`) has a different shape on each target: `buffer<u64, 3>` on x86-64 (except Windows, where a `va_list` parameter is a `*void`), a 32-byte struct on AArch64 Linux, and `*void` elsewhere. Ocean code can receive one from C and pass it on, but cannot create one.",
        "table": {
          "headers": [
            "C type",
            "Ocean type"
          ],
          "rows": [
            [
              "`T *`",
              "`*T`"
            ],
            [
              "`const T *`",
              "`*const T`"
            ],
            [
              "`void *`, `const void *`",
              "`*void`, `*const void`"
            ],
            [
              "`char *`, `const char *`",
              "`buffer<i8>`, `buffer<const i8>`"
            ],
            [
              "`T *` used as an array",
              "`buffer<T>` (or `buffer<const T>`)"
            ],
            [
              "`T name[N]` in a struct or global",
              "`buffer<T, N>`"
            ],
            [
              "`T name[]` (unknown size)",
              "`buffer<T, 1>`, indexed past 0"
            ],
            [
              "function pointer",
              "`extern func(P...) R`"
            ],
            [
              "`va_list`",
              "received from C and passed on; see below"
            ]
          ]
        }
      },
      {
        "id": "records",
        "title": "Structs, unions, and enums",
        "text": "",
        "code": "",
        "note": "",
        "after": "Ocean `enum`s are tagged unions and cannot cross the boundary by value. Declare C enums as their integer type and the enumerators as `const` globals: `Z_OK: const i32 = 0;`. Structs and unions are described on the next page.",
        "table": {
          "headers": [
            "C type",
            "Ocean type"
          ],
          "rows": [
            [
              "`struct S`",
              "a struct with the same fields, or an opaque struct used only through pointers"
            ],
            [
              "`union U`",
              "an Ocean `union` with the same fields"
            ],
            [
              "`enum E`",
              "its underlying integer type (`i32`, `u32`, or the fixed type of `enum E : unsigned char`), with one constant per enumerator"
            ],
            [
              "`struct` with `packed` or `aligned(n)`",
              "a struct with `@pack` and `@align(n)` on the record or fields"
            ],
            [
              "vector type `T __attribute__((vector_size(S)))`",
              "a struct with `@abi(\"vector\")`"
            ]
          ]
        },
        "links": [
          {
            "label": "Structs and unions",
            "href": "/docs/c-interop/structs/"
          }
        ]
      }
    ]
  },
  {
    "slug": "c-interop/structs",
    "group": "C interop",
    "title": "Structs and unions",
    "description": "Pass structs and unions by value, match C's packed and aligned layouts, and share struct definitions with C.",
    "sections": [
      {
        "id": "by-value",
        "title": "Passing structs by value",
        "text": "A struct whose fields all have C equivalents is C-compatible, and can be passed to and returned from extern functions by value. Ocean lays it out exactly as C lays out a struct with the same fields in the same order, and passes it in registers, on the stack, or through a hidden pointer, exactly as the target's C ABI requires.",
        "code": "package main;\n\nimport \"io\";\n\nstruct Div { quot i32; rem i32; }\n\nextern Div div(i32 numerator, i32 denominator);\n\nfunc main() {\n    result := extern.div(17, 5);\n    io.Println(result.quot, result.rem);\n}",
        "note": "",
        "after": "C's `div` returns a `div_t`, which is `struct { int quot; int rem; }`. The Ocean struct needs the same field types in the same order; field names don't matter to C."
      },
      {
        "id": "compatible",
        "title": "What makes a struct C-compatible",
        "text": "A struct is C-compatible when it has at least one field and every field is one of these:",
        "code": "",
        "note": "",
        "after": "Strings, fixed arrays `[N]T`, dynamic arrays, maps, interfaces, function values, enums, bitfields, empty structs, and structs with value parameters are rejected, and the error names the offending field. A struct owns nothing that C could see, so it is copied byte for byte into and out of the call. Generic struct instances qualify when their fields do.\n\nA C-compatible struct can also be a variadic argument, passed as C passes it to a variadic function. Calls whose arguments are only known at run time (forwarding `...any`) go through libffi, which only understands naturally laid-out structs: a union, or a struct with `@pack`, `@align(n)`, `@abi(\"vector\")`, or blank fields that move a field from its natural offset, is a compile error as a fixed parameter there and a panic as a forwarded argument. Pass a pointer to such a struct instead.",
        "table": {
          "headers": [
            "Allowed field",
            "C equivalent"
          ],
          "rows": [
            [
              "`bool`, a float, an 8- to 128-bit integer",
              "the scalar of that size"
            ],
            [
              "a pointer, `*void`, an unsized `buffer<T>`, an `extern func` type",
              "a pointer"
            ],
            [
              "`buffer<T, N>` of allowed elements",
              "an array `T[N]`"
            ],
            [
              "a C-compatible struct or union",
              "a nested struct or union"
            ],
            [
              "a blank `_` field",
              "padding"
            ]
          ]
        }
      },
      {
        "id": "unions",
        "title": "Unions",
        "text": "Ocean's `union` is C's untagged union: every field starts at offset 0 and shares the same bytes. A union of C-compatible fields passes by value like the C union.",
        "code": "package main;\n\nimport \"io\";\n\nunion Bits { value f32; raw u32; }\n\nfunc main() {\n    bits := Bits{value: 1.0};\n    io.Println(bits.raw);\n}",
        "note": "",
        "after": "The types page describes unions in full, including the plain-data rule for their fields.",
        "links": [
          {
            "label": "Unions",
            "href": "/docs/language/types/#section-unions"
          }
        ]
      },
      {
        "id": "layout",
        "title": "Matching packed, aligned, and vector layouts",
        "text": "C code often changes a struct's layout or ABI with `__attribute__((packed))`, `aligned(n)`, `vector_size(S)`, `#pragma pack`, or `alignas`. Ocean has matching attributes (`@pack`, `@align(n)`, `@abi(\"vector\")`, and `@abi(\"transparent\")`), and structs that use them pass by value just as the C types do—including on AArch64 Linux, where record-level `@align(16) struct` and field-level `@align(16)` follow C's distinct ABI rules.",
        "code": "package main;\n\nimport \"io\";\n\n@pack struct Wire { kind u8; id u32; }\n\nstruct Padded { tag u8; _ buffer<u8, 3>; value i32; }\n\n@align(16) struct Aligned { tag u8; value i32; }\n\nfunc main() {\n    io.Println(sizeof(Wire), sizeof(Padded), sizeof(Aligned));\n}",
        "note": "",
        "after": "`Wire` has no padding, so it occupies 5 bytes, as the packed C struct would. `Padded` writes out the 3 bytes C would insert after `tag` anyway; blank fields are mostly useful for reproducing padding a C struct names explicitly, such as `reserved` arrays. `Aligned` keeps `value` at offset 4 while raising the record's alignment and size to 16.",
        "table": {
          "headers": [
            "C",
            "Ocean"
          ],
          "rows": [
            [
              "`struct __attribute__((packed)) S { … }`",
              "`@pack struct S { … }`"
            ],
            [
              "`struct __attribute__((aligned(16))) S { … }`",
              "`@align(16) struct S { … }`"
            ],
            [
              "a member with `__attribute__((packed))`",
              "`@pack name T;`"
            ],
            [
              "`alignas(16)` or `aligned(16)` on a member",
              "`@align(16) name T;`"
            ],
            [
              "`#pragma pack(2)`",
              "`@pack @align(2)` on each field that moves"
            ],
            [
              "`float __attribute__((vector_size(16)))`",
              "`@abi(\"vector\") struct Vec4 { x, y, z, w f32; }`"
            ],
            [
              "transparent single-field wrapper",
              "`@abi(\"transparent\") struct Handle { raw *void; }`"
            ],
            [
              "unnamed padding bytes",
              "a blank field `_ buffer<u8, N>;`"
            ]
          ]
        },
        "links": [
          {
            "label": "Packed and aligned records",
            "href": "/docs/language/types/#section-pack-align"
          },
          {
            "label": "Attributes",
            "href": "/docs/language/attributes/"
          }
        ]
      },
      {
        "id": "bitfields",
        "title": "Bitfields and opaque structs",
        "text": "Ocean structs can have bitfields, and `ocean cgen` reproduces C bitfield records with packed bitfields and blank padding bits. A struct with bitfields cannot be passed by value, though: pass a pointer to it instead.\n\nA struct C only uses through pointers, or one whose fields you don't need, can be declared opaque. Give it the C size with a sized buffer, raised to the C alignment if needed, and only ever handle pointers to it.",
        "code": "package main;\n\nstruct File { _opaque u8; }      // never created in Ocean, only pointed to\n\nextern *File fopen(buffer<const i8> path, buffer<const i8> mode);\nextern i32 fclose(*File file);\n\nfunc main() {\n    file := extern.fopen(\"/dev/null\\0\".data, \"r\\0\".data);\n    if ((file -> int) != 0) extern.fclose(file);\n}",
        "note": ""
      },
      {
        "id": "anonymous",
        "title": "Nested and anonymous members",
        "text": "C structs often contain an unnamed union or struct. Ocean has anonymous struct and union types that you can use as a field's type, so the layout matches without inventing a name.",
        "code": "package main;\n\nstruct Event {\n    kind i32;\n    data union { key i32; position struct { x f32; y f32; }; };\n}\n\nfunc main() {\n    e := Event{kind: 1};\n    e.data.position.x = 2.5;\n}",
        "note": "",
        "after": "C11 anonymous members, whose fields C reaches as `e.key` directly, get a field name in Ocean. `ocean cgen` names them `anon1`, `anon2`, and so on."
      },
      {
        "id": "mirrors",
        "title": "Struct declarations in several packages",
        "text": "When two packages declare the same C function, their declarations must agree. For struct parameters, that means each package may declare its own copy of the struct, as long as the copies mirror each other: the same name, the same kind (struct or union, packed or not), and fields with the same names, modifiers, and types. Pointer-like parameters always agree with each other, since C sees one pointer.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "c-interop/callbacks-and-variables",
    "group": "C interop",
    "title": "Function pointers and C variables",
    "description": "Pass Ocean functions to C as callbacks, call C function pointers, and read and write C global and thread-local variables.",
    "sections": [
      {
        "id": "extern-func-types",
        "title": "C function pointer types",
        "text": "`extern func(P...) R` (optionally prefixed with `@callconv(\"...\")`) is the type of a C function pointer: a plain code address, called with the foreign calling convention (`\"c\"` by default). Its parameters and result follow the same rules as an `extern func` definition: C scalars, pointers, buffers, other `extern func` types, and C-compatible structs, with at most one result (write `void` or leave it out for none).\n\nValues come from three places. `&extern.name` gives the address of a C function or `extern func` declared in the package, C hands them over as results, fields, or globals, and `->` converts a raw pointer or integer into one.",
        "code": "",
        "note": ""
      },
      {
        "id": "callbacks",
        "title": "Passing an Ocean function to C",
        "text": "To give C a callback, write it as an `extern func` and pass `&extern.name`. Here `qsort` from the C library sorts an Ocean array with an Ocean comparison function.",
        "code": "package main;\n\nimport \"io\";\n\nextern void qsort(*void base, uint count, uint size, extern func(*const void, *const void) i32 compare);\n\nextern func ascending(a *const void, b *const void) i32 {\n    x := *(a -> (*const i32));\n    y := *(b -> (*const i32));\n    return x < y ? -1 : (x > y ? 1 : 0);\n}\n\nfunc main() {\n    values := []i32{5, 1, 4, 2};\n    extern.qsort(values.data, len(values) -> uint, sizeof(i32) -> uint, &extern.ascending);\n    io.Println(values);\n}",
        "note": "",
        "after": "C may call the function from any thread, including threads C created. The function runs ordinary Ocean code there (allocation, `defer`, and `recover` all work), but such a thread is not an Ocean thread, so the parts of the `threads` package that need the calling thread's ID panic. Ordinary Ocean closures (`func(...)` values) cannot be passed to C; only `extern func`s can."
      },
      {
        "id": "calling",
        "title": "Calling a function pointer",
        "text": "Call a value of an `extern func` type like any function: `f(args)`. The arguments are passed exactly as for an extern call. Calling a null function pointer panics, as calling an uninitialized function value does.",
        "code": "package main;\n\nimport \"io\";\n\nextern i32 abs(i32 value);\n\nfunc apply(f extern func(i32) i32, value i32) i32 {\n    return f(value);\n}\n\nfunc main() {\n    io.Println(apply(&extern.abs, -9));\n}",
        "note": "",
        "after": "For `->`, an `extern func` type behaves as a raw pointer: it converts to and from any pointer, unsized buffer, or integer, which is how you would use the result of `dlsym`. Converting it to an unrelated pointer type is unchecked, just as a cast in C is. Function pointer types are identical when their parameter and result types are, compare with `==`, and convert automatically to `*void`."
      },
      {
        "id": "variables",
        "title": "C global variables",
        "text": "`extern T name;` declares a global variable that C defines. Use it as `extern.name`: read it, assign it, and take its address, which is a `*T`. Ocean doesn't manage its memory. `@export extern` shares the declaration with other packages, just as it does for functions.",
        "code": "package main;\n\nimport \"io\";\n\nextern i32 opterr;\n\nfunc main() {\n    extern.opterr = 0;\n    io.Println(extern.opterr);\n}",
        "note": "",
        "after": "The variable's type must be a C type: a scalar, a pointer, an `extern func` type, a C-compatible struct, or a sized `buffer<T, N>` for a C array. Because a variable shares C's storage instead of passing a copy, its struct may also have bitfields, but Ocean doesn't check that they are placed where C places them; `ocean cgen` arranges them to match. If the variable holds a function pointer, `extern.name(args)` calls through it. Declare a variable C defines as `const` with `extern const T name;`: Ocean code can read it but not assign it, and its address is a read-only `*const T`."
      },
      {
        "id": "thread-local",
        "title": "Thread-local variables",
        "text": "`@thread_local extern T name;` declares a C `_Thread_local` variable. Each thread reads, writes, and takes the address of its own instance. Every declaration of the variable must agree on `@thread_local`.\n\nWebAssembly modules cannot import C variables at all, thread-local or not.",
        "code": "",
        "note": ""
      },
      {
        "id": "macros",
        "title": "Variables that are really macros",
        "text": "Some well-known C \"variables\" are macros, so there is no symbol to declare. glibc defines `errno` as `(*__errno_location())`, and macOS defines `stdin` as `__stdinp`. Declare the function or variable behind the macro instead, using `@target` where platforms differ.",
        "code": "package main;\n\nimport \"io\";\n\n@target(linux) extern *i32 __errno_location();\n@target(macos) extern *i32 __error();\n\nfunc errno() i32 {\n    @target(linux) { return *extern.__errno_location(); }\n    @target(macos) { return *extern.__error(); }\n    return 0;\n}\n\nfunc main() {\n    io.Println(errno());\n}",
        "note": "",
        "after": "`ocean cgen` does this for you: it turns such a macro into an accessor function named after it with a `_ptr` suffix, such as `Errno_ptr()`, which returns a pointer to the variable.",
        "links": [
          {
            "label": "Target blocks",
            "href": "/docs/language/packages-and-imports/#section-target-blocks"
          }
        ]
      }
    ]
  },
  {
    "slug": "c-interop/calling-ocean",
    "group": "C interop",
    "title": "Calling Ocean from C",
    "description": "Export Ocean functions with extern func, build a library and its C header, and link one or more Ocean libraries into a C program.",
    "sections": [
      {
        "id": "extern-func",
        "title": "Exporting a function to C",
        "text": "Ocean names its functions internally (a function `double` in a package becomes a symbol like `ocean.__pkg0_double`) and passes them a hidden argument, so C cannot call them directly. An `extern func` is an Ocean function compiled under its exact name with the C calling convention: `extern func double(...)` produces a C symbol called `double` that any C code can declare and call.\n\nAn `extern func` uses the C calling convention, so Ocean code calls it the same way it calls C: with the `extern.` prefix, even inside its own package (where no `extern` declaration is needed). Calling it by its bare name, or using it as a function value, is an error.",
        "code": "package main;\n\nimport \"io\";\n\n// The behavior lives in an ordinary Ocean function that other packages and tests can use.\nfunc Behavior(x, y i32) i32 {\n    return x + y;\n}\n\n// Thin wrappers export it to C under these exact names.\nextern func half(arg i32) float {\n    return arg->float / 2;\n}\n\nextern func double(x i32) i32 {\n    return Behavior(x, x);\n}\n\nfunc main() {\n    io.Println(extern.half(5), extern.double(21), extern.double(extern.double(21)));\n}",
        "note": "",
        "after": "The idiomatic style is the one above: keep the behavior in a normal Ocean function and make the `extern func` a thin layer that adapts it to C. An `extern func` is not visible to other packages, even when capitalized, unless it is marked `@export extern func`. Other packages then call it as `pkg.name(...)` with the C calling convention. Another package can also reach any `extern func` through its C symbol, with a matching `extern` declaration such as `extern i32 double(i32 x);`. Use `@symbol(\"...\")` to export under a different assembler-level symbol name, or `@callconv(\"...\")` to select a supported foreign calling convention."
      },
      {
        "id": "rules",
        "title": "What can cross the boundary",
        "text": "An `extern func` cannot be a method, generic, or variadic, and has at most one result. Its parameters and result must be types C understands.",
        "code": "",
        "note": "",
        "table": {
          "headers": [
            "Allowed",
            "Not allowed"
          ],
          "rows": [
            [
              "`bool` and every float type C has",
              "`string` (take a `buffer<i8>` instead)"
            ],
            [
              "integers of 8, 16, 32, 64, or 128 bits",
              "arrays, dynamic arrays, maps, enums"
            ],
            [
              "pointers, including `*void` and `*const T`",
              "interfaces and function values"
            ],
            [
              "unsized `buffer<T>` (received as a C pointer)",
              "sized `buffer<T, N>` (and defined types over them), or structs that are not C-compatible"
            ],
            [
              "`extern func` types and C-compatible structs and unions",
              "more than one result"
            ]
          ]
        }
      },
      {
        "id": "names",
        "title": "Naming extern funcs",
        "text": "The name of an `extern func` is a global C symbol, so the compiler rejects names that would clash. Those are another `extern func` with the same name, `main` and `init`, names starting with `oc_` or `ocean_` (the Ocean runtime's), names C reserves (starting with `__`, or with `_` and a capital letter), and C functions that the compiler, the runtime, or a standard package you use relies on, such as `exit`, `memcpy`, `malloc`, `free`, `getenv`, and `write`.",
        "code": "",
        "note": "The compiler cannot see other C code linked into your program. If another object file defines the same symbol, linking fails, but a function of the same name in a shared library (including the C library) is silently replaced for the whole program. Choose distinctive names, for example with a library prefix."
      },
      {
        "id": "library",
        "title": "Building a library for C",
        "text": "Any package that is not `main` builds into a library object with `ocean build`. Its `extern func`s are the library's C entry points. Add `--header` to also write a C header that declares them.",
        "code": "package mathlib;\n\nstruct Point { x f64; y f64; }\n\noffset := 100;\n\nfunc Behavior(x, y i32) i32 {\n    return x + y + offset->i32;\n}\n\nextern func mathlib_add(x, y i32) i32 {\n    return Behavior(x, y);\n}\n\nextern func mathlib_mid(a, b Point) Point {\n    return Point{(a.x + b.x) / 2, (a.y + b.y) / 2};\n}",
        "note": ""
      },
      {
        "id": "build-library",
        "title": "Building the object and header",
        "text": "Build the package, writing the header next to the object, then link the object into a C program like any other.",
        "code": "ocean build --header mathlib.h -o mathlib.o .\nclang main.c mathlib.o -o app",
        "note": "",
        "lang": "Terminal",
        "after": "Without `-o`, the object is named after the package, `mathlib.o`. The generated `mathlib.h` uses `<stdint.h>` and `<stdbool.h>` types, wraps its declarations in `extern \"C\"` for C++, and defines every C-compatible struct the functions pass, so C code can use `struct Point` directly."
      },
      {
        "id": "use-from-c",
        "title": "Using the library from C",
        "text": "Include the generated header and call the functions. Calling `mathlib_add(1, 2)` returns `103`, which shows that the library's global variable was initialized before `main` ran.",
        "code": "#include <stdio.h>\n#include \"mathlib.h\"\n\nint main(void) {\n    struct Point m = mathlib_mid((struct Point){0, 0}, (struct Point){4, 2});\n    printf(\"%d %.1f %.1f\\n\", mathlib_add(1, 2), m.x, m.y);   /* 103 2.0 1.0 */\n}",
        "note": "",
        "lang": "C"
      },
      {
        "id": "header",
        "title": "The generated header",
        "text": "`ocean build --header out.h` (also `-h out.h` or `--header=out.h`) declares the `extern func`s of every package in the build except the standard library. Pointers to types C cannot spell become `void *`, and `*const T` becomes `const T *`. Each struct is tagged with its Ocean name, prefixed with its package name (`pkg_Name`) when another package's struct already took the name. A parameter named with a C keyword is left unnamed.",
        "code": "",
        "note": ""
      },
      {
        "id": "initialization",
        "title": "Initialization and the main thread",
        "text": "A library initializes its packages (setting up global variables) exactly once, from a load-time constructor, so it is done before the C program's `main` starts, or before `dlopen` returns for a shared object. If C calls an `extern func` even earlier, for example from its own load-time constructor, that call runs the initialization first. Package initialization may itself call the library's `extern func`s, which see the globals set up so far. A call from another thread that arrives before initialization has finished stops the process with a fatal error, so don't start threads that call into the library from a C constructor.\n\nA library called from C has no Ocean `main`, which has a few consequences. `os.Args()` holds the host program's command line where the platform makes it available (Linux, macOS, and Windows; it is empty on WebAssembly). The thread that runs the load-time constructor, normally the C program's main thread, is the one the threads runtime treats as the main thread, and calling `threads.Return()` from an `extern func` running on it ends the whole process. A panic that reaches the outermost Ocean frame of a C call stops the process, as it would in `main`.",
        "code": "",
        "note": ""
      },
      {
        "id": "several-libraries",
        "title": "Several Ocean libraries in one program",
        "text": "Each Ocean library carries a private copy of the Ocean runtime, and its object file exports only its `extern func`s. Several Ocean libraries therefore link into one C program side by side, each with its own heap, globals, and threads runtime. Values move between them only through C.\n\nTo build a library this way, the compiler merges the program and the runtime with `llvm-link` and hides everything but the `extern func`s with `opt`, using the LLVM tools next to Clang or on your `PATH`. Without those tools, a library for Linux has its other symbols made local with `llvm-objcopy` (or `objcopy`) instead. On other targets the build prints a note that the library cannot share a C program with another Ocean library.",
        "code": "",
        "note": ""
      },
      {
        "id": "executables",
        "title": "Extern funcs in executables",
        "text": "A `main` package can define `extern func`s too, for example as callbacks. In a dynamically linked executable they are also placed in the dynamic symbol table, so shared objects the program loads at run time, and `dlsym`, can find them. The executable's other symbols are not exported. On WebAssembly each `extern func` is exported from the module under its name.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "c-interop/linking",
    "group": "C interop",
    "title": "Linking C libraries",
    "description": "Add C libraries to a build with link in ocean.mod or -ldflags, link your own C objects, and handle platform differences.",
    "sections": [
      {
        "id": "automatic",
        "title": "What is linked automatically",
        "text": "Every program is linked with the C library, so functions such as `puts`, `malloc`, and `qsort` need only a declaration. The compiler also adds what the standard library needs: libffi for C variadic calls whose arguments are only known at run time, the threads runtime when a program uses threads, and libcurl for `net/http`. Any other library has to be named.",
        "code": "",
        "note": ""
      },
      {
        "id": "mod-link",
        "title": "Naming libraries in ocean.mod",
        "text": "A `link` line in `ocean.mod` adds inputs to the final link of every executable that uses a package of the module, whether directly or through other modules. It is the way to make a binding package bring its library along.",
        "code": "module example.com/zlib\n\nocean 0.1\n\nlink z\n\nlink (\n    libs/helpers.o\n    vendor/libfoo.a\n)",
        "note": "",
        "lang": "ocean.mod",
        "after": "Each word is either a library name, passed to the linker as `-l<name>` (`link z` links zlib), or a file inside the module: a path containing `/`, or ending in `.o`, `.obj`, `.a`, `.lib`, `.so`, `.dylib`, `.bc`, or `.ll`, relative to the module root. A file must exist and stay inside the module. Linker options (anything starting with `-`) are rejected, so a dependency can add libraries and its own objects, but cannot otherwise change how your program is linked.\n\nThe compiler orders inputs so that static archives resolve in a single pass: they come after the program's object, and every package's libraries come before those of the packages it depends on. When a module's packages sit on both sides of another module in the import graph, its libraries are listed again around that module's. To make one library come after another that needs it, list it again: `link support consumer support`. An object file is linked whole wherever it appears, so it is listed only once. A library build ignores `link` lines, because the program that links the library links them."
      },
      {
        "id": "ldflags",
        "title": "Libraries for one build",
        "text": "To add libraries for a single build, pass linker flags with `-ldflags`. `-lname` links a library and `-Ldir` adds a directory to search; `-l name` and `-L dir` also work. These come after the modules' `link` inputs.",
        "code": "ocean build -ldflags \"-lz -L/opt/zlib/lib\" -o app .\nocean run -ldflags \"-lsqlite3\" .",
        "note": "",
        "lang": "Terminal"
      },
      {
        "id": "own-c-code",
        "title": "Linking your own C code",
        "text": "To call C you wrote yourself, compile it to an object or archive and list it in `ocean.mod`. Since the path is relative to the module, the object travels with the module to everyone who depends on it.",
        "code": "clang -c -O2 csrc/helpers.c -o libs/helpers.o\nocean build -o app .",
        "note": "",
        "lang": "Terminal",
        "after": "`link` also accepts LLVM bitcode and IR files (`.bc`, `.ll`). For several targets, build an object per target and select the right one at link time, or, for small functions, translate a `static inline` C function with `ocean cgen`, which embeds it as per-target assembly so there is nothing extra to link."
      },
      {
        "id": "platforms",
        "title": "Platform differences",
        "text": "C declarations often differ between platforms: a function exists only on Linux, a type has a different size on Windows, or a variable is a macro on macOS. Use `@target` on declarations or target blocks, which hold code for some targets only and can declare the same name differently in each.",
        "code": "package main;\n\n@target(linux, macos) extern i32 getpid();\n@target(windows) extern i32 _getpid();\n\nfunc pid() i32 {\n    @target(linux, macos) { return extern.getpid(); }\n    @target(windows) { return extern._getpid(); }\n    return 0;\n}\n\nfunc main() {\n    pid();\n}",
        "note": "",
        "after": "`ocean check --all-targets` checks a package once for every supported target, so code in every target block gets checked, without needing any target toolchain.",
        "links": [
          {
            "label": "Target blocks",
            "href": "/docs/language/packages-and-imports/#section-target-blocks"
          }
        ]
      },
      {
        "id": "static",
        "title": "Static linking and WebAssembly",
        "text": "`ocean build --static` links the executable statically, which needs static versions of every C library it uses (including those named by `link`). On WebAssembly there is no C library to link against: functions the module does not define are imported from the `env` module, and the JavaScript host must supply them.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "WebAssembly",
            "href": "/docs/tooling/webassembly/"
          }
        ]
      }
    ]
  },
  {
    "slug": "c-interop/cgen",
    "group": "C interop",
    "title": "Generating bindings with ocean cgen",
    "description": "Translate C headers into an Ocean package with ocean cgen: what it generates, its options, multi-target output, and what it leaves out.",
    "sections": [
      {
        "id": "overview",
        "title": "What cgen does",
        "text": "`ocean cgen` reads C headers and writes an Ocean source file that declares the library's interface: its structs, unions, typedefs, enums, constant macros, global variables, and functions. The output is meant to be checked in and used as a package, so the rest of your program calls the library through ordinary imports.\n\nClang is the source of truth. cgen asks Clang for the declarations and types, the preprocessor for macros, and probe programs for constant values and struct layouts, so no C is parsed by hand and the result matches what your C compiler sees.",
        "code": "",
        "note": ""
      },
      {
        "id": "quick-start",
        "title": "Binding zlib",
        "text": "Create a package directory for the bindings and run cgen on the header. A system header can be named the way `#include` names it.",
        "code": "mkdir zlib\nocean cgen -p zlib -o zlib/zlib.oc zlib.h",
        "note": "",
        "lang": "Terminal",
        "after": "Then add `link z` to your `ocean.mod`, so every program that uses the package links zlib."
      },
      {
        "id": "using",
        "title": "Using the bindings",
        "text": "Import the generated package like any other package in your module.",
        "code": "package main;\n\nimport \"io\";\nimport \"example.com/app/zlib\";\n\nfunc main() {\n    text := \"hello hello hello hello hello\";\n    bound := zlib.compressBound(len(text) -> u64);\n    out := [bound -> int]u8;\n    size := bound;\n    status := zlib.compress(out.data, &size, text.data -> buffer<const u8>, len(text) -> u64);\n    if (status != zlib.Z_OK) panic \"compress failed\";\n    io.Println(len(text), \"bytes became\", size);\n}",
        "note": "",
        "after": "Functions and global variables keep their C names (`zlib.compress`). Types and constants are capitalized so that they are exported (`zlib.Z_OK`, `zlib.Z_stream`)."
      },
      {
        "id": "options",
        "title": "Options",
        "text": "",
        "code": "",
        "note": "",
        "after": "The headers come last, as file paths or as system header names such as `zlib.h` or `SDL2/SDL.h`. cgen refuses to write `-o` over one of the headers it reads, even through a link. It prints usage with `ocean cgen --help`.",
        "table": {
          "headers": [
            "Option",
            "Effect"
          ],
          "rows": [
            [
              "`-o file.oc`",
              "Write to this file instead of standard output"
            ],
            [
              "`-p name`",
              "Package name of the output (default: from the header's name)"
            ],
            [
              "`--raw`",
              "Keep every C name and export nothing: plain `extern` declarations, for use inside one package"
            ],
            [
              "`--targets list`",
              "Generate for several targets at once (see below)"
            ],
            [
              "`-I dir`, `-isystem dir`",
              "Add an include directory or a system include directory, as for Clang"
            ],
            [
              "`-D name[=value]`, `-U name`",
              "Define or undefine a macro before reading the headers"
            ]
          ]
        }
      },
      {
        "id": "coverage",
        "title": "Which declarations are translated",
        "text": "cgen translates the declarations in the headers you name. A header given as a path also covers the other headers in its directory. A system header named with a directory (`SDL2/SDL.h`) covers that directory, and one named without (`zlib.h`) covers only itself, plus the `bits/` headers it includes. A header with no declarations of its own, such as glibc's `poll.h`, which only includes `sys/poll.h`, covers the headers it includes. In headers covered this way, names reserved to the C implementation (`__x`, `_X`) are left out.\n\nTypes the covered headers use from other headers are translated as needed. A struct used only through pointers becomes an opaque type, and other typedefs resolve to their underlying types.",
        "code": "",
        "note": ""
      },
      {
        "id": "output",
        "title": "What the output looks like",
        "text": "Here is part of the zlib output:",
        "code": "// Code generated by \"ocean cgen -p zlib -o zlib/zlib.oc zlib.h\"; DO NOT EDIT.\n// Generated for x86_64-linux; regenerate with --targets for other targets.\n\npackage zlib;\n\n// struct internal_state is incomplete in C: use it only through pointers\nstruct Internal_state { _opaque u8; }\n\nstruct Z_stream_s {\n    next_in buffer<u8>;\n    avail_in u32;\n    total_in u64;\n    msg buffer<i8>;\n    state *Internal_state;\n    zalloc Alloc_func;\n    opaque *void;\n    // …\n}\n\ntype Z_stream = Z_stream_s;\ntype Z_streamp = *Z_stream_s;\n\nZ_OK: const i32 = 0;\n\n@export extern buffer<const i8> zlibVersion();\n@export extern i32 deflate(Z_streamp strm, i32 flush);\n\nfunc DeflateInit(strm Z_streamp, level i32) i32 { return extern.deflateInit_(strm, level, ZLIB_VERSION.data, sizeof(Z_stream) -> i32); }\n\n// Not translated:\n//   macro zlib_version: a string constant that is not a literal (concatenated macros are not evaluated)",
        "note": "",
        "after": "The trailing `Not translated` comment lists everything cgen skipped and why, so you can see at a glance what you might need to declare by hand."
      },
      {
        "id": "types",
        "title": "How C types are translated",
        "text": "C integer and float types map by their size on the target, as listed on the C types page; `long` becomes `i32` on Windows and WebAssembly. `char *` becomes `buffer<i8>` and `void *` becomes `*void`. A pointer to a const type (`const char *`, `const void *`, `const T *`, or through a typedef of a const type) becomes the read-only `buffer<const i8>`, `*const void`, or `*const T`. A const pointer such as `char *const` does not make its pointee const. Function pointers become `extern func` types, or `*void` when they are variadic or can't be expressed. Arrays become `buffer<T, N>`, and an array with no size becomes `buffer<T, 1>` with a comment. Typedefs become aliases (`type T = U;`).\n\n`__int128` becomes `varint(128)`, `_Float16` and `__fp16` become `f16`, `__bf16` becomes `bf16`, and `_Float128` becomes `f128`. `long double` becomes the target's long double type (`f80`, `f128`, or `f64`), and `float _Complex`, `double _Complex`, and `long double _Complex` become `complex64`, `complex128`, and `complex<T>` of the target's long double. A struct holding a `long double` wider than `double` is usable only through pointers. A `va_list` becomes the type the target gives it.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "C types in Ocean",
            "href": "/docs/c-interop/types/"
          }
        ]
      },
      {
        "id": "records",
        "title": "Structs and unions",
        "text": "A struct or union whose layout Ocean can reproduce gets its fields, placed at the offsets Clang reports. Where `packed` or `aligned` attributes or `#pragma pack` move a field or alter its alignment, it gets `@pack` and/or `@align(n)`. A record C aligns more strictly than its fields gets record-level `@align(n)`, and blank `_ buffer<u8, N>` fields fill any other gaps. Such structs pass by value as C passes them, so functions that take or return them are translated.\n\nA C union becomes an Ocean `union`. An unnamed struct or union inside a record becomes an anonymous `struct { … }` or `union { … }` field, and a C11 anonymous member gets the field name `anon1`, `anon2`, and so on.\n\nRecords with bitfields get their fields too. Each bitfield becomes a packed bitfield, the bits C skips become blank padding bitfields, and cgen checks every bitfield's offset against Clang's layout. A record Ocean cannot lay out the same way becomes an opaque struct with the C size. Functions that pass records with bitfields or opaque storage by value are not translated.",
        "code": "",
        "note": ""
      },
      {
        "id": "constants",
        "title": "Enums and constant macros",
        "text": "Enum constants, and object-like macros whose value is an integer, float, or string constant, become `const` globals of their C type: `Z_OK: const i32 = 0;`. An enum type becomes an alias of the integer type Clang gives it on the target, and its constants have that type. String constants must be literals (adjacent literals are joined). A `long double` constant keeps its full precision.\n\nA wide string macro (`L\"x\"`, `u\"x\"`, `U\"x\"`) becomes a constant buffer of its code units, including the terminating zero: `W: const buffer<i32, 2> = {120, 0};` for a `wchar_t` string on Linux. Copy it into a variable to pass it to C.",
        "code": "",
        "note": ""
      },
      {
        "id": "macros",
        "title": "Function-like macros",
        "text": "A function-like macro whose body is a single call of a translated function becomes an exported Ocean function that makes the call. zlib's `deflateInit(strm, level)` expands to a call of `deflateInit_` with the version string and struct size filled in, so cgen writes:",
        "code": "func DeflateInit(strm Z_streamp, level i32) i32 { return extern.deflateInit_(strm, level, ZLIB_VERSION.data, sizeof(Z_stream) -> i32); }",
        "note": "",
        "after": "The parameters take the types of the parameters they are passed to. The call's other arguments may be numbers, strings, `NULL`, other translated constants, and casts or `sizeof` of C types. A macro that calls a variadic function, passes a computed expression, or leaves a parameter without a type is listed as not translated. Other function-like macros, such as `MIN(a, b)` or `FD_SET`, are not translated; write them as Ocean functions.\n\nA macro that stands for a variable, such as glibc's `errno` (`(*__errno_location())`) or macOS's `stdin` (`__stdinp`), becomes an accessor function that returns a pointer to it, named after the macro with a `_ptr` suffix: `Errno_ptr()`."
      },
      {
        "id": "functions",
        "title": "Functions and globals",
        "text": "Each function the library links becomes an `@export extern` declaration, called from other packages under its C name (`zlib.deflate(...)`); no wrappers are generated. Global variables become `@export extern` variables, thread-local ones `@export @thread_local extern`, and const ones `@export extern const`.\n\nA function or global C binds to a different symbol with an asm label (glibc's `scanf` is `__isoc99_scanf`) keeps the label as `@symbol(\"...\")`. One whose C name is an Ocean keyword or type name, such as `match` or `string`, is declared with an underscore appended (`match_`), and a `@symbol(\"...\")` attribute naming its C symbol.",
        "code": "",
        "note": ""
      },
      {
        "id": "static-inline",
        "title": "Static inline functions",
        "text": "Many modern C APIs define small functions as `static inline` in the header, so the library has no symbol for them. cgen compiles each one for the target with Clang and embeds the resulting machine code as an `asm` block in an exported Ocean function of the same name, inside a target block. `static inline double scale(double x)` becomes `func Scale(x f64) f64`, with nothing extra to link.\n\nVariadic inline functions, and all inline functions on WebAssembly, are listed as not translated. A `static` variable inside such a function keeps one instance per Ocean program.",
        "code": "",
        "note": ""
      },
      {
        "id": "naming",
        "title": "How names are chosen",
        "text": "Functions and variables keep their C names. Types and constants are capitalized to export them (`z_stream` becomes `Z_stream`), choosing names that don't collide with the exported functions and variables. Typedef names are chosen before struct, union, and enum tags. A tag whose leading underscores would collide when stripped keeps them, and if nothing else names it, it gets an `S` prefix instead (`struct _Foo` next to `typedef int Foo;` becomes `struct S_Foo`).\n\nWith `--raw`, cgen keeps every C name as it is and declares functions and globals with plain `extern`, so the output is for use inside a single package.",
        "code": "",
        "note": ""
      },
      {
        "id": "targets",
        "title": "Generating for several targets",
        "text": "By default, cgen generates for the build target (your machine, or the `OCOS`/`OCARCH` target). C headers differ between platforms, so a package meant to build everywhere should be generated for every target with `--targets`. cgen then writes declarations that are the same everywhere once, and puts the rest in target blocks.",
        "code": "ocean cgen --targets installed -p zlib -o zlib/zlib.oc zlib.h\nocean cgen --targets x86_64-linux,aarch64-macos,x86_64-windows -o sdl.oc SDL2/SDL.h",
        "note": "",
        "lang": "Terminal",
        "after": "`--targets` takes a list of targets, or `native` (every native target), `all` (native targets and WebAssembly), or `installed` (every target whose C headers are available). Generated names are the same on every target: a name that collides on any target is renamed on all of them."
      },
      {
        "id": "headers",
        "title": "Headers for other targets",
        "text": "Each target needs its C headers, but only the headers: a sysroot with just the C library's headers is enough. cgen looks in the host's own headers (for the host target), the managed toolchain for that target (installed with `ocean target`), `OCEAN_SYSROOT`, and system cross toolchains.\n\ncgen refuses a target whose `<stdlib.h>` cannot be found, or is found only in the host's include directories, rather than letting Clang quietly use the host's headers for another platform. `OCEAN_SYSROOT` applies to every target and is checked the same way; `OCEAN_SYSROOT=/` selects the host's headers. On a Debian or Ubuntu host, `libc6-dev:<arch>` (multiarch) provides a target's headers, and the `libc6-dev-<arch>-cross` packages are found next to `gcc-<arch>-linux-gnu`, or with `OCEAN_SYSROOT=/usr/<arch>-linux-gnu`, which cgen suggests when it refuses.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "Managing target toolchains",
            "href": "/docs/tooling/cli/#section-targets"
          }
        ]
      },
      {
        "id": "limits",
        "title": "Limitations",
        "text": "Some C cannot be expressed in Ocean, and cgen lists it in the `Not translated` comment instead: function-like macros other than function aliases, macros whose value is computed rather than a literal, declarations using C vector types, variadic `static inline` functions, `static inline` functions that share writable static variables, functions passing records with bitfields or GNU empty structs by value, and functions whose calling-convention attribute changes how C calls them on the target (such as `ms_abi` outside Windows, or `vectorcall`) unless supported via `@callconv`. Records C aligns to more than 4096 bytes keep a comment, because an Ocean variable of that type may be less aligned than C expects.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "tutorials/checklist",
    "group": "Tutorials",
    "title": "Build a checklist app",
    "description": "Build an interactive terminal checklist with the term/tui package: a model, keyboard handling, a view, and a timer command.",
    "sections": [
      {
        "id": "goal",
        "title": "What you will build",
        "text": "This tutorial builds a full-screen checklist that runs in your terminal. A `>` marks the selected row, `[ ]` and `[x]` show whether each item is done, and a counter tracks how many are finished. You move with the arrow keys (or `j` and `k`), toggle the selected item with Space or Enter, and quit with `q`. Each toggle shows a short message that disappears by itself after a moment. When you quit, your shell screen comes back and the program prints a summary.\n\nAlong the way you will use the `term/tui` package's model–update–view loop: a struct that holds the app's state, an `Update` method that reacts to key presses, a `View` method that draws the screen, and a command that runs a timer in the background. You should be comfortable with structs, methods, and dynamic arrays from the language guide.",
        "code": "",
        "note": ""
      },
      {
        "id": "setup",
        "title": "Set up the project",
        "text": "Create a directory for the program and initialize a module in it. Everything goes in a single file, `main.oc`.",
        "code": "mkdir checklist\ncd checklist\nocean mod init example.com/checklist",
        "note": "`term/tui` needs a real terminal and native threads, so run the app directly in a terminal window. It can't be compiled for WebAssembly.",
        "lang": "Terminal"
      },
      {
        "id": "loop",
        "title": "How a tui program works",
        "text": "A `term/tui` program never prints to the screen itself. Instead, you describe the whole screen as a string and let the framework draw it. Your app's state lives in a value called the model, which has three methods:",
        "code": "// Provided by term/tui. You don't declare this yourself.\ninterface Model {\n    Init() Cmd;\n    Update(message Msg) (Model, Cmd);\n    View() string;\n}",
        "note": "",
        "after": "The framework calls `Init` once at startup and draws whatever `View` returns. Then it waits for something to happen, such as a key press, a window resize, or a timer firing, and hands it to `Update` as a message. `Update` returns the new model, and the framework redraws. That cycle repeats until the app quits.\n\n`Update` and `Init` also return a command: a function the framework runs in the background, whose result comes back later as another message. This is how a tui program waits or does slow work without freezing the screen. `Msg` is just `any`, so any value can be a message, and `Cmd` is `func() Msg`.\n\nYour struct satisfies `Model` simply by having these three methods; no declaration is needed."
      },
      {
        "id": "state",
        "title": "Define the state",
        "text": "Start `main.oc` with the package, the imports, and the types. An `Item` has a label and a done flag. `Checklist` is the model: the items, the index of the selected row, and the message shown after a toggle.\n\nThe `revision` field and the `clearNoticeMsg` type are for clearing that message later. Each toggle will start a timer, and when the timer fires it sends back a `clearNoticeMsg`. The revision number tells `Update` whether the message it is about to clear is still the latest one.",
        "code": "package main;\n\nimport \"io\";\nimport \"term/tui\";\nimport \"time\";\n\nstruct Item { Label string; Done bool; }\nstruct Checklist {\n    items []Item;\n    cursor int;\n    notice string;\n    revision int;\n}\nstruct clearNoticeMsg { revision int; }",
        "note": ""
      },
      {
        "id": "initial",
        "title": "The starting model",
        "text": "`initialModel` builds the checklist the app starts with. Fields that aren't set get their default values, so every item starts unchecked, the cursor starts on the first row, and there is no notice.\n\n`Init` has no work to do at startup, so it returns `tui.NoCmd`, the command that does nothing. Note that it returns `tui.NoCmd` itself, without parentheses: a command is a function value, and the framework is the one that calls it.",
        "code": "func initialModel() Checklist {\n    return Checklist{items: []Item{\n        Item{Label: \"Learn the model/update/view loop\"},\n        Item{Label: \"Toggle a checklist item\"},\n        Item{Label: \"Write a terminal app in Ocean\"}\n    }};\n}\n\nfunc (model Checklist) Init() tui.Cmd { return tui.NoCmd; }",
        "note": ""
      },
      {
        "id": "update",
        "title": "React to keys in Update",
        "text": "`Update` uses a type switch to see what kind of message arrived. Key presses arrive as `tui.KeyMsg`. Its `Key` field names special keys such as `up`, `space`, or `ctrl+c`, and its `Text` field holds the character for ordinary keys such as `q` or `j`.\n\nThe quit check comes first, so the app can always be closed. In the terminal's raw mode, Ctrl+C is just another key, so it needs handling explicitly. Returning `tui.Quit` asks the framework to shut down cleanly and restore the terminal. The movement branches only change `cursor` when there is room, so the selection can't run off either end of the list.\n\nToggling flips the selected item's `Done` field, sets the notice, and bumps the revision. It then returns a `tui.Tick` command that will deliver a `clearNoticeMsg` carrying that revision about 0.9 seconds later. When that message comes back, the notice is cleared, but only if no newer toggle has happened since. Without that check, a timer from an earlier toggle could erase a newer message early.\n\n`Checklist` uses value receivers, so `Update` changes its own copy of the model. Returning that copy is what makes the change take effect.",
        "code": "func (model Checklist) Update(message tui.Msg) (tui.Model, tui.Cmd) {\n    switch (event := message.(type)) {\n        case tui.KeyMsg:\n            if (event.Alt) return model, tui.NoCmd;\n            if (event.Key == \"ctrl+c\" || event.Text == \"q\") return model, tui.Quit;\n            if (len(model.items) == 0) return model, tui.NoCmd;\n\n            if (event.Key == \"up\" || event.Text == \"k\") {\n                if (model.cursor > 0) model.cursor--;\n            } else if (event.Key == \"down\" || event.Text == \"j\") {\n                if (model.cursor + 1 < len(model.items)) model.cursor++;\n            } else if (event.Key == \"space\" || event.Key == \"enter\") {\n                index := model.cursor;\n                model.items[index].Done = !model.items[index].Done;\n                model.notice = model.items[index].Done ? \"Item checked.\" : \"Item unchecked.\";\n                model.revision++;\n                return model, tui.Tick(900 * time.Millisecond, clearNoticeMsg{model.revision});\n            }\n        case clearNoticeMsg:\n            if (event.revision == model.revision) model.notice = \"\";\n        case tui.EOFMsg:\n            return model, tui.Quit;\n    }\n    return model, tui.NoCmd;\n}",
        "note": "Never call `time.Sleep` inside `Update`. It would freeze the whole app, input and drawing included. Waiting is what commands such as `tui.Tick` are for: they run on a background thread while the app stays responsive.",
        "after": "Messages the app doesn't care about, such as window resizes, reach the final `return` and leave the model unchanged. `tui.EOFMsg` means the terminal's input has closed; quitting is the sensible response."
      },
      {
        "id": "view",
        "title": "Draw the screen in View",
        "text": "`View` turns the model into the text of the whole screen: a title, a row for each item, the progress count, the notice, and a line of help. Each row combines the cursor marker and the checkbox, so the selection and the check marks are drawn independently. The notice gets its own line even when empty, so the help text stays in the same place while notices come and go.\n\n`completed` is a small helper that counts finished items. `View` is used again after the app ends to print the summary.",
        "code": "func (model Checklist) completed() int {\n    count := 0;\n    for (i := 0; i < len(model.items); i++) {\n        if (model.items[i].Done) count++;\n    }\n    return count;\n}\n\nfunc (model Checklist) View() string {\n    text := \"Ocean checklist\\n\\n\";\n    for (i := 0; i < len(model.items); i++) {\n        cursor := i == model.cursor ? \"> \" : \"  \";\n        checkbox := model.items[i].Done ? \"[x] \" : \"[ ] \";\n        text += cursor + checkbox + model.items[i].Label + \"\\n\";\n    }\n    if (len(model.items) == 0) text += \"No items yet.\\n\";\n    text += \"\\nCompleted: \" + io.Sprint(model.completed()) + \"/\" + io.Sprint(len(model.items));\n    text += \"\\n\" + model.notice;\n    text += \"\\n\\nUp/Down or j/k: move | Space/Enter: toggle | q: quit\";\n    return text;\n}",
        "note": "",
        "after": "`View` builds a string and returns it; it never prints. While the app is running, the framework owns the terminal, so anything printed with `io.Println` would fight with the drawing. Turning numbers into text with `io.Sprint` is fine, because it only returns a string."
      },
      {
        "id": "main",
        "title": "Start the program",
        "text": "`main` creates the program with the starting model and runs it. `AltScreen: true` draws the app on the terminal's alternate screen, the same way full-screen tools such as editors do, and gives you back your normal shell screen when it exits. Keep the program in one variable and don't copy it once it is running.\n\n`Run` blocks until the app quits, then returns the final model. Its declared type is the `tui.Model` interface, so `final.(Checklist)` gets the concrete checklist back. By the time `Run` returns, the terminal has been restored, so printing the summary is safe.",
        "code": "func main() {\n    program := tui.NewProgram(initialModel(), tui.Options{AltScreen: true});\n    final := program.Run().unwrap();\n    checklist := final.(Checklist);\n    io.Printfln(\"Checked {} of {} items.\", checklist.completed(), len(checklist.items)).unwrap();\n}",
        "note": ""
      },
      {
        "id": "complete",
        "title": "The complete program",
        "text": "Here is the whole of `main.oc`. If you built it up piece by piece, compare against this; otherwise copy it as is.",
        "code": "package main;\n\nimport \"io\";\nimport \"term/tui\";\nimport \"time\";\n\nstruct Item { Label string; Done bool; }\nstruct Checklist {\n    items []Item;\n    cursor int;\n    notice string;\n    revision int;\n}\nstruct clearNoticeMsg { revision int; }\n\nfunc initialModel() Checklist {\n    return Checklist{items: []Item{\n        Item{Label: \"Learn the model/update/view loop\"},\n        Item{Label: \"Toggle a checklist item\"},\n        Item{Label: \"Write a terminal app in Ocean\"}\n    }};\n}\n\nfunc (model Checklist) Init() tui.Cmd { return tui.NoCmd; }\n\nfunc (model Checklist) Update(message tui.Msg) (tui.Model, tui.Cmd) {\n    switch (event := message.(type)) {\n        case tui.KeyMsg:\n            if (event.Alt) return model, tui.NoCmd;\n            if (event.Key == \"ctrl+c\" || event.Text == \"q\") return model, tui.Quit;\n            if (len(model.items) == 0) return model, tui.NoCmd;\n\n            if (event.Key == \"up\" || event.Text == \"k\") {\n                if (model.cursor > 0) model.cursor--;\n            } else if (event.Key == \"down\" || event.Text == \"j\") {\n                if (model.cursor + 1 < len(model.items)) model.cursor++;\n            } else if (event.Key == \"space\" || event.Key == \"enter\") {\n                index := model.cursor;\n                model.items[index].Done = !model.items[index].Done;\n                model.notice = model.items[index].Done ? \"Item checked.\" : \"Item unchecked.\";\n                model.revision++;\n                return model, tui.Tick(900 * time.Millisecond, clearNoticeMsg{model.revision});\n            }\n        case clearNoticeMsg:\n            if (event.revision == model.revision) model.notice = \"\";\n        case tui.EOFMsg:\n            return model, tui.Quit;\n    }\n    return model, tui.NoCmd;\n}\n\nfunc (model Checklist) completed() int {\n    count := 0;\n    for (i := 0; i < len(model.items); i++) {\n        if (model.items[i].Done) count++;\n    }\n    return count;\n}\n\nfunc (model Checklist) View() string {\n    text := \"Ocean checklist\\n\\n\";\n    for (i := 0; i < len(model.items); i++) {\n        cursor := i == model.cursor ? \"> \" : \"  \";\n        checkbox := model.items[i].Done ? \"[x] \" : \"[ ] \";\n        text += cursor + checkbox + model.items[i].Label + \"\\n\";\n    }\n    if (len(model.items) == 0) text += \"No items yet.\\n\";\n    text += \"\\nCompleted: \" + io.Sprint(model.completed()) + \"/\" + io.Sprint(len(model.items));\n    text += \"\\n\" + model.notice;\n    text += \"\\n\\nUp/Down or j/k: move | Space/Enter: toggle | q: quit\";\n    return text;\n}\n\nfunc main() {\n    program := tui.NewProgram(initialModel(), tui.Options{AltScreen: true});\n    final := program.Run().unwrap();\n    checklist := final.(Checklist);\n    io.Printfln(\"Checked {} of {} items.\", checklist.completed(), len(checklist.items)).unwrap();\n}",
        "note": ""
      },
      {
        "id": "run",
        "title": "Run it",
        "text": "Check the program, then run it in your terminal. To keep a copy, build an executable afterwards.",
        "code": "ocean check .\nocean run .\nocean build . -o checklist",
        "note": "",
        "lang": "Terminal",
        "after": "The app opens with the cursor on the first item and the counter at `0/3`. Press Space: the first row becomes `[x]`, the counter reads `1/3`, and \"Item checked.\" appears and then fades away. Press Down and then Enter to check the second item, then `k` and Space to uncheck the first. The counter shows `1/3` again. Holding Up or Down at either end of the list leaves the cursor where it is. Press `q` and your shell screen returns with the line `Checked 1 of 3 items.`\n\nThe checklist lives only in memory, so each run starts again at `0/3`."
      },
      {
        "id": "extend",
        "title": "Ideas for extending it",
        "text": "Let the user add items: on `a`, switch the model into an \"adding\" mode where typed characters (from `event.Text`) build up a new label, Enter appends it to `items`, and Escape cancels. Add deletion with the dynamic array's `remove` method, keeping `cursor` inside the list afterwards. Handle `tui.WindowSizeMsg` to lay out the view for the terminal's width. To save the list between runs, write a command that writes the items to a file and returns a message reporting how it went.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "The term/tui package",
            "href": "/docs/library/term/tui/"
          },
          {
            "label": "Dynamic arrays",
            "href": "/docs/language/collections/"
          }
        ]
      }
    ]
  },
  {
    "slug": "tooling/cli",
    "group": "Tooling",
    "title": "Compiler & CLI",
    "description": "Every ocean command and option, how builds are cached, static linking, C bindings, diagnostics, and environment variables.",
    "sections": [
      {
        "id": "commands",
        "title": "Commands at a glance",
        "text": "The compiler is a single program, `ocean`. (A build from source also produces `ocean-c`, which behaves identically.) Most commands take a location: a package directory, or a file, which selects the directory containing it. The location defaults to the current directory where it is optional.",
        "code": "",
        "note": "",
        "table": {
          "headers": [
            "Command",
            "What it does"
          ],
          "rows": [
            [
              "`ocean check [location]`",
              "Compile everything without running or writing output, reporting errors and warnings"
            ],
            [
              "`ocean run [location] [args…]`",
              "Build a temporary executable, run it with the given arguments, then delete it"
            ],
            [
              "`ocean build [location]`",
              "Build an executable (for a `main` package) or a library object"
            ],
            [
              "`ocean test [locations…]`",
              "Build and run a package's tests"
            ],
            [
              "`ocean check --all-targets [location]`",
              "Check a package once for every supported target"
            ],
            [
              "`ocean cgen [options] header…`",
              "Translate C headers into an Ocean package of bindings"
            ],
            [
              "`ocean target --list`",
              "Show available compilation targets alongside their `OCOS`/`OCARCH` pairs and toolchain readiness"
            ],
            [
              "`ocean target --sets`",
              "List target sets, their aliases, and the targets each set selects"
            ],
            [
              "`ocean target [--force | --remove] [--<set>…] [target…]`",
              "Download, reinstall, or uninstall managed toolchain bundles for targets or target sets"
            ],
            [
              "`ocean mod init [name]`",
              "Create `ocean.mod` in the current directory"
            ],
            [
              "`ocean fetch [<url>[@version]]`",
              "Download external modules into the cache, update `ocean.mod`, and record checksums in `ocean.sum`"
            ],
            [
              "`ocean fix [locations…]`",
              "Rewrite old postfix type syntax to the current prefix syntax, in place"
            ],
            [
              "`ocean migrate <version> [locations…]`",
              "Migrate source files in place for registered breaking language changes"
            ],
            [
              "`ocean clean --cache`",
              "Delete the build cache"
            ],
            [
              "`ocean check --lsp`",
              "Start the language server for editors"
            ],
            [
              "`ocean --version`",
              "Show the version, commit, and build date (`-v` also works)"
            ]
          ]
        }
      },
      {
        "id": "check",
        "title": "ocean check",
        "text": "`ocean check` runs the whole compilation pipeline, including code generation and a trial native link, but then discards the result. A program that passes `check` builds with the same compiler and toolchain. It also checks the package's test files, without running them, and exits with a nonzero status if anything fails.\n\nBecause it goes all the way to native code, `check` needs Clang, just like `build`.\n\n`ocean check --all-targets` checks the package and its tests once for every supported target, selecting each target's target blocks, and prints `ok` or `FAIL` with the diagnostics for each. It stops before Clang, so it needs no target toolchains, which makes it a quick way to confirm that platform-specific code compiles everywhere.",
        "code": "$ ocean check --all-targets .\nok   x86_64-linux\nok   aarch64-linux\nok   riscv64-linux\nok   x86_64-macos\nok   aarch64-macos\nok   x86_64-windows\nok   aarch64-windows\nok   wasm-js",
        "note": "",
        "lang": "Terminal",
        "links": [
          {
            "label": "Target blocks",
            "href": "/docs/language/packages-and-imports/#section-target-blocks"
          }
        ]
      },
      {
        "id": "run",
        "title": "ocean run",
        "text": "`ocean run` builds the program into a private temporary directory, runs it in your current directory with your terminal's input and output, and removes it afterward, even if the program fails or is interrupted. Its exit status is the program's exit status.\n\nArguments after the location go to your program. The compiler's own build options (`-o`, `--check`, `--emit-llvm`) are rejected by `run`; to pass a string that looks like one of them to your program, put it after `--`, which ends option parsing.",
        "code": "ocean run . input.txt --verbose\nocean run ./tools/report -- -o literal-argument",
        "note": "",
        "lang": "Terminal"
      },
      {
        "id": "build",
        "title": "ocean build",
        "text": "For a `main` package, `ocean build` produces an executable named after the package directory, or the name given with `-o`. For any other package it produces a native library object, `<package>.o`, which can be linked into other programs; its `extern func` definitions are the functions C code can call. If compilation or linking fails, the previous output file is left untouched.",
        "code": "",
        "note": "",
        "after": "A variable set with `-X` must be declared as `string` or initialized with a string literal; anything else is an error. Its original initializer is skipped, so any call in it never runs.\n\nLibraries given with `-l` and `-L` are added to the final link after the `link` inputs of the program's modules. They are for one build; to make a package always link a library, name it with `link` in the module's `ocean.mod`. A library object built from a non-`main` package can be linked into a C program, alongside other Ocean libraries; the C interop section describes how.\n\nStatic linking needs static versions of the system libraries (and of libffi or libcurl if your program uses them) to be installed; otherwise the link fails. It only applies to `main` packages.\n\nOn Windows, and when cross-compiling to macOS with the bundled `ld64.lld` linker (which does not support relocatable links), library objects are emitted as indexed archives. When building against a managed target, Ocean invokes its bundled `llvm-ar`; otherwise it expects `llvm-ar` to be available on your `PATH`.",
        "table": {
          "headers": [
            "Option",
            "Effect"
          ],
          "rows": [
            [
              "`-o path`",
              "Choose the output file"
            ],
            [
              "`--check`",
              "Same as `ocean check`: build everything, write nothing"
            ],
            [
              "`--emit-llvm`",
              "Write the generated LLVM IR as a single text file (default `a.ll`) instead of compiling it"
            ],
            [
              "`--static`, `-s`",
              "Link the executable statically (also accepted by `run`)"
            ],
            [
              "`-ldflags \"-X importpath.name=value\"`",
              "Replace a package-level string variable's initializer with `value`"
            ],
            [
              "`-ldflags \"-lname -Ldir\"`",
              "Link the C library `name`, searching `dir` for libraries (also `-l name`, `-L dir`; also accepted by `run`)"
            ],
            [
              "`-clangflags \"flags\"`",
              "Pass allowlisted optimization and code-generation flags to Clang (`-O0`–`-O3`/`-Os`/`-Oz`/`-Ofast`, `-march=`/`-mcpu=`/`-mtune=`/`-mfpu=`/`-mfloat-abi=`/`-m<feature>`, `-flto`/`-flto=thin`/`-flto=full`, `-ffp-contract=`, `-ffast-math`, `-f[no-]vectorize`, `-f[no-]slp-vectorize`, `-f[no-]unroll-loops`, `-f[no-]omit-frame-pointer`, `-f[no-]strict-aliasing`, `-f[no-]PIC`/`-f[no-]PIE`, `-g[0-3]`; also accepted by `run`)"
            ],
            [
              "`--header out.h`, `-h out.h`",
              "Also write a C header declaring the program's `extern func`s and the structs they pass"
            ]
          ]
        },
        "links": [
          {
            "label": "Linking C libraries",
            "href": "/docs/c-interop/linking/"
          },
          {
            "label": "Calling Ocean from C",
            "href": "/docs/c-interop/calling-ocean/"
          }
        ]
      },
      {
        "id": "cgen",
        "title": "ocean cgen",
        "text": "`ocean cgen` reads C headers and writes an Ocean package that declares the library's types, constants, variables, and functions, so you can call a C library without writing its declarations by hand. Name the headers as files or as system headers, choose the package name with `-p`, and the output file with `-o`. With `--targets`, it generates one package for several platforms, putting the declarations that differ in target blocks.",
        "code": "ocean cgen -p zlib -o zlib/zlib.oc zlib.h\nocean cgen --targets installed -p sdl -o sdl/sdl.oc SDL2/SDL.h",
        "note": "",
        "lang": "Terminal",
        "after": "The output is meant to be checked in and regenerated when the library changes. The cgen page describes every option, what is translated and how, and how to provide C headers for other targets.",
        "links": [
          {
            "label": "Generating bindings with ocean cgen",
            "href": "/docs/c-interop/cgen/"
          }
        ]
      },
      {
        "id": "fix",
        "title": "ocean fix",
        "text": "Ocean writes type modifiers before the type they modify: `[]int`, `[3]int`, `*T`, and `buffer<int, 4>`. Earlier versions put them after the type (`int[]`, `int[3]`, `T*`, `buffer<int>[4]`). That syntax is now an error, and the message names the replacement, such as \"Square brackets go before the type for an array. Did you mean '[]int'?\".\n\n`ocean fix` updates old code for you. It rewrites every old-style type in the given packages in place, including `_test.oc` files, and reports how many types it changed in each file. A location is a package directory, a single `.oc` file, or `dir/...` for every package below `dir`. With no location, it fixes the current directory.",
        "code": "ocean fix ./...",
        "note": "",
        "lang": "Terminal",
        "after": "Nested array sizes switch order, so the meaning stays the same: `int[2][3]` becomes `[3][2]int`, three arrays of two integers. The command leaves everything outside the rewritten types untouched, so you can run it again safely. Running it a second time changes nothing."
      },
      {
        "id": "migrate",
        "title": "ocean migrate",
        "text": "`ocean migrate <version> [locations…]` rewrites source files in place for breaking language changes introduced in `<version>` whenever migrations are registered for that version. Pass a package directory, a single `.oc` file, or `dir/...` for every package below `dir` (defaulting to the current directory):",
        "code": "ocean migrate <version> ./...",
        "note": "",
        "lang": "Terminal",
        "after": "The `v0.6.0` migration for pre-attribute syntax (`pack`, `align(n)`, `export extern`, `extern thread_local`, trailing `asm(\"...\")`, bare `target` blocks, `_native.oc`/`_wasm.oc` suffixes, and unattributed `TestXxx` functions) was removed in v0.7.0 along with those legacy forms. Projects upgrading from v0.5.0 or earlier can run `ocean migrate v0.6.0 ./...` with an Ocean v0.6.x compiler first, or update directly to `@` attributes.",
        "links": [
          {
            "label": "Attributes",
            "href": "/docs/language/attributes/"
          }
        ]
      },
      {
        "id": "diagnostics",
        "title": "Errors and warnings",
        "text": "Diagnostics show the file, line and column, the source line, and a caret pointing at the problem. Errors stop the build; warnings, such as a function that can reach its end without returning a value or a `match` that misses a variant, do not. Errors are red and warnings yellow when the output is a terminal. Set `NO_COLOR=1` to turn color off, or `CLICOLOR_FORCE=1` to force it on when the output is redirected.",
        "code": "",
        "note": ""
      },
      {
        "id": "cache",
        "title": "The build cache",
        "text": "Builds are cached. The compiler keeps one compiled object per package, plus a shared support object, in `~/.cache/ocean-build`. On the next build, packages whose sources (and dependencies' sources) haven't changed are reused, and if nothing changed at all the compiler only relinks. Parsing and checking still run every time, so you always get current diagnostics.\n\nThe cache key covers the source files, the compiler version, the toolchain, and the environment, so it is safe to leave on. Set `OCEAN_BUILD_CACHE` to another directory to move it, or to `off` to disable it. `ocean clean --cache` empties it. Downloaded module sources are kept separately and are not removed.",
        "code": "",
        "note": ""
      },
      {
        "id": "environment",
        "title": "Environment variables",
        "text": "",
        "code": "",
        "note": "",
        "table": {
          "headers": [
            "Variable",
            "Purpose"
          ],
          "rows": [
            [
              "`OCEAN_SRC`",
              "Use this standard-library directory instead of the installed one"
            ],
            [
              "`OCEAN_BUILD_CACHE`",
              "Build cache directory, or `off`"
            ],
            [
              "`OCEAN_MOD_CACHE`",
              "Where downloaded modules are stored (default `$HOME/.cache/ocean/modules`; fails if neither is set)"
            ],
            [
              "`OCOS`, `OCARCH`",
              "Target operating system and CPU architecture; both must be specified together"
            ],
            [
              "`OCEAN_CLANG`",
              "Override Clang with a specific executable or wrapper script"
            ],
            [
              "`OCEAN_SYSROOT`",
              "Path to a native target sysroot providing headers and libraries (also the C headers `ocean cgen` reads)"
            ],
            [
              "`OCEAN_TARGET_DIR`",
              "Custom absolute path where managed target toolchains are stored"
            ],
            [
              "`OCEAN_MACOS_SDK`",
              "Absolute path to a macOS SDK directory or tarball for cross-compiling to macOS, outside the managed target directory (overrides the default downloaded SDK and selects the bundled toolchain on macOS)"
            ],
            [
              "`NO_COLOR`, `CLICOLOR_FORCE`",
              "Turn colored diagnostics off or force them on"
            ],
            [
              "`SOURCE_DATE_EPOCH`",
              "Fix the build timestamp when building the compiler reproducibly"
            ]
          ]
        }
      },
      {
        "id": "toolchain",
        "title": "What the compiler needs",
        "text": "Ocean lowers your code to textual LLVM IR and delegates compilation and linking to Clang. When building for your own machine, Clang just needs to be discoverable on `PATH`—or you can point `OCEAN_CLANG` straight at the binary you want to use. Extra libraries are only pulled in when your code requires them: libffi handles C variadic calls with runtime arguments, libcurl powers native `net/http`, and the threading runtime is linked automatically whenever a program uses threads. Building a library object that can share a C program with other Ocean libraries uses `llvm-link` and `opt` from the same LLVM installation, when they are available. `ocean cgen` uses Clang to read C headers.",
        "code": "",
        "note": ""
      },
      {
        "id": "targets",
        "title": "Managing target toolchains",
        "text": "To see every target Ocean knows about, its `OCOS`/`OCARCH` pair, and whether a toolchain is ready to build it, run `ocean target --list`. Passing one or more target names or target-set flags downloads and installs their managed toolchain bundles, deduplicating overlaps and skipping targets that are already installed. A target your system toolchain can already compile and link is also skipped, because builds without managed components use the system toolchain; macOS targets work differently, as described below. Adding `--remove` uninstalls the selected targets, and `ocean target --sets` lists all available sets and their aliases.",
        "code": "ocean target --list\nocean target --sets\nocean target x86_64-windows riscv64-linux wasm-js\nocean target --linux --arm\nocean target --force --native\nOCOS=windows OCARCH=x86_64 ocean build -o app.exe .\nocean target --remove --windows riscv64-linux",
        "note": "Use of the macOS SDK is subject to the Xcode and Apple SDKs license agreement.",
        "lang": "Terminal",
        "after": "Behind the scenes, Ocean fetches versioned archives with `curl`, unpacks them with `tar`, and verifies their integrity with SHA-256. All targets share one set of host tools (a bundled Clang, LLD linkers, and `llvm-ar` that run on your machine), downloaded once per release and kept separate from any toolchain installed on your system. Linux and Windows bundles add the target's headers and libraries, including libffi and libcurl development files, though dynamically linked executables still expect the corresponding shared libraries on the machine where they run. WebAssembly (`wasm-js`) needs only the host tools: it uses the bundled `clang` and `wasm-ld` when both are present, and falls back to the system toolchain otherwise.\n\nBefore a target becomes visible to builds, Ocean compiles and links a small test program with it, and for Windows and cross-compiled macOS targets also checks `llvm-ar`, so a broken installation is never published. Running `ocean target` again for an installed target restores a missing `wasm-ld` or `ld64.lld` in host tools installed by an earlier release, without downloading anything.\n\nYou can cross-compile to macOS from any host. On a Mac with the Xcode Command Line Tools installed (and `OCEAN_MACOS_SDK` unset), `ocean target` uses the Apple toolchain and local SDK by default. On Linux, Windows, a Mac without the Command Line Tools, or whenever `--force` or `OCEAN_MACOS_SDK` is used, Ocean installs its bundled Clang, `ld64.lld`, and an osxcross-style macOS SDK (`MacOSX15.5.sdk`, verified by SHA-256). To use your own SDK instead of downloading the default one, set `OCEAN_MACOS_SDK` to the absolute path of an SDK directory or tarball (such as one generated by osxcross's `tools/gen_sdk_package.sh`); setting it on a Mac also selects the bundled cross toolchain. The SDK must be outside the managed target directory, because installations there are replaced and removed; to reuse an SDK that Ocean downloaded, copy it elsewhere first.\n\nUse `--force` to install targets even when the system toolchain already handles them, reinstall already-installed targets, refresh the shared host tools once, and force the bundled cross toolchain and macOS SDK even when an Apple SDK is present. During a forced reinstall, the new payload is staged and probed before replacing the existing installation, and the previous installation is restored if the swap fails. If it cannot be restored either, it is kept in a backup directory whose location Ocean reports, rather than deleted. `--force` cannot be combined with `--remove`, and `--list` and `--sets` cannot be combined with other arguments.\n\nBy default, managed toolchains live in `~/.ocean/targets` on Linux and macOS, or `%LOCALAPPDATA%/Ocean/targets` on Windows. You can relocate them by pointing `OCEAN_TARGET_DIR` to an absolute path. Uninstalling a target keeps the shared host Clang and linker cache intact so other installed targets continue working.",
        "table": {
          "headers": [
            "Set",
            "Aliases",
            "Targets"
          ],
          "rows": [
            [
              "`--all`",
              "—",
              "Every known target"
            ],
            [
              "`--native`",
              "—",
              "Every target except `wasm-js`"
            ],
            [
              "`--x86_64`",
              "`--x86`",
              "`x86_64-linux`, `x86_64-macos`, `x86_64-windows`"
            ],
            [
              "`--aarch64`",
              "`--arm`, `--arm64`",
              "`aarch64-linux`, `aarch64-macos`, `aarch64-windows`"
            ],
            [
              "`--riscv64`",
              "`--riscv`",
              "`riscv64-linux`"
            ],
            [
              "`--linux`",
              "—",
              "`x86_64-linux`, `aarch64-linux`, `riscv64-linux`"
            ],
            [
              "`--macos`",
              "`--darwin`",
              "`x86_64-macos`, `aarch64-macos`"
            ],
            [
              "`--windows`",
              "—",
              "`x86_64-windows`, `aarch64-windows`"
            ]
          ]
        }
      },
      {
        "id": "cross-compilation",
        "title": "Cross-compiling for other platforms",
        "text": "Without extra configuration, Ocean compiles for the host machine. To target another platform during `ocean build` or `ocean check`, set both `OCOS` and `OCARCH`. Because `ocean run` and `ocean test` execute the resulting binary, they only work when targeting the host.",
        "code": "OCOS=linux OCARCH=aarch64 ocean build -o app .",
        "note": "",
        "lang": "Terminal",
        "after": "If you only need the generated LLVM IR for another platform, `ocean build --emit-llvm` writes the program IR without requiring a target runtime or toolchain. Full binary builds and `ocean check` automatically pick up the managed toolchain you installed for that target.",
        "table": {
          "headers": [
            "OCOS",
            "OCARCH"
          ],
          "rows": [
            [
              "`linux`",
              "`x86_64`, `aarch64`, `riscv64`"
            ],
            [
              "`macos`",
              "`x86_64`, `aarch64`"
            ],
            [
              "`windows`",
              "`x86_64`, `aarch64`"
            ],
            [
              "`js`",
              "`wasm`"
            ]
          ]
        }
      },
      {
        "id": "manual-toolchains",
        "title": "Bringing your own toolchain",
        "text": "You don't have to use Ocean's managed bundles. Pointing `OCEAN_CLANG` to a custom Clang binary or wrapper, or setting `OCEAN_SYSROOT` to a native target sysroot, takes priority over any managed toolchain.",
        "code": "",
        "note": "",
        "after": "If your program depends on libffi or libcurl, make sure the target's development packages are installed as well. When resolving those libraries through `pkg-config`, point `PKG_CONFIG_LIBDIR` to the target's metadata directories and avoid leaving host paths in `PKG_CONFIG_PATH`. If the `.pc` files use paths relative to a separate sysroot, set `PKG_CONFIG_SYSROOT_DIR` to that sysroot.",
        "table": {
          "headers": [
            "Target",
            "What you need to supply"
          ],
          "rows": [
            [
              "Linux",
              "Target libc headers, CRT startup objects, compiler runtime libraries, and a compatible linker (a matching Linux cross-GCC installation provides all of these)."
            ],
            [
              "macOS",
              "The macOS SDK and a Mach-O linker such as `ld64.lld`. On a Mac, `xcode-select --install` installs the Command Line Tools; elsewhere, use `ocean target` or an osxcross toolchain."
            ],
            [
              "Windows",
              "A matching MinGW-w64 toolchain (such as LLVM-MinGW), plus `llvm-ar` on `PATH` when building library archives."
            ],
            [
              "WebAssembly",
              "A Clang build with WebAssembly support alongside LLD's `wasm-ld`."
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "tooling/packages",
    "group": "Tooling",
    "title": "Modules & dependencies",
    "description": "The ocean.mod file, depending on other modules through Git, local replacements, and how imports are resolved.",
    "sections": [
      {
        "id": "mod-file",
        "title": "The ocean.mod file",
        "text": "A module is a directory tree with an `ocean.mod` file at its root. Run `ocean mod init NAME` to create one; without a name, the current directory's name is used, and an existing file is never overwritten. By convention, the name is the address where the module's repository lives, such as `github.com/you/project`.",
        "code": "module github.com/example/application\n\nocean 0.1\n\nrequire (\n    github.com/example/collections v1.2.3\n)\n\nreplace github.com/example/collections => ../collections\n\nlink sqlite3",
        "note": "",
        "lang": "ocean.mod",
        "after": "`module` names the module. `ocean` records the language version. `require` lists dependencies and the version of each, which is a Git tag or branch name. `replace` substitutes a different source for a dependency: a local directory (which must contain its own `ocean.mod`) or another module and version. Only the root module's `replace` directives take effect, and they apply to every module in the build, including dependencies of dependencies. A dependency's own `replace` lines are ignored. `link` adds C libraries (`link sqlite3` links `-lsqlite3`) or object files inside the module to every program that uses one of the module's packages; the C interop section describes it. `require`, `replace`, and `link` can be written on one line or as parenthesized blocks. Paths may be quoted, and `//` starts a comment. A `go <version>` directive is an error.",
        "links": [
          {
            "label": "Linking C libraries",
            "href": "/docs/c-interop/linking/"
          }
        ]
      },
      {
        "id": "external",
        "title": "External modules and ocean fetch",
        "text": "External modules are declared in `ocean.mod` and fetched explicitly with `ocean fetch` rather than automatically during compilation. Running `ocean build`, `ocean check`, or `ocean test` never downloads remote repositories.\n\nRun `ocean fetch <url>[@version]` (where `@version` is `@latest` or a Git tag, defaulting to `latest`) to clone a module into `$OCEAN_MOD_CACHE` (or `$HOME/.cache/ocean/modules/<module>@<version>`, failing if neither is set), add or update its `require` entry in `ocean.mod`, and record its SHA-256 checksum in the root project's `ocean.sum`. If `<url>` is already declared in `ocean.mod` and no `@version` is given, `ocean fetch <url>` fetches the recorded version without editing `ocean.mod`. Running bare `ocean fetch` fetches every dependency declared in the root `ocean.mod` and transitively in each dependency's `ocean.mod`, recording all checksums in the root `ocean.sum`.",
        "code": "ocean fetch github.com/example/collections@v1.2.3\nocean fetch",
        "note": "",
        "lang": "Terminal",
        "after": "Modules are cloned directly from their Git repositories with Git hooks and interactive prompts disabled; there is no central module proxy. Each entry in `ocean.sum` is a deterministic SHA-256 checksum over the module's sorted relative file paths and contents (excluding `.git/`). During `ocean build`, `ocean check`, and `ocean test`, the compiler verifies every cached external dependency against `ocean.sum` and refuses to compile if a dependency is missing from the cache, absent from `ocean.sum`, or modified since download."
      },
      {
        "id": "local",
        "title": "Working on two modules at once",
        "text": "`replace` with a local path is the way to develop a library and an application together: the application builds against your working copy of the library instead of a downloaded version.",
        "code": "module example.com/app\n\nocean 0.1\n\nrequire example.com/lib v0.1.0\nreplace example.com/lib => ../lib",
        "note": "",
        "lang": "ocean.mod"
      },
      {
        "id": "resolution",
        "title": "How an import is found",
        "text": "For each import path, the compiler checks, in order: packages inside the current module (by full path, or by a path relative to the module root), the standard library, and the module's dependencies. The standard library lives in the `src` directory next to the compiler's `bin` directory, unless `OCEAN_SRC` points elsewhere.",
        "code": "",
        "note": ""
      },
      {
        "id": "target-files",
        "title": "Platform-specific files",
        "text": "Prefix a file's `package` declaration with `@target(selectors)`—such as `@target(native) package mypkg;` or `@target(wasm) package mypkg;`—to compile that file only for matching targets. Non-matching files are still checked for syntax and matching package name, then excluded before imports and declarations are resolved, so two platform-specific files can declare the same functions and types. Legacy `_native.oc` and `_wasm.oc` filename suffixes (and `_native_test.oc` / `_wasm_test.oc`) were removed in v0.7.0. For differences within a single file, attach `@target(...)` to declarations, imports, or `{ … }` blocks.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "Conditional compilation with @target",
            "href": "/docs/language/packages-and-imports/#section-target-blocks"
          }
        ]
      }
    ]
  },
  {
    "slug": "tooling/testing",
    "group": "Tooling",
    "title": "Testing",
    "description": "Write unit tests with the testing package and run them with ocean test.",
    "sections": [
      {
        "id": "writing",
        "title": "Writing a test",
        "text": "Tests live in files whose names end in `_test.oc`, next to the code they test. Mark a top-level function with `@test` and give it one parameter of type `*testing.T` (and no return values). Use the `T` to report failures. Any function name except `init` and `main` works—it does not have to start with `Test`, and unattributed `func TestXxx(t *testing.T)` functions are no longer discovered as tests in v0.7.0.",
        "code": "// file: ocean.mod\nmodule example.com/arithmetic\n\nocean 0.1\n// file: arithmetic.oc\npackage arithmetic;\n\nfunc Add(a, b int) int {\n    return a + b;\n}\n// file: arithmetic_test.oc\npackage arithmetic;\n\nimport \"testing\";\n\n@test\nfunc TestAdd(t *testing.T) {\n    if (Add(2, 3) != 5) {\n        t.Errorf(\"Add(2, 3) = {}, want 5\", Add(2, 3));\n    }\n}",
        "note": "",
        "after": "Run the tests with `ocean test` from the package directory. Test files are ignored by `ocean build` and `ocean run`, so test code never ends up in your program.\n\nTest files can define `extern func`s for code under test to call, but an `extern func` cannot be marked `@test`.\n\nA test file that declares the same package as the code can use its private names. A test file that declares `package arithmetic_test;` instead is an external test: it must import the package and can only use what it exports, which is a good way to test the public API. Both kinds can sit in the same directory."
      },
      {
        "id": "t-methods",
        "title": "Reporting results",
        "text": "",
        "code": "",
        "note": "",
        "after": "Format strings use `{}` placeholders, as in `io.Printf`. Stopping a test runs its deferred calls and cleanup functions, and the other tests continue. A panic inside a test fails that test only. Call `Fatal` and `Skip` only from the test's own thread, not from threads the test starts.",
        "table": {
          "headers": [
            "Method",
            "Effect"
          ],
          "rows": [
            [
              "`Error(values…)`, `Errorf(format, values…)`",
              "Record a failure and a message; the test keeps running"
            ],
            [
              "`Fatal(values…)`, `Fatalf(format, values…)`",
              "Record a failure and stop this test immediately"
            ],
            [
              "`Fail()`, `FailNow()`",
              "Mark the test failed, without a message; `FailNow` also stops it"
            ],
            [
              "`Log(values…)`, `Logf(format, values…)`",
              "Record a message, shown when the test fails or with `-v`"
            ],
            [
              "`Skip(values…)`, `Skipf(…)`, `SkipNow()`",
              "Stop the test and report it as skipped"
            ],
            [
              "`Failed()`, `Skipped()`, `Name()`",
              "Query the test's state and full name"
            ],
            [
              "`Cleanup(func())`",
              "Register a function to run when the test and its subtests finish"
            ],
            [
              "`Helper()`",
              "Accepted for compatibility; it doesn't change how failures are reported yet"
            ],
            [
              "`Run(name, func(*testing.T)) bool`",
              "Run a subtest; returns whether it passed"
            ],
            [
              "`Parallel()`",
              "Let this test run in parallel with others"
            ]
          ]
        }
      },
      {
        "id": "subtests",
        "title": "Subtests and table tests",
        "text": "`t.Run` runs a named subtest, which is handy for checking many cases with one loop. Subtest names are joined to the parent's with a slash in reports, such as `TestAdd/negative`, and a failing subtest fails its parent.",
        "code": "// file: ocean.mod\nmodule example.com/arithmetic\n\nocean 0.1\n// file: arithmetic.oc\npackage arithmetic;\n\nfunc Add(a, b int) int {\n    return a + b;\n}\n// file: arithmetic_test.oc\npackage arithmetic;\n\nimport \"testing\";\n\nstruct addCase {\n    name string;\n    a, b, want int;\n}\n\n@test\nfunc TestAddCases(t *testing.T) {\n    cases := []addCase{\n        addCase{\"small\", 1, 2, 3},\n        addCase{\"negative\", -4, 1, -3},\n    };\n    for (_, c := range cases) {\n        t.Run(c.name, func(t *testing.T) {\n            if (Add(c.a, c.b) != c.want) t.Errorf(\"got {}, want {}\", Add(c.a, c.b), c.want);\n        });\n    }\n}",
        "note": ""
      },
      {
        "id": "parallel",
        "title": "Parallel tests",
        "text": "Tests run one after another by default. A test that calls `t.Parallel()` pauses there and resumes once the package's other sequential tests have finished, alongside the other parallel tests. When several packages are tested together, the packages run concurrently. At most 16 tests run at once by default; `-t N` changes the limit and `--single-threaded` sets it to one.\n\nA parallel subtest resumes after its parent's function has returned, so the parent's deferred calls run before the subtest does. Use `t.Cleanup` for anything parallel subtests depend on: cleanup functions wait for all subtests to finish.",
        "code": "",
        "note": ""
      },
      {
        "id": "benchmarks",
        "title": "Benchmarks",
        "text": "`testing.Benchmark(f)` measures how long some code takes. `f` receives a `*testing.B` and runs the code `b.N` times; the benchmark calls it with larger and larger `N` until one round lasts about a second, then returns a `testing.BenchmarkResult`. Inside a test, `t.Benchmark(name, f)` does the same and logs the result, which `ocean test -v` shows:",
        "code": "@test\nfunc TestJoinSpeed(t *testing.T) {\n    parts := []string{\"a\", \"b\", \"c\"};\n    t.Benchmark(\"Join\", func(b *testing.B) {\n        for (i := 0; i < b.N; i++) strings.Join(parts, \",\");\n    });\n}",
        "note": "",
        "after": "The function passed to `Benchmark` gets copies of the variables it captures, so update outside state through a pointer. `ocean test` doesn't yet find `Benchmark…` functions on its own or take a `-bench` option, so call benchmarks from a test as shown. They count toward the test timeout.",
        "table": {
          "headers": [
            "API",
            "Effect"
          ],
          "rows": [
            [
              "`b.N`",
              "How many times to run the measured code in this round"
            ],
            [
              "`b.ResetTimer()`, `b.StopTimer()`, `b.StartTimer()`",
              "Leave setup work out of the measurement"
            ],
            [
              "`b.SetBytes(n)`",
              "Bytes processed per iteration, for a throughput figure"
            ],
            [
              "`testing.BenchmarkFor(duration, f)`",
              "Benchmark with a different target time, in nanoseconds"
            ],
            [
              "`result.NsPerOp()`, `result.MBPerSec()`, `result.String()`",
              "Read the result: time per iteration, throughput, or both as text"
            ]
          ]
        }
      },
      {
        "id": "running",
        "title": "Running tests",
        "text": "`ocean test` with no location tests the current directory. Pass several locations to test several packages, or use `./...` to include every package below a directory.",
        "code": "ocean test\nocean test ./...\nocean test parser lexer\nocean test . -v\nocean test . --json\nocean test . --timeout 30s",
        "note": "",
        "lang": "Terminal",
        "after": "In a terminal, `ocean test` shows a live display of running and finished tests. Scroll with the arrow or Page keys, press `f` or End to follow new output, and `q` or Ctrl+C to stop. While that display is active, tests read end-of-file from standard input, so use `--notty` for tests that read input. Output printed by tests is captured either way.\n\nThe command exits with status zero when every test passes (or there are none), and nonzero for any failure, compilation error, or timeout. Each JSON event has `Time`, `Action`, `Package`, and `Elapsed` fields, plus `Test` and `Output` where relevant; actions are `start`, `run`, `pause`, `cont`, `output`, `pass`, `fail`, and `skip`.",
        "table": {
          "headers": [
            "Option",
            "Effect"
          ],
          "rows": [
            [
              "`-v`",
              "Include passing tests in the final report"
            ],
            [
              "`--notty`",
              "Disable the live terminal display"
            ],
            [
              "`--no-color`",
              "Disable color (as does the `NO_COLOR` variable)"
            ],
            [
              "`--json`",
              "Print test events as JSON, one per line"
            ],
            [
              "`--outfile path`, `-o path`",
              "Also save the plain-text report to a file"
            ],
            [
              "`--jsonfile path`",
              "Also save JSON events to a file"
            ],
            [
              "`--hide-skipped`",
              "Leave skipped tests out of the details (they are still counted)"
            ],
            [
              "`--timeout duration`",
              "Fail if tests run longer than this (default `10m`; `0` disables)"
            ],
            [
              "`-t N`, `--single-threaded`",
              "Limit how many tests run at once"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "tooling/editor",
    "group": "Tooling",
    "title": "Editor support",
    "description": "Connect your editor to Ocean's language server for diagnostics, completion, navigation, and rename.",
    "sections": [
      {
        "id": "server",
        "title": "The language server",
        "text": "`ocean check --lsp` runs a Language Server Protocol server over standard input and output. Any editor with a generic LSP client can use it: configure the command `ocean` with the arguments `check` and `--lsp`, for files ending in `.oc`.\n\nIt provides diagnostics as you type (including for unsaved files), hover with resolved types, go to definition and find references across files and packages, rename, and completion of local names, fields, methods, enum variants, and package members. After `extern.`, it completes the file's `extern` declarations and the package's `extern func`s, and it leaves `extern func`s out of bare-name completion, since they can only be called with `extern.`. Completing the name of a package you haven't imported yet adds the import for you.\n\nRename works on symbols declared in the current module or in a local `replace` directory. Downloaded dependencies and the standard library cannot be renamed. Find references and rename search the package you are editing and the packages it loads, so a sibling package that imports a local replacement is updated only if that package is loaded. On Windows, which has no `fork`, each analysis runs in a separately launched worker process that receives your unsaved changes.",
        "code": "",
        "note": ""
      },
      {
        "id": "limits",
        "title": "What the editor checks",
        "text": "To stay fast, the language server stops after type checking: it does not generate code or link. Some problems, such as an unsupported feature in code generation or a missing C library, therefore only show up with `ocean check` or a build. Editor analysis also recovers from errors so that the rest of a file stays usable, while command-line builds are strict.",
        "code": "",
        "note": ""
      },
      {
        "id": "helix",
        "title": "Helix: get the files",
        "text": "The compiler repository ships everything Helix needs in `editors/helix`: a Tree-sitter grammar for highlighting, the highlight and indentation queries, and two color themes, `ocean-dark` and `ocean-light`, that match the code on this site. Clone the repository (or update your existing checkout), then copy the three parts into your Helix configuration directory. On Linux and macOS that is `~/.config/helix`; on Windows it is `%AppData%\\helix`.",
        "code": "git clone https://github.com/ocean-foundation/ocean-c.git\ncd ocean-c/editors/helix\n\nmkdir -p ~/.config/helix/grammars/ocean ~/.config/helix/runtime/grammars \\\n  ~/.config/helix/runtime/queries/ocean ~/.config/helix/themes\ncp -r grammar/. ~/.config/helix/grammars/ocean/\ncp queries/ocean/*.scm ~/.config/helix/runtime/queries/ocean/\ncp themes/*.toml ~/.config/helix/themes/",
        "note": "",
        "lang": "Terminal",
        "after": "The grammar source goes in `grammars/ocean`, and Helix writes the compiled grammar to `runtime/grammars`, which it does not create by itself; the queries in `runtime/queries/ocean`, which tell Helix how to color what the grammar finds; and the themes in `themes`."
      },
      {
        "id": "helix-languages",
        "title": "Helix: register the language",
        "text": "Add the Ocean language, its language server, and its grammar to `languages.toml` in the same directory. Replace `/home/you` with the absolute path of your home directory: the grammar `source` must be an absolute path.",
        "code": "[language-server.ocean-lsp]\ncommand = \"ocean\"\nargs = [\"check\", \"--lsp\"]\n\n[[language]]\nname = \"ocean\"\nscope = \"source.ocean\"\ninjection-regex = \"ocean\"\nfile-types = [\"oc\"]\nroots = [\"ocean.mod\", \".git\"]\ncomment-token = \"//\"\nblock-comment-tokens = { start = \"/*\", end = \"*/\" }\nlanguage-servers = [\"ocean-lsp\"]\ngrammar = \"ocean\"\nindent = { tab-width = 4, unit = \"    \" }\n\n[[grammar]]\nname = \"ocean\"\nsource = { path = \"/home/you/.config/helix/grammars/ocean\" }",
        "note": "",
        "lang": "languages.toml",
        "after": "If your editor runs a compiler straight from a source checkout rather than an installed one, also add `environment = { OCEAN_SRC = \"/path/to/ocean-src\" }` to the `ocean-lsp` section, as described below."
      },
      {
        "id": "helix-build",
        "title": "Helix: build the grammar",
        "text": "Ask Helix to compile the grammar, then check that everything is found. The command is `helix` or `hx`, depending on how Helix was installed. Building needs a C compiler, but not the Tree-sitter command-line tool.",
        "code": "helix --grammar build\nhelix --health ocean",
        "note": "",
        "lang": "Terminal",
        "after": "`helix --grammar build` builds every grammar in your configuration. To build only Ocean's, add `use-grammars = { only = [\"ocean\"] }` at the top of `languages.toml` while you run it, and remove the line afterwards if you use other languages. The health check should report the language server, the Tree-sitter parser, and the highlight and indent queries as found. Ocean doesn't ship textobject queries, so that line shows as missing."
      },
      {
        "id": "helix-theme",
        "title": "Helix: choose a theme",
        "text": "Select one of the Ocean themes in `config.toml`. `ocean-dark` uses Darcula-style colors and `ocean-light` uses IntelliJ-style ones. Both color the editor's interface to match this site as well as the code. You can also try them without editing the file by typing `:theme ocean-dark` in Helix.",
        "code": "theme = \"ocean-dark\"",
        "note": "",
        "lang": "config.toml",
        "after": "The themes work for every language, not only Ocean. Because Ocean's grammar recognizes tokens rather than full syntax, Ocean highlighting is close to, but not quite as detailed as, the code on this site. Its queries recognize keywords, types, functions and method calls, fields, enum variants, and standard-library package names from their surroundings."
      },
      {
        "id": "helix-update",
        "title": "Helix: updating",
        "text": "After pulling a new version of `ocean-c`, copy the files again and rerun `helix --grammar build`, then restart Helix. Restart only the language server, after updating the compiler, with `:lsp-restart`. For manual completion, bind a key to `completion` in `config.toml`; for example `C-space = \"completion\"` under `[keys.insert]`.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "Helix files in the compiler repository",
            "href": "https://github.com/ocean-foundation/ocean-c/tree/main/editors/helix"
          }
        ]
      },
      {
        "id": "checkout",
        "title": "Using a compiler from a source checkout",
        "text": "A compiler run straight from its build directory has no installed library next to it. If your editor starts such a compiler, set `OCEAN_SRC` in the language server's environment to your standard-library checkout, or standard-library imports won't resolve.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "tooling/webassembly",
    "group": "Tooling",
    "title": "WebAssembly",
    "description": "Compile Ocean packages to WebAssembly modules for a JavaScript host.",
    "sections": [
      {
        "id": "building",
        "title": "Building for WebAssembly",
        "text": "To target WebAssembly instead of your host platform, set both `OCOS=js` and `OCARCH=wasm` when running `ocean build` or `ocean check`. Adding `--emit-llvm` to `ocean build` outputs only the program's LLVM IR.",
        "code": "OCOS=js OCARCH=wasm ocean build . -o main.wasm",
        "note": "",
        "lang": "Terminal",
        "after": "This produces a `wasm32-unknown-unknown` module. Install the managed WebAssembly toolchain (Clang and `wasm-ld`) with `ocean target wasm-js`, then load the compiled `.wasm` file in a WebAssembly host to execute it."
      },
      {
        "id": "host",
        "title": "What the host provides",
        "text": "The module exports `main`, and every `extern func` under its own name. Functions it cannot resolve itself, such as memory allocation and other runtime support, are imported from the `env` module, and the JavaScript host must supply them. No JavaScript adapter is included. Ocean's integers remain 64-bit, while pointers are 32-bit, and C's `long` is 32-bit.\n\nWhich helpers a module imports depends on the code it contains, so check `WebAssembly.Module.imports` for your compiled module: a missing import stops instantiation even if the code that needs it never runs. Code that formats floats with `io` (including printing them and `io.FormatFloat`) imports the 128-bit shift helpers `env.__ashlti3` and `env.__lshrti3`. Each takes `(resultPointer: i32, low: i64, high: i64, shift: i32)`, returns nothing, and stores the 128-bit result at `resultPointer` as two little-endian 64-bit halves; in JavaScript the `i64` arguments are BigInts. `f128` arithmetic can likewise need the C toolchain's soft-float routines, such as `__addtf3`. The standard library's `net/http/tests/wasm.py` contains working implementations of these helpers.",
        "code": "",
        "note": ""
      },
      {
        "id": "library",
        "title": "The standard library on WebAssembly",
        "text": "Much of the standard library talks to the operating system through native system calls, and those parts have no WebAssembly implementation yet: output from `io` does not work, and importing `threads`, `sync`, or `term/tui` fails to compile. `net/http` compiles, but needs a transport supplied by the host. `time.Monotonic` imports `env.ocean_time_monotonic_ns`, which must return monotonic nanoseconds as a 64-bit integer (a BigInt in JavaScript), and `time.Now` imports `env.ocean_time_now_ns`, which must return nanoseconds since 1970 in the same way. The `os` file-system and environment functions return errors, and `os/signal` reports no signals. Packages that only compute, such as `strings`, `strconv`, `sort`, `unicode`, `path`, `math`, and `encoding/json`, work as they do natively.\n\nUse `@target(wasm) package …;` and `@target(native) package …;` (or `@target(...)` declarations and blocks) to provide different implementations for the two targets, and `asm wasm { … }` for WebAssembly-specific inline assembly.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/io",
    "group": "Standard library",
    "title": "io",
    "description": "Print and format text, read from standard input and files with scanners, and parse numbers.",
    "sections": [
      {
        "id": "printing",
        "title": "Printing",
        "text": "`io.Print` writes its arguments to standard output, and `io.Println` does the same and adds a newline. They accept any number of values of any type. A space is inserted between two neighboring arguments only when neither is a string, so `io.Println(1, 2)` prints `1 2`, while `io.Println(\"x=\", 1)` prints `x=1`. Include spaces in your strings where you want them.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    io.Println(1, 2, 3);\n    io.Println(\"total: \", 42);\n    io.Println(\"pi is about \", 3.14159);\n}",
        "note": "",
        "after": "Floats of every width (`f16`, `bf16`, `f32`, `float`, `f80`, and `f128`) print with two decimal places by default. Use `io.FormatFloat(x)`, or the matching function for another float type, for the full precision needed to read the value back exactly. Complex numbers print as `(1.50-2.00i)`. Integers of any width (`varint(n)` and `varuint(n)`) print as exact decimal numbers, even past 64 bits. Structs print as `{x: 1, y: 2}`, arrays as `[1 2 3]`, and enums as `Shape.Circle(1.50)`. Byte arrays (`[]i8`) print as numbers; cast them to `string` to print text. Maps cannot be printed directly yet."
      },
      {
        "id": "formatting",
        "title": "Formatting with placeholders",
        "text": "`io.Printf` and `io.Printfln` take a format string in which each `{}` is replaced by the next argument, printed as `io.Print` would print it. `Printfln` adds a newline. To include a literal `{` before a `}`, escape it with a backslash, written `\"\\\\{}\"` in an Ocean string. There are no width or precision specifiers.\n\n`io.Sprint` and `io.Sprintf` return the text instead of printing it. `Sprintf` returns a `Result<string>`. `Sprintf`, `Printf`, and `Printfln` panic when the number of arguments does not match the number of placeholders.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    label := io.Sprintf(\"{} apples cost {}\", 3, 1.5).unwrap();\n    io.Println(label);\n}",
        "note": ""
      },
      {
        "id": "results",
        "title": "Output results",
        "text": "The print functions return a `Result<int>` with the number of bytes written. Writing to standard output almost never fails, so most programs ignore the result. Check it when output goes somewhere that might fail, such as a closed pipe.",
        "code": "",
        "note": ""
      },
      {
        "id": "stdin",
        "title": "Reading from standard input",
        "text": "`io.Scanln()` reads one line from standard input, without the trailing newline. `io.Scan()` reads one word: it stops at any whitespace. Both return a `Result<string>`. An unavailable or closed standard input returns an error. At the end of input they succeed with an empty string. A carriage return before the newline is kept, so strip it yourself if you process Windows-style input.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    io.Print(\"What is your name? \");\n    name := io.Scanln().unwrap();\n    io.Println(\"Hello, \", name, \"!\");\n}",
        "note": ""
      },
      {
        "id": "scanner",
        "title": "Scanners",
        "text": "For files, or for more control, create a scanner with `io.NewScanner(file)`, passing an `os.File` opened for reading in text mode. Scanner methods panic if the scanner is uninitialized or its source file has been closed. A scanner buffers its input. Use one scanner per file and avoid mixing it with direct reads on the same file.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    file := os.Open(\"notes.txt\", os.FileMode.Read).unwrap();\n    defer file.Close();\n    scanner := io.NewScanner(file);\n    for (scanner.HasNextln().unwrap()) {\n        io.Println(\"> \", scanner.Scanln().unwrap());\n    }\n}",
        "note": "",
        "after": "The `HasNext` methods only look at data that is already available and never wait for more. That makes them ideal for files. On a terminal or pipe they may return `false` simply because the user hasn't typed anything yet.",
        "table": {
          "headers": [
            "Method",
            "Returns"
          ],
          "rows": [
            [
              "`Scanln()`",
              "`Result<string>`: the next line, without its newline"
            ],
            [
              "`Scan()`",
              "`Result<string>`: the next whitespace-separated word"
            ],
            [
              "`Scanc(delimiter)`",
              "`Result<string>`: text up to the given byte, which is consumed"
            ],
            [
              "`Scann(n)`",
              "`Result<io.ScanResult>`: up to `n` bytes in `Bytes`, with `End` set if input ended first"
            ],
            [
              "`HasNextln()`, `HasNext()`, `HasNextc(delimiter)`",
              "`Result<bool>`: whether a complete line, word, or segment is available without waiting"
            ]
          ]
        }
      },
      {
        "id": "parsing",
        "title": "Parsing numbers",
        "text": "`io.ParseInt(text)` reads a whole string as a base-10 integer, with an optional `+` or `-` sign. `io.ParseFloat(text)` reads a decimal number with an optional fraction and exponent, such as `-1.25e2` or `.5`, and also accepts `inf`, `infinity`, and `nan`. Both return an error `Result` instead of panicking if the text is not a valid number, has surrounding spaces or trailing characters, or is out of range.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    count := io.ParseInt(\"42\").unwrap();\n    ratio := io.ParseFloat(\"1.25e-2\").unwrapOrElse(0.0);\n    io.Println(count, \" \", ratio);\n    io.Println(io.ParseInt(\"12 apples\").error());\n}",
        "note": "",
        "after": "Number parsing and formatting are written in Ocean and don't depend on the C library or the system locale."
      },
      {
        "id": "float-text",
        "title": "Exact text for every float type",
        "text": "`io.FormatFloat(x)` returns a `float` as text with enough significant digits to read back as exactly the same value, and `io.ParseFloat` reads it back. Each other float type has its own pair, with the same text format. A parse function rounds once, directly to the nearest value of its type (ties to even), so `io.ParseFloat16(\"0.1\")` is the `f16` closest to 0.1, not the `float` 0.1 narrowed. A finite number that rounds past the type's largest value is an error.",
        "code": "package main;\n\nimport \"io\";\n\nfunc main() {\n    tenth := io.ParseFloat32(\"0.1\").unwrap();\n    largest := io.ParseFloat16(\"65504\").unwrap();\n    tooBig := io.ParseFloat16(\"70000\").hasError();     // past f16's range\n    io.Println(io.FormatFloat32(tenth), \" \", largest, \" \", tooBig);\n\n    third: f128 = 1;\n    third /= 3;\n    io.Println(io.FormatFloat128(third));\n}",
        "note": "",
        "after": "Infinities format as `inf` and `-inf`. Every NaN formats as `nan`, so a NaN's payload bits don't survive a round trip. `FormatFloat80` and `ParseFloat80` exist only when building for x86-64, so call them from a `@target(x86_64)` block in code that also builds for other targets.",
        "table": {
          "headers": [
            "Type",
            "Format",
            "Parse",
            "Digits"
          ],
          "rows": [
            [
              "`float`",
              "`FormatFloat(x)`",
              "`ParseFloat(text)`",
              "up to 17"
            ],
            [
              "`f32`",
              "`FormatFloat32(x)`",
              "`ParseFloat32(text)`",
              "up to 9"
            ],
            [
              "`f16`",
              "`FormatFloat16(x)`",
              "`ParseFloat16(text)`",
              "up to 5"
            ],
            [
              "`bf16`",
              "`FormatBFloat16(x)`",
              "`ParseBFloat16(text)`",
              "up to 4"
            ],
            [
              "`f128`",
              "`FormatFloat128(x)`",
              "`ParseFloat128(text)`",
              "up to 36"
            ],
            [
              "`f80` (x86-64 only)",
              "`FormatFloat80(x)`",
              "`ParseFloat80(text)`",
              "up to 21"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "library/os",
    "group": "Standard library",
    "title": "os",
    "description": "Open, read, and write files, manage directories and paths on disk, read environment variables and command-line arguments, and exit.",
    "sections": [
      {
        "id": "args-exit",
        "title": "Arguments and exit",
        "text": "`os.Args()` returns the command-line arguments as an array of strings. The first element is the path of the program itself, so the arguments you typed start at index 1. In an Ocean library called from C, `os.Args()` returns the host program's command line (it is empty on WebAssembly). `os.Exit(code)` ends the whole process immediately with the given status. It does not run deferred calls, so prefer returning from `main` when you can.",
        "code": "",
        "note": ""
      },
      {
        "id": "opening",
        "title": "Opening files",
        "text": "`os.Open(path, mode)` opens a file and returns a `Result<os.File>`. The mode chooses what you can do with the file. An invalid mode panics. Text and binary modes differ only in what you may do with them: a scanner can only read text-mode files.",
        "code": "",
        "note": "",
        "after": "`os.Stdin()`, `os.Stdout()`, and `os.Stderr()` return the standard streams as files. Copies of an `os.File` value refer to the same open file and share its position. Close a file with `Close()` when you are done; closing twice is harmless.",
        "table": {
          "headers": [
            "Mode",
            "Meaning"
          ],
          "rows": [
            [
              "`os.FileMode.Read`",
              "Read an existing file"
            ],
            [
              "`os.FileMode.Write`",
              "Create the file, or empty an existing one, and write"
            ],
            [
              "`os.FileMode.ReadWrite`",
              "Read and write, creating the file if needed without emptying it"
            ],
            [
              "`os.FileMode.Append`",
              "Write at the end, creating the file if needed"
            ],
            [
              "`os.FileMode.ReadAppend`",
              "Read, and write at the end"
            ],
            [
              "`Binary`, `BinaryWrite`, `BinaryReadWrite`, `BinaryAppend`, `BinaryReadAppend`",
              "The same modes for binary data (`Binary` is read-only)"
            ]
          ]
        }
      },
      {
        "id": "writing",
        "title": "Writing a file",
        "text": "`file.Write(text)` writes a string and returns a `Result<int>` with the number of bytes written.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    out := os.Open(\"notes.txt\", os.FileMode.Write).unwrap();\n    out.Write(\"first line\\nsecond line\\n\").unwrap();\n    out.Close();\n\n    file := os.Open(\"notes.txt\", os.FileMode.Read).unwrap();\n    io.Println(file.Size().unwrap());\n    file.Close();\n}",
        "note": ""
      },
      {
        "id": "reading",
        "title": "Reading bytes",
        "text": "For line- or word-based reading, wrap a file in an `io.Scanner`. For raw bytes, use the file's own read methods.",
        "code": "",
        "note": "",
        "after": "`Readchunk`, `Readend`, and `Readall` return dynamic byte arrays, so you can append to the result directly. To turn bytes into a string, cast them: `text := file.Readall().unwrap() -> string;`.\n\n`IsOpen()`, `CanRead()`, `CanWrite()`, and `IsBinary()` describe a file. `Read`, `Readn`, `Readchunk`, `Readend`, `Readall`, and `PollRead` panic if the file is closed or lacks read access. `Write` panics if the file is closed or lacks write access. `Size` panics if the file is closed. These methods return errors for operating-system failures. `Close()` and `Setpos()` panic if the operating system reports a failure. Calling `Read` again after it reports EOF also panics.",
        "table": {
          "headers": [
            "Method",
            "Returns"
          ],
          "rows": [
            [
              "`Read()`",
              "`Result<int>`: the next byte as 0–255, or -1 at end of file"
            ],
            [
              "`Readn(n)`",
              "`Result<os.ReadResult>`: exactly `n` bytes in `Bytes` (zero-padded), with `End` set if the file ended early"
            ],
            [
              "`Readchunk(n)`",
              "`Result<[]i8>`: up to `n` bytes; empty at end of file"
            ],
            [
              "`Readend()`",
              "`Result<[]i8>`: everything from the current position to the end"
            ],
            [
              "`Readall()`",
              "`Result<[]i8>`: the whole file, without moving the current position"
            ],
            [
              "`PollRead()`",
              "`Result<int>`: how many bytes can be read without waiting (0 if none yet); end of file also counts as ready"
            ],
            [
              "`Size()`",
              "`Result<int>`: the file's size in bytes"
            ],
            [
              "`Setpos(offset)`",
              "Move to a byte offset, from 0 up to the size"
            ]
          ]
        }
      },
      {
        "id": "errors",
        "title": "Handling a missing file",
        "text": "Opening a file that doesn't exist, or that you lack permission for, returns an error `Result` rather than panicking, so you can decide what to do.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    opened := os.Open(\"settings.txt\", os.FileMode.Read);\n    if (opened.hasError()) {\n        io.Println(\"using defaults: \", opened.error());\n        return;\n    }\n    file := opened.unwrap();\n    file.Close();\n}",
        "note": ""
      },
      {
        "id": "descriptors",
        "title": "Native handles",
        "text": "`os.FromDescriptor(fd, readable, writable)` wraps an existing operating-system file descriptor as an `os.File`, and `file.NativeHandle()` returns the descriptor of an open file. These are for interoperating with C code.",
        "code": "",
        "note": ""
      },
      {
        "id": "whole-files",
        "title": "Reading and writing whole files",
        "text": "`os.ReadFile(path)` returns a file's entire contents as a `Result<string>`, and `os.WriteFile(path, text)` creates or empties a file and writes the text, returning the number of bytes written. Both work on bytes, so they handle binary data too.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\nimport \"strings\";\n\nfunc main() {\n    os.WriteFile(\"todo.txt\", \"buy rope\\nmend sail\\n\").unwrap();\n    text := os.ReadFile(\"todo.txt\").unwrap();\n    io.Println(len(strings.Lines(text)), \" lines\");\n    os.Remove(\"todo.txt\").unwrap();\n}",
        "note": ""
      },
      {
        "id": "directories",
        "title": "Files and directories",
        "text": "These functions work with paths. Each returns a `Result`, and its error describes the operation, the path, and the reason given by the operating system, such as `os: mkdir data: File exists`.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    dir := os.MkdirTemp(\"example-\").unwrap();\n    defer os.RemoveAll(dir);\n    os.MkdirAll(dir + \"/data/raw\").unwrap();\n    os.WriteFile(dir + \"/data/b.txt\", \"\").unwrap();\n    os.WriteFile(dir + \"/data/a.txt\", \"\").unwrap();\n    files := []string{};\n    for (_, name := range os.ListDir(dir + \"/data\").unwrap()) {\n        if (!os.IsDir(dir + \"/data/\" + name)) files.append(name);\n    }\n    io.Println(files);\n}",
        "note": "",
        "after": "`RemoveAll` doesn't follow symbolic links: it removes a link itself, never what it points to. Combine these with the `path` package to build and take apart paths.",
        "table": {
          "headers": [
            "Function",
            "Effect"
          ],
          "rows": [
            [
              "`os.Mkdir(path)`, `os.MkdirAll(path)`",
              "Create a directory; `MkdirAll` also creates missing parents and succeeds if the directory exists"
            ],
            [
              "`os.ListDir(path)`",
              "`Result<[]string>`: the names in a directory, sorted, without `.` and `..`"
            ],
            [
              "`os.Remove(path)`",
              "Delete a file, a symbolic link, or an empty directory"
            ],
            [
              "`os.RemoveAll(path)`",
              "Delete a path and everything inside it; a missing path is not an error"
            ],
            [
              "`os.Rename(from, to)`",
              "Move or rename, replacing an existing file at `to`"
            ],
            [
              "`os.Chmod(path, mode)`",
              "Set permission bits, such as `493` (octal 0755); on Windows only the write bit matters"
            ],
            [
              "`os.Exists(path)`, `os.IsDir(path)`",
              "`bool`: whether something exists at the path, and whether it is a directory"
            ]
          ]
        }
      },
      {
        "id": "file-info",
        "title": "File information",
        "text": "`os.Stat(path)` returns a `Result<os.FileInfo>` describing a file, following symbolic links; `os.Lstat(path)` describes a link itself. A `FileInfo` has the fields `Name` (the last path element), `Size` in bytes, `ModTime` (nanoseconds since 1970, like `time.Now()`), and `Mode`, the file's type and permission bits. The methods `IsDir()`, `IsRegular()`, `IsSymlink()`, and `Perm()` decode `Mode`; the `const` globals `os.ModeDir`, `os.ModeRegular`, `os.ModeSymlink`, `os.ModeType`, and `os.ModePerm` are there if you need the bits.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    os.WriteFile(\"notes.txt\", \"hello\").unwrap();\n    info := os.Stat(\"notes.txt\").unwrap();\n    io.Println(info.Name, \" \", info.Size, \" \", info.IsRegular(), \" \", info.IsDir());\n    os.Remove(\"notes.txt\").unwrap();\n}",
        "note": "",
        "after": "On Windows, `ModTime` has whole-second precision, and permissions only record whether a file is read-only."
      },
      {
        "id": "same-file",
        "title": "Telling whether two paths are one file",
        "text": "Two different paths can name the same file: `notes.txt` and `./notes.txt`, a path through a symbolic link, or a hard link. Comparing the strings can't detect that, but `os.SameFile(a, b)` can. It takes two `FileInfo`s from `Stat` or `Lstat` and reports whether they describe the same file on disk, by comparing the device and inode on Linux and macOS, or the volume serial number and file index on Windows.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    os.WriteFile(\"notes.txt\", \"hello\").unwrap();\n    os.WriteFile(\"copy.txt\", \"hello\").unwrap();\n    notes := os.Stat(\"notes.txt\").unwrap();\n    same := os.SameFile(notes, os.Stat(\"./notes.txt\").unwrap());\n    copy := os.SameFile(notes, os.Stat(\"copy.txt\").unwrap());\n    io.Println(same, \" \", copy);       // equal contents are not the same file\n    os.Remove(\"notes.txt\").unwrap();\n    os.Remove(\"copy.txt\").unwrap();\n}",
        "note": "",
        "after": "`os.Stat` follows a symbolic link, so its `FileInfo` is the same file as the link's target, while `os.Lstat` of the link describes the link itself, which is a different file. A zero `FileInfo`, and every `FileInfo` on WebAssembly, has no identity, so `SameFile` returns `false` for it."
      },
      {
        "id": "environment",
        "title": "Environment variables",
        "text": "`os.Getenv(name)` returns a variable's value, or an empty string if it isn't set. `os.LookupEnv(name)` also reports whether it is set, which tells an unset variable from an empty one. `os.Setenv(name, value)` and `os.Unsetenv(name)` change the environment of this process and of programs it starts later with `os/exec`.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    os.Setenv(\"OCEAN_COLOR\", \"blue\").unwrap();\n    color, set := os.LookupEnv(\"OCEAN_COLOR\");\n    io.Println(color, \" \", set);\n    os.Unsetenv(\"OCEAN_COLOR\").unwrap();\n    color, set = os.LookupEnv(\"OCEAN_COLOR\");\n    io.Println(color, \" \", set);\n}",
        "note": "",
        "after": "Variable names can't be empty or contain `=`. `os.Getpid()` returns the process ID."
      },
      {
        "id": "process-paths",
        "title": "Working directory, program, and temporary files",
        "text": "",
        "code": "",
        "note": "",
        "after": "`MkdirTemp` and `CreateTemp` return the path; open the file with `os.Open`, and remove what you created when you are done. On Windows, `Realpath` makes a path absolute and normalizes it, but doesn't resolve links.",
        "table": {
          "headers": [
            "Function",
            "Result"
          ],
          "rows": [
            [
              "`os.Getwd()`, `os.Chdir(path)`",
              "Read or change the current working directory of the whole process"
            ],
            [
              "`os.Realpath(path)`",
              "`Result<string>`: the absolute path of an existing file, with symbolic links, `.`, and `..` resolved"
            ],
            [
              "`os.Executable()`",
              "`Result<string>`: the absolute path of the running program"
            ],
            [
              "`os.TempDir()`",
              "The directory for temporary files: `TMPDIR` if set, otherwise `/tmp`, or the Windows temporary directory"
            ],
            [
              "`os.MkdirTemp(prefix)`",
              "`Result<string>`: create a new private directory in `TempDir()` whose name starts with `prefix`"
            ],
            [
              "`os.CreateTemp(prefix)`",
              "`Result<string>`: create a new, empty, private file the same way"
            ]
          ]
        }
      },
      {
        "id": "platforms",
        "title": "Platforms",
        "text": "The file-system and environment functions work on Linux, macOS, and Windows, where paths may contain any Unicode characters. On WebAssembly they return errors, since there is no file system to talk to.",
        "code": "",
        "note": ""
      },
      {
        "id": "target",
        "title": "The target platform",
        "text": "`os.OS()` returns `\"linux\"`, `\"macos\"`, `\"windows\"`, or `\"js\"` for WebAssembly, and `os.Arch()` returns `\"x86_64\"`, `\"aarch64\"`, `\"riscv64\"`, or `\"wasm\"`. Both describe the platform the program was compiled for and are fixed when it is built.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\n\nfunc main() {\n    io.Println(\"built for \", os.Arch(), \"-\", os.OS());\n    if (os.OS() == \"windows\") io.Println(\"executables end in \", os.ExeSuffix());\n}",
        "note": "",
        "after": "`os.ExeSuffix()` is `\".exe\"` on Windows and empty elsewhere, `os.PathSeparator()` is the preferred path separator (`\\` on Windows, `/` elsewhere), and `os.PathListSeparator()` separates entries in `PATH`-like variables (`;` on Windows, `:` elsewhere). Use inline assembly selectors such as `asm x86_64/linux { … }` when the difference between platforms is in the machine code itself."
      },
      {
        "id": "windows",
        "title": "Windows-only functions",
        "text": "A few functions expose Windows behavior directly. They use Unicode paths, and on other platforms they return an error.",
        "code": "",
        "note": "",
        "after": "For code that should work everywhere, prefer the portable functions above, which also run on Windows.",
        "table": {
          "headers": [
            "Function",
            "Result"
          ],
          "rows": [
            [
              "`os.WindowsKnownFolder(id)`",
              "`Result<string>`: the path of a known folder, such as Documents, given its GUID with or without braces; follows folder redirection"
            ],
            [
              "`os.WindowsLookupEnv(name)`",
              "`Result<string>`: a Unicode environment variable; unset is an error, empty is a value"
            ],
            [
              "`os.WindowsStat(path)`",
              "`Result<os.WindowsPathInfo>`: `Exists` and `Directory`; a missing path sets `Exists` to false"
            ],
            [
              "`os.WindowsMkdir(path)`",
              "Create one directory under an existing parent"
            ],
            [
              "`os.WindowsReadDir(path)`",
              "`Result<[]os.WindowsDirEntry>`: each entry's `Name` and `Directory`, in file-system order"
            ],
            [
              "`os.WindowsRename(from, to)`, `os.WindowsRemove(path)`",
              "Move a file on the same volume (replacing the destination), or delete a file or empty directory"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "library/os/exec",
    "group": "Standard library",
    "title": "os/exec",
    "description": "Run other programs, pass them arguments, input, and environment variables, capture their output, chain them, limit how long they run, or run them in the background.",
    "sections": [
      {
        "id": "command",
        "title": "Running a command",
        "text": "`exec.Command(name, args...)` describes a program to run. The arguments are passed to it directly; no shell is involved, so spaces and quotes in arguments need no escaping. The name is looked up on `PATH` unless it contains a path. Then run it in one of three ways:",
        "code": "package main;\n\nimport \"io\";\nimport \"os/exec\";\n\nfunc main() {\n    command := exec.Command(\"echo\", \"hello\", \"world\");\n    io.Print(command.Output().unwrap());\n}",
        "note": "",
        "after": "A nonzero exit status counts as an error, so `unwrap()` panics if the program fails. After it finishes, the command's `ExitCode` field holds the exit status (or -1 if the program was killed by a signal). Each command can run only once. Calling `Run`, `Start`, `Output`, or `CombinedOutput` on a used command panics, even if the first attempt failed.",
        "table": {
          "headers": [
            "Method",
            "Behavior"
          ],
          "rows": [
            [
              "`Run()`",
              "Run with the parent's standard input and output; returns `Result<int>`"
            ],
            [
              "`Output()`",
              "Capture standard output as a `Result<string>`; standard error passes through"
            ],
            [
              "`CombinedOutput()`",
              "Capture standard output and standard error together, in the order written"
            ]
          ]
        }
      },
      {
        "id": "configuring",
        "title": "Working directory and environment",
        "text": "Set fields on the command before running it. `Dir` sets the working directory, and `Env` replaces the environment with a list of `KEY=value` strings; leaving either empty inherits the parent's.",
        "code": "package main;\n\nimport \"io\";\nimport \"os/exec\";\n\nfunc main() {\n    command := exec.Command(\"/bin/sh\", \"-c\", \"echo \\\"$GREETING from $PWD\\\"\");\n    command.Env = []string{\"GREETING=hello\"};\n    command.Dir = \"/tmp\";\n    io.Print(command.Output().unwrap());\n}",
        "note": ""
      },
      {
        "id": "lookpath",
        "title": "Finding programs",
        "text": "`exec.LookPath(name)` returns the full path of the program that `name` would run, or an error if it isn't found.",
        "code": "",
        "note": ""
      },
      {
        "id": "stdin",
        "title": "Standard input",
        "text": "By default a command reads the parent's standard input. `command.SetStdin(text)` gives it that text instead, with end of file after it. The text is staged in a temporary file, so any amount can be passed without blocking.",
        "code": "package main;\n\nimport \"io\";\nimport \"os/exec\";\n\nfunc main() {\n    command := exec.Command(\"tr\", \"a-z\", \"A-Z\");\n    command.SetStdin(\"hello\\n\");\n    io.Print(command.Output().unwrap());\n}",
        "note": ""
      },
      {
        "id": "background",
        "title": "Running in the background",
        "text": "`command.Start()` starts the program without waiting for it and returns a `Result<exec.Process>`. The program shares the parent's output streams. Call `Wait()` on the process to wait for it to finish; like `Run`, it returns an error when the program fails. `Poll()` reports whether it has finished without waiting, and `Kill()` ends it immediately.",
        "code": "package main;\n\nimport \"io\";\nimport \"os/exec\";\nimport \"time\";\n\nfunc main() {\n    command := exec.Command(\"sleep\", \"10\");\n    process := command.Start().unwrap();\n    io.Println(\"started process \", process.Pid);\n    time.Sleep(100 * time.Millisecond);\n    if (!process.Poll().unwrap()) process.Kill().unwrap();\n    process.Wait();\n    io.Println(\"exit code \", process.ExitCode, \", signal \", process.Signal);\n}",
        "note": "",
        "after": "After the process finishes, `ExitCode` holds its exit status, or -1 if a signal ended it; `Signal` then holds the signal number (Linux and macOS only). Waiting again returns the same result. `Wait`, `Poll`, and `Kill` panic on an uninitialized `Process`. `Kill` returns an error if the process has already finished and been collected. Always call `Wait` eventually, even after `Kill`, to release the process. Keep the `Process` in a variable and call its methods on that variable."
      },
      {
        "id": "timeouts",
        "title": "Timeouts and cancellation",
        "text": "Set `Timeout` (in nanoseconds) on a command to limit how long it may run. If it is still running when the time is up, it is killed and `Run` returns the error `exec: command timed out`, with `ExitCode` set to -1. For a command started with `Start`, the same limit applies to `Wait`, and `process.WaitTimeout(duration)` adds a limit to a single wait.",
        "code": "package main;\n\nimport \"io\";\nimport \"os/exec\";\nimport \"time\";\n\nfunc main() {\n    command := exec.Command(\"sleep\", \"10\");\n    command.Timeout = 100 * time.Millisecond;\n    io.Println(command.Run().error());\n}",
        "note": "",
        "after": "To stop a command from another thread, give it an `exec.Cancellation` through the `Cancel` field and call `cancel.Cancel()`. The command is killed and its `Run`, `Output`, `CombinedOutput`, `RunCaptured`, `Pipeline`, or `Wait` returns `exec: command canceled`. Keep the cancellation in one place and pass its address; one cancellation can stop several commands, and canceling is permanent.\n\nOnce a command starts in the background, through `Start` or through `Run` with a `Timeout` or `Cancel`, its `Process` field holds the running process as an `Optional<exec.Process>`. It shares its state with the `Process` that `Start` returns. In the rare case that the program can't be killed when its time runs out, `Run` returns immediately with an error ending in `and the process could not be killed`. The program may still be running, so stop and release it through `command.Process`: call `Kill()`, then `Wait()`."
      },
      {
        "id": "streaming",
        "title": "Streaming pipes, signals, and PTYs",
        "text": "For long-running or interactive subprocesses (such as LSP or ACP servers), attach live OS pipes with `StdinPipe()`, `StdoutPipe()`, `StderrPipe()`, or `CombinedPipe()`, or redirect streams with `SetStdinFile`, `SetStdout`, `SetStderr`, `NullStdin`, `NullStdout`, `NullStderr`, and `MergeStderr`. Each pipe returns an `os.File` that works directly with `os.PollFiles`, `io.NewScanner`, `io.Copy`/`io.ReadAll`, and `encoding/json`'s `NewDecoder`/`NewEncoder`.\n\n`RunCaptured() Result<OutputResult>` captures stdout and stderr separately (`OutputResult{Stdout, Stderr, ExitCode, Signal}`) and preserves both streams even on nonzero exit. Set `MaxOutputBytes` to bound captured output, `ClearEnv` for an empty environment (or `SetEnv`/`UnsetEnv` to modify the inherited `os.Environ()`), `NewProcessGroup` to isolate the child in its own process group, and `KillOnParentExit` for automatic child cleanup if the parent exits (Linux and Windows). `Process` also provides `IsRunning()`, `SendSignal(sig)`, `Terminate()`, `Stop(grace)`, `SignalGroup(sig)`, and `KillTree()`.\n\nFor interactive programs that require a terminal, `os/pty` provides `pty.Start(&cmd, rows, cols)` and `pty.StartCommand(...)` (POSIX PTY on Linux/macOS, ConPTY on Windows) with `Readchunk`, `Write`, `PollRead`, `Resize(rows, cols)`, `Wait`, `Terminate`, `Kill`, and `Close()`.",
        "code": "",
        "note": ""
      },
      {
        "id": "pipelines",
        "title": "Pipelines",
        "text": "`exec.Pipeline(&first, &second, …)` connects commands with real OS pipes and runs all stages concurrently, feeding each command's stdout to the next command's stdin and returning the last stage's output. Only the first command may configure stdin. For background streaming pipelines, use `exec.StartPipeline(&first, &second, …) Result<PipelineProcess>`. If a command fails, the error names it, as in `exec: pipeline command 2: …`.",
        "code": "package main;\n\nimport \"io\";\nimport \"os/exec\";\n\nfunc main() {\n    list := exec.Command(\"printf\", \"cherry\\napple\\nbanana\\n\");\n    sorted := exec.Command(\"sort\");\n    upper := exec.Command(\"tr\", \"a-z\", \"A-Z\");\n    io.Print(exec.Pipeline(&list, &sorted, &upper).unwrap());\n}",
        "note": "",
        "after": "All pipeline stages run concurrently over real OS pipes and honor `Timeout`, `Cancel`, and `MaxOutputBytes`."
      },
      {
        "id": "limits",
        "title": "Limitations",
        "text": "`os/exec` and `os/pty` work on Linux, macOS, and Windows, but not on WebAssembly. `KillOnParentExit` is supported on Linux and Windows (and returns an error on macOS).",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/encoding/json",
    "group": "Standard library",
    "title": "encoding/json",
    "description": "Encode Ocean values as JSON text, decode JSON into dynamic values, format documents, and read or write streams of them.",
    "sections": [
      {
        "id": "marshal",
        "title": "Encoding",
        "text": "`json.Marshal(value)` returns the JSON text for a value as a `Result<string>`. It handles `null`, booleans, strings, integers, finite floats of every width, structs, `map[string]any`, `mixed []any`, and dynamic arrays of strings, integers, floats, and booleans. Exported struct fields whose names start with an uppercase letter (and are not marked `@private`) are written with their exact names, in declaration order; lowercase fields (even if marked `@export`) and `@private` fields are left out. Object keys from maps come out sorted. Types it can't encode produce an error.\n\nEach float is written with enough digits to read back as the same value of its own type, so an `f128` field keeps all of its precision, and an `f16` writes the exact value it holds (`0.1` stored in an `f16` is `0.0999755859375`). JSON has no complex numbers, so marshaling a built-in complex value is an error.",
        "code": "package main;\n\nimport \"io\";\nimport \"encoding/json\";\n\nstruct Person {\n    Name string;\n    Age int;\n    Tags []string;\n}\n\nfunc main() {\n    io.Println(json.Marshal(Person{\"Ada\", 36, []string{\"math\"}}).unwrap());\n}",
        "note": ""
      },
      {
        "id": "unmarshal",
        "title": "Decoding",
        "text": "`json.Unmarshal(text)` parses a document and returns a `Result<any>`. Objects become `map[string]any`, arrays become `mixed []any`, strings, booleans, and `null` become their Ocean equivalents, and numbers become `json.Number`. Use type assertions or type switches to navigate the result.",
        "code": "package main;\n\nimport \"io\";\nimport \"encoding/json\";\n\nfunc main() {\n    value := json.Unmarshal(\"{\\\"name\\\": \\\"Lin\\\", \\\"scores\\\": [1, 2.5]}\").unwrap();\n    object := value.(map[string]any);\n    name := object[\"name\"].(string);\n    scores := object[\"scores\"].(mixed []any);\n    second := scores[1].(json.Number).Float64().unwrap();\n    io.Println(name, \" \", len(scores), \" \", second);\n}",
        "note": ""
      },
      {
        "id": "number",
        "title": "json.Number",
        "text": "A `json.Number` keeps the number's original text in its `Text` field, so large integers and exact decimal spellings aren't lost. Convert it with `Int64()`, `Float64()`, `Float32()`, or `Float128()`, which return a `Result` and fail if the value doesn't fit the type. Each float conversion rounds the text once, straight to its type, so `Float128()` keeps digits that `Float64()` would lose.",
        "code": "",
        "note": ""
      },
      {
        "id": "valid",
        "title": "Validation and limits",
        "text": "`json.Valid(text)` reports whether a string is one complete, valid JSON document. Decoding checks UTF-8, escape sequences, and number syntax, and limits nesting to 128 levels. When an object repeats a key, the last value wins.\n\nThere is no automatic decoding into structs and no field tags; implement `Unmarshaler` and `Marshaler` instead. Fixed-size arrays, pointers, and maps with non-`any` values such as `map[string]int` can't be encoded yet; convert them to supported types first.",
        "code": "",
        "note": ""
      },
      {
        "id": "custom",
        "title": "Custom encoding and decoding",
        "text": "A type with a `MarshalJSON() Result<string>` method satisfies `json.Marshaler`, and `Marshal` calls that method wherever it finds such a value: at the top level, in a struct field, a map value, or an array element. An error from the method is returned unchanged, and output that isn't valid JSON is rejected. The output is compacted before it is included.\n\nFor decoding, implement `UnmarshalJSON(text string) Result<bool>` (`json.Unmarshaler`), usually on a pointer receiver, and call `json.UnmarshalTo(text, &value)`. It checks that the text is valid JSON and passes it to your method, which can call `json.Unmarshal` to read the generic value.",
        "code": "package main;\n\nimport \"io\";\nimport \"encoding/json\";\n\nstruct Place { latitude float; longitude float; }\n\nfunc (p Place) MarshalJSON() Result<string> {\n    return Result<string>.value(\"{\\\"lat\\\": \" + io.Sprint(p.latitude) + \", \\\"lon\\\": \" + io.Sprint(p.longitude) + \"}\");\n}\n\nstruct Point { x int; y int; }\n\nfunc (p *Point) UnmarshalJSON(text string) Result<bool> {\n    pair := json.Unmarshal(text).unwrap().(mixed []any);\n    if (len(pair) != 2) return Result<bool>.error(\"point: expected two numbers\");\n    p.x = pair[0].(json.Number).Int64().unwrap();\n    p.y = pair[1].(json.Number).Int64().unwrap();\n    return Result<bool>.value(true);\n}\n\nfunc main() {\n    io.Println(json.Marshal(Place{51.5, -0.12}).unwrap());\n    point: Point;\n    json.UnmarshalTo(\"[3, 4]\", &point).unwrap();\n    io.Println(point.x, \" \", point.y);\n}",
        "note": ""
      },
      {
        "id": "formatting",
        "title": "Formatting",
        "text": "`json.MarshalIndent(value, prefix, indent)` encodes a value with one array element or object member per line. Each line after the first starts with `prefix` followed by one `indent` per level of nesting, and empty arrays and objects stay `[]` and `{}`. `json.Indent(text, prefix, indent)` does the same for existing JSON text, and `json.Compact(text)` removes all insignificant whitespace. All three return an error for invalid input.",
        "code": "package main;\n\nimport \"io\";\nimport \"encoding/json\";\n\nstruct Person { Name string; Tags []string; }\n\nfunc main() {\n    io.Println(json.MarshalIndent(Person{\"Ada\", []string{\"math\"}}, \"\", \"  \").unwrap());\n}",
        "note": ""
      },
      {
        "id": "streams",
        "title": "Streams",
        "text": "`json.NewEncoder(out)` writes a sequence of documents, one per line, and `json.NewDecoder(in)` reads them back. They work with an `os.File`, or with any type that has a `Write(text string) Result<int>` or `Readchunk(count int) Result<[]i8>` method. `encoder.Encode(value)` writes one document; `encoder.SetIndent(prefix, indent)` switches it to indented output. `decoder.Decode()` returns the next document as `Unmarshal` would, and `decoder.More()` reports whether another one follows.",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\nimport \"encoding/json\";\n\nfunc main() {\n    path := os.CreateTemp(\"events-\").unwrap();\n    output := os.Open(path, os.FileMode.Write).unwrap();\n    encoder := json.NewEncoder(output);\n    encoder.Encode(map[string]any{\"type\": \"start\"}).unwrap();\n    encoder.Encode(map[string]any{\"type\": \"stop\"}).unwrap();\n    output.Close();\n\n    input := os.Open(path, os.FileMode.Read).unwrap();\n    decoder := json.NewDecoder(input);\n    count := 0;\n    last := \"\";\n    for (decoder.More()) {\n        event := decoder.Decode().unwrap().(map[string]any);\n        last = event[\"type\"].(string);\n        count++;\n    }\n    input.Close();\n    os.Remove(path);\n    io.Println(count, \" events, last: \", last);\n}",
        "note": "",
        "after": "Documents may be separated by any whitespace, so the decoder reads newline-delimited JSON as well as concatenated documents. It reads its input in chunks and keeps only what it hasn't decoded yet. At the end of the stream, `Decode` returns an error equal to `json.EndOfInput`; a document cut off by the end of the input is a different error. After an invalid document, the decoder continues with the next one."
      }
    ]
  },
  {
    "slug": "library/net/http",
    "group": "Standard library",
    "title": "net/http",
    "description": "HTTP/1.1 and HTTPS clients and servers with TLS 1.2/1.3, routing, cookies, timeouts, and cancellation.",
    "sections": [
      {
        "id": "get",
        "title": "Making a request",
        "text": "`http.Get(url)` fetches a URL and returns a `Result<http.Response>`. The response has `StatusCode` (such as `200`), `Status` (such as `200 OK`), `Header`, `Trailer`, `Body` (an owned string), and `TLS Optional<ConnectionState>`. Status codes such as 404 are normal responses, not errors; errors are reserved for failures such as an unreachable server or an invalid certificate.",
        "code": "package main;\n\nimport \"io\";\nimport \"net/http\";\n\nfunc main() {\n    response := http.Get(\"https://example.com/\").unwrap();\n    io.Println(response.StatusCode, \" \", response.Header.Get(\"Content-Type\"));\n    io.Println(len(response.Body), \" bytes\");\n}",
        "note": "",
        "after": "`http.Head(url)`, `http.Post(url, contentType, body)`, and `http.PostForm(url, data)` are also available on both the package and `http.Client`."
      },
      {
        "id": "client",
        "title": "Clients, redirects, cookies, and timeouts",
        "text": "For control over requests, declare an `http.Client` and set its fields; the zero value works. `Timeout` is a time limit in nanoseconds for the whole request, from connecting to reading the last byte, so use the units from the `time` package. Zero means no limit. A negative `Timeout` panics when the client sends a request. `MaxResponseBytes` caps the response size (16 MiB by default). `Client` also supports `RedirectPolicy` (`Follow` / `NoFollow`), `MaxRedirects` (default 10), `CheckRedirect`, `Jar` (`http.NewCookieJar()`), and `ProxyURL`.",
        "code": "package main;\n\nimport \"io\";\nimport \"net/http\";\nimport \"time\";\n\nfunc main() {\n    client: http.Client;\n    client.Timeout = 5 * time.Second;\n    request := http.NewRequest(\"POST\", \"https://example.com/items\", \"{\\\"name\\\": \\\"rope\\\"}\").unwrap();\n    request.Header.Set(\"Content-Type\", \"application/json\");\n    response := client.Do(request).unwrap();\n    io.Println(response.Status);\n}",
        "note": "",
        "after": "`http.NewRequest(method, url, body)` accepts HTTP/HTTPS URLs including bracketed IPv6 literals (`http://[::1]:8080/path`); an empty method means GET. `client.Do(request)` sends it. A timed-out request fails with the error `http: timeout exceeded`. URL, query, cookie, and auth helpers include `PercentEncode`/`PercentDecode`, `QueryParse`/`QueryEncode`, `Base64Encode`/`Base64Decode`, `Cookie`, `SameSite`, `ParseSetCookie`, `ParseCookies`, and `SetCookie`."
      },
      {
        "id": "server",
        "title": "Servers, routing, and static files",
        "text": "The server API follows Go's `net/http` design with `Server`, `ServeMux`, `Handler`, `HandlerFunc`, `ResponseWriter`, and `Flusher` (for chunked/SSE streaming). `ServeMux` supports method prefixes (`\"GET /items\"`), host prefixes, and named path wildcards (`\"/users/{id}\"`, `\"/files/{path...}\"`, read via `r.PathValue(\"id\")`).",
        "code": "package main;\n\nimport \"net/http\";\n\nfunc main() {\n    mux := http.NewServeMux();\n    mux.HandleFunc(\"GET /hello/{name}\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"Content-Type\", \"text/plain\");\n        if (name := r.PathValue(\"name\")) w.Write(\"hello \" + name);\n    });\n    http.ListenAndServe(\":8080\", mux).unwrap();\n}",
        "note": "",
        "after": "`Server` provides `Listen`, `Serve`, `ServeTLS`, `ListenAndServe`, `ListenAndServeTLS`, `Close`, and graceful `Shutdown(timeout)`, with configurable `ReadTimeout`, `WriteTimeout`, `IdleTimeout`, `MaxHeaderBytes`, `MaxBodyBytes`, `MaxConnections`, and `ErrorLog`. Static file and middleware helpers include `FileServer` (handle-confined to its root directory), `ServeFile`, `ServeContent` (MIME detection, `ETag`, `Range`), `StripPrefix`, `MaxBytesHandler`, `Error`, `NotFound`, and `Redirect`."
      },
      {
        "id": "headers",
        "title": "Headers",
        "text": "`Header` is used for both requests and responses. `Set` replaces a header's value, `Add` appends another value, `Get` returns the first value (or an empty string), `Lookup` returns `Optional<string>`, `Values` returns all of them, and `Del` removes the header. Names are case-insensitive. The client manages `Host`, `Connection`, `Content-Length`, and `Transfer-Encoding` itself, and setting them is an error.",
        "code": "",
        "note": ""
      },
      {
        "id": "cancel",
        "title": "Cancellation",
        "text": "To cancel a request from another thread, create an `http.Cancellation`, attach it with `http.NewRequestWithCancel(&cancel, method, url, body)` or `request.WithCancel(&cancel)`, and call `cancel.Cancel()`. The request then fails with `http: request canceled`. Keep the cancellation value in one place (don't copy it) and alive until the request has finished. One cancellation can cancel several requests, and `cancel.Canceled()` reports whether `Cancel` has been called.",
        "code": "",
        "note": ""
      },
      {
        "id": "tls",
        "title": "TLS, security, and limits",
        "text": "`http.TLSConfig` configures both clients (`Client.TLSClientConfig`) and servers (`Server.TLSConfig`): `RootCAFile`, `ClientCAFile`/`ClientCAPEM` (mTLS), `CertFile`/`KeyFile`, in-memory `CertPEM`/`KeyPEM`, `ServerName`, `MinVersion`/`MaxVersion` (`TLSVersion.Default`, `TLS12`, `TLS13`; defaults to TLS 1.2+), `ClientAuth` (`None`, `VerifyIfGiven`, `RequireAndVerify`), and `InsecureSkipVerify` (default `false`).\n\nHTTP/2, HTTP/3, response compression, and client connection pooling are not implemented yet. URL paths must already be percent-encoded.",
        "code": "",
        "note": ""
      },
      {
        "id": "requirements",
        "title": "Requirements",
        "text": "Native clients use libcurl 7.68 or newer, built with TLS support. The installer's dependency bundle includes it; otherwise install your system's libcurl development package (such as `libcurl4-openssl-dev` on Debian and Ubuntu). The compiler links libcurl automatically for programs that import `net/http`. Native TLS servers dynamically load OpenSSL (`libssl`) at runtime with no extra link flags.\n\nOn WebAssembly, the package compiles, but you must supply a transport by setting `client.Transport` to an `http.RoundTripper`: a value with a `RoundTrip(request Request) Result<Response>` method that performs the request through the host. A transport can be set on native targets too, for example to record requests in tests.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/term",
    "group": "Standard library",
    "title": "term",
    "description": "Query terminal size, detect terminals, read passwords without echo, and switch to raw mode.",
    "sections": [
      {
        "id": "functions",
        "title": "Functions",
        "text": "Every function takes an open `os.File`, usually `os.Stdin().unwrap()`, and returns a `Result`. The package never closes the file.",
        "code": "",
        "note": "",
        "table": {
          "headers": [
            "Function",
            "Result"
          ],
          "rows": [
            [
              "`term.IsTerminal(file)`",
              "`Result<bool>`: whether the file is a terminal (a pipe or regular file gives `false`)"
            ],
            [
              "`term.GetSize(file)`",
              "`Result<term.Size>`: the terminal's `Width` in columns and `Height` in rows"
            ],
            [
              "`term.ReadPassword(file)`",
              "`Result<string>`: one line of input read without echoing it"
            ],
            [
              "`term.MakeRaw(file)`",
              "`Result<bool>`: save the current settings and switch to raw mode"
            ],
            [
              "`term.Restore(file)`",
              "`Result<bool>`: restore the settings saved by `MakeRaw`. A closed file or missing saved settings causes a panic. Native restoration failures return errors."
            ]
          ]
        }
      },
      {
        "id": "example",
        "title": "Example",
        "text": "",
        "code": "package main;\n\nimport \"io\";\nimport \"os\";\nimport \"term\";\n\nfunc restore(input os.File) {\n    term.Restore(input).unwrap();\n}\n\nfunc main() {\n    input := os.Stdin().unwrap();\n    if (!term.IsTerminal(input).unwrap()) {\n        io.Println(\"not a terminal\");\n        return;\n    }\n    size := term.GetSize(input).unwrap();\n    io.Println(size.Width, \" columns, \", size.Height, \" rows\");\n\n    io.Print(\"Password: \");\n    password := term.ReadPassword(input).unwrap();\n    io.Println();\n    io.Println(\"read \", len(password), \" characters\");\n\n    term.MakeRaw(input).unwrap();\n    defer restore(input);\n    key := input.Readchunk(1).unwrap();\n}",
        "note": "",
        "after": "`ReadPassword` prints neither a prompt nor a newline, so print them yourself as shown. It restores the terminal's settings afterward, even if reading fails."
      },
      {
        "id": "raw-mode",
        "title": "Raw mode",
        "text": "In raw mode the terminal delivers each key press immediately, without waiting for Enter, and does not echo or interpret special keys: Ctrl+C arrives as a byte rather than stopping the program. Always restore the terminal before your program exits; registering `Restore` with `defer` right after `MakeRaw` makes that automatic, including during a panic. Settings cannot be restored if the process is killed.\n\nFor full-screen interactive programs, the `term/tui` package handles raw mode, input decoding, and redrawing for you.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/term/tui",
    "group": "Standard library",
    "title": "term/tui",
    "description": "Build interactive terminal applications with a model, an update function, and a view.",
    "sections": [
      {
        "id": "architecture",
        "title": "The model–update–view loop",
        "text": "`term/tui` structures an interactive terminal program as a loop, in the style of the Bubble Tea library. Your application state is a model, a type with three methods:",
        "code": "interface Model {\n    Init() Cmd;\n    Update(message Msg) (Model, Cmd);\n    View() string;\n}",
        "note": "",
        "after": "`View` returns the text to show on screen. `Update` receives each event, such as a key press, a mouse click, a resize, or a timer, and returns the new model. `Init` runs once at the start. Both `Init` and `Update` also return a command: a function the framework runs in the background, whose returned message is later fed back into `Update`. `Msg` is simply `any`, and `Cmd` is `func() Msg`.\n\nThe three methods always run one at a time, on the thread that called `Run`, so model state never needs locking. Commands run on separate threads; give them copies of the data they need rather than letting them touch the model."
      },
      {
        "id": "counter",
        "title": "A complete program",
        "text": "This counter increases every second, responds to the arrow keys and the mouse, and quits on `q` or Ctrl+C.",
        "code": "package main;\n\nimport \"io\";\nimport \"term/tui\";\nimport \"time\";\n\nstruct counter { count int; }\nstruct tickMsg {}\n\nfunc (model counter) Init() tui.Cmd {\n    return tui.Tick(time.Second, tickMsg{});\n}\n\nfunc (model counter) Update(message tui.Msg) (tui.Model, tui.Cmd) {\n    switch (event := message.(type)) {\n        case tui.KeyMsg:\n            if (event.Key == \"ctrl+c\" || event.Text == \"q\") return model, tui.Quit;\n            if (event.Key == \"up\") model.count++;\n            if (event.Key == \"down\") model.count--;\n        case tui.MouseMsg:\n            if (event.Action == \"press\" && event.Button == \"left\") model.count++;\n        case tickMsg:\n            model.count++;\n            return model, tui.Tick(time.Second, tickMsg{});\n        case tui.EOFMsg:\n            return model, tui.Quit;\n    }\n    return model, tui.NoCmd;\n}\n\nfunc (model counter) View() string {\n    return \"Count: \" + io.Sprint(model.count) + \"\\n↑/↓ or click to change, q to quit\";\n}\n\nfunc main() {\n    program := tui.NewProgram(counter{}, tui.Options{AltScreen: true, Mouse: true});\n    program.Run().unwrap();\n}",
        "note": "",
        "after": "`counter` uses value receivers, so `Update` changes its own copy and returns it. A model can also be a pointer to a struct, whose methods modify it in place and return the same pointer. Notice that `tui.Quit` and `tui.NoCmd` are passed as function values, without parentheses. Ticks fire once; schedule the next one from `Update` to repeat.\n\n`Run` returns the final model as a `Result<tui.Model>`; assert it back to your type, as in `final.(counter)`, if you need its state."
      },
      {
        "id": "program",
        "title": "Programs and options",
        "text": "`tui.NewProgram(model, options)` creates a program, and `program.Run()` takes over the terminal until a quit message arrives, then restores it. A second `Run` call panics, even if the first is still running. Keep the program in one variable and don't copy it. `program.Send(message)` delivers a message from any thread, and `program.Quit()` asks it to stop.",
        "code": "",
        "note": "",
        "after": "Without `AltScreen`, the view is drawn inline, starting at the current line. Only redrawn lines are repainted. While `Run` is active, don't read standard input or print to standard output elsewhere: return everything through `View`.",
        "table": {
          "headers": [
            "Option",
            "Effect"
          ],
          "rows": [
            [
              "`AltScreen: true`",
              "Draw on the terminal's alternate screen and restore the previous contents on exit"
            ],
            [
              "`Mouse: true`",
              "Report mouse clicks, wheel movement, and drags as `MouseMsg`"
            ],
            [
              "`Headless: true`",
              "Don't use the terminal at all (useful for tests and command-only programs)"
            ],
            [
              "`Paste: true`",
              "Deliver each paste as one `PasteMsg` instead of a stream of key presses"
            ],
            [
              "`Focus: true`",
              "Send `FocusMsg` when the terminal window gains or loses focus"
            ],
            [
              "`KeyboardEnhancements: true`",
              "Ask the terminal for the kitty keyboard protocol, which reports keys such as `ctrl+i` and `esc` unambiguously; terminals without it ignore the request"
            ]
          ]
        }
      },
      {
        "id": "messages",
        "title": "Messages",
        "text": "",
        "code": "",
        "note": "",
        "after": "For printable characters, `Key` is `rune` and `Text` holds the character. Other key names include `enter`, `tab`, `backspace`, `esc`, `space`, `up`, `down`, `left`, `right`, `home`, `end`, `pgup`, `pgdown`, `insert`, `delete`, `shift+tab`, `f1` to `f12`, and `ctrl+a` to `ctrl+z`. In raw mode Ctrl+C is an ordinary key, so handle `ctrl+c` if you want it to quit.\n\nKeys pressed with modifiers get `ctrl+`, `shift+`, or `super+` in front of their name, in that order, such as `ctrl+up`, `shift+f5`, `ctrl+delete`, or `ctrl+shift+a`; Alt sets the `Alt` field instead. Most terminals report modifiers for arrow, navigation, and function keys. With `KeyboardEnhancements`, terminals that support it also report combinations such as `ctrl+shift+a` and `ctrl+enter`, and tell `ctrl+i` apart from `tab`.\n\nWith `KeyboardEnhancements`, Shift with a printable key usually still arrives as a `rune` key whose `Text` is the shifted character, such as `A` or `!`. If the terminal doesn't report the shifted character and the key isn't a letter, the key is `shift+rune` and `Text` holds the unshifted character, so check for both names if you handle shifted symbols. Keypad keys report the same names as the main keyboard: digits and operators such as `+` are `rune` keys, and the keypad's arrow and navigation keys are `left`, `right`, `up`, `down`, `home`, `end`, `pgup`, `pgdown`, `insert`, and `delete`.\n\nMouse actions are `press`, `release`, `motion` (while a button is held), and `scroll`. Buttons are `left`, `middle`, `right`, or `none`; for scrolling, `Button` gives the direction: `up`, `down`, `left`, or `right`. Coordinates count from the top-left corner of the whole terminal.\n\nViews are clipped to the terminal width, which depends on how many columns each character takes. Accents and other combining marks take none, and East Asian wide characters and emoji take two, including emoji built from several characters, such as flags, skin tones, and families. Terminals don't all agree on emoji widths, so leave some slack in tightly aligned layouts.",
        "table": {
          "headers": [
            "Message",
            "Fields and meaning"
          ],
          "rows": [
            [
              "`tui.KeyMsg`",
              "`Key`, `Text`, `Alt`: a key press. `Text` holds the character for printable keys"
            ],
            [
              "`tui.MouseMsg`",
              "`X`, `Y` (zero-based cell), `Button`, `Action`, `Shift`, `Alt`, `Ctrl`"
            ],
            [
              "`tui.WindowSizeMsg`",
              "`Width`, `Height`: sent at startup and whenever the terminal is resized"
            ],
            [
              "`tui.PasteMsg`",
              "`Text`: the pasted text, exactly as pasted (with `Paste: true`)"
            ],
            [
              "`tui.FocusMsg`",
              "`Focused`: whether the terminal now has focus (with `Focus: true`)"
            ],
            [
              "`tui.EOFMsg`",
              "Terminal input has ended"
            ],
            [
              "`tui.ReadMsg`, `tui.WriteMsg`, `tui.ErrorMsg`",
              "Results of the `tui.Read` and `tui.Write` commands"
            ]
          ]
        }
      },
      {
        "id": "commands",
        "title": "Commands",
        "text": "",
        "code": "",
        "note": "",
        "after": "`tui.NoCmd` and `tui.Quit` return the messages `tui.NoneMsg{}` and `tui.QuitMsg{}`; returning those from your own commands has the same effect. Any function of type `func() tui.Msg` is a command, so you can write your own that does slow work, such as reading a file, and returns a message describing the result. Each running command uses its own thread. When the program quits, unfinished commands are cancelled and waited for. `term/tui` needs native threads, so it is not available on WebAssembly.",
        "table": {
          "headers": [
            "Command",
            "Effect"
          ],
          "rows": [
            [
              "`tui.NoCmd`",
              "Do nothing"
            ],
            [
              "`tui.Quit`",
              "Stop the program"
            ],
            [
              "`tui.Tick(duration, message)`",
              "Deliver `message` once after `duration` nanoseconds"
            ],
            [
              "`tui.Batch(commands...)`",
              "Run several commands at the same time"
            ],
            [
              "`tui.Sequence(commands...)`",
              "Run commands one after another"
            ],
            [
              "`tui.Read(file, count)`, `tui.Write(file, text)`",
              "Read from or write to another file in the background"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "library/math",
    "group": "Standard library",
    "title": "math",
    "description": "Trigonometry, powers, logarithms, rounding, clamping, and floating-point helpers for float values, and the raw bits of every float type.",
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "text": "All functions take and return `float` values unless noted. Angles are in radians. The package is implemented in Ocean (with some assembly for speed) and doesn't depend on the C math library.",
        "code": "package main;\n\nimport \"io\";\nimport \"math\";\n\nfunc main() {\n    root := math.Pow(9.0, 0.5);\n    wave := math.Sin(math.Pi / 6.0);\n    io.Println(root, \" \", wave, \" \", math.Hypot(3.0, 4.0));\n}",
        "note": "",
        "table": {
          "headers": [
            "Group",
            "Functions"
          ],
          "rows": [
            [
              "Constants",
              "`Pi`, `E`, `Ln2`, `Sqrt2` (`const float`)"
            ],
            [
              "Trigonometry",
              "`Sin`, `Cos`, `Tan`, `Asin`, `Acos`, `Atan`, `Atan2(y, x)`"
            ],
            [
              "Powers and logarithms",
              "`Pow(x, y)`, `Sqrt`, `Exp`, `Exp2`, `Log` (natural), `Log2`, `Log10`, `Hypot(x, y)`"
            ],
            [
              "Rounding",
              "`Trunc`, `Floor`, `Ceil`, `Round` (halves round away from zero)"
            ],
            [
              "Arithmetic",
              "`Abs`, `Copysign(magnitude, sign)`, `Min`, `Max`, `Mod(x, y)`"
            ],
            [
              "Limiting",
              "`Clamp(x, min, max)`, `ClampInt(x, min, max)` (for `int`)"
            ],
            [
              "IEEE values",
              "`NaN()`, `Inf(sign)`, `IsNaN(x)`, `IsInf(x, sign)`, `IsFinite(x)`, `Signbit(x)`"
            ]
          ]
        }
      },
      {
        "id": "clamp",
        "title": "Clamping and checking values",
        "text": "`math.Clamp(x, min, max)` limits a `float` to the range from `min` to `max`, and `math.ClampInt` does the same for an `int`. `math.IsFinite(x)` is true for every number except NaN and the two infinities, which makes it a one-call check before using a value that came from a division or from user input.",
        "code": "package main;\n\nimport \"io\";\nimport \"math\";\n\nfunc main() {\n    volume := math.Clamp(1.25, 0.0, 1.0);\n    index := math.ClampInt(-3, 0, 9);\n    io.Println(volume, \" \", index, \" \", math.IsFinite(2.5), \" \", math.IsFinite(1.0 / 0.0));\n}",
        "note": "",
        "after": "If `x` is NaN, `Clamp` returns it unchanged, since NaN compares false with everything."
      },
      {
        "id": "bits",
        "title": "Raw bits of every float type",
        "text": "Each float type has a pair of functions that convert a value to the integer holding its IEEE bit pattern and back. They are useful for hashing, serialization, and inspecting signs and exponents directly.",
        "code": "package main;\n\nimport \"io\";\nimport \"math\";\n\nfunc main() {\n    io.Println(math.Float32bits(1.0), \" \", math.Float16bits(1.0), \" \", math.BFloat16bits(1.0));\n}",
        "note": "",
        "table": {
          "headers": [
            "Type",
            "To bits",
            "From bits",
            "Bits type"
          ],
          "rows": [
            [
              "`float`",
              "`Float64bits(x)`",
              "`Float64frombits(bits)`",
              "`uint`"
            ],
            [
              "`f32`",
              "`Float32bits(x)`",
              "`Float32frombits(bits)`",
              "`u32`"
            ],
            [
              "`f16`",
              "`Float16bits(x)`",
              "`Float16frombits(bits)`",
              "`u16`"
            ],
            [
              "`bf16`",
              "`BFloat16bits(x)`",
              "`BFloat16frombits(bits)`",
              "`u16`"
            ],
            [
              "`f128`",
              "`Float128bits(x)`",
              "`Float128frombits(bits)`",
              "`varuint(128)`"
            ],
            [
              "`f80` (x86-64 only)",
              "`Float80bits(x)`",
              "`Float80frombits(bits)`",
              "`varuint(80)`"
            ]
          ]
        }
      },
      {
        "id": "details",
        "title": "Special values and accuracy",
        "text": "Invalid inputs return NaN, and overflow returns infinity, rather than panicking. `Log(0)` is negative infinity. `Inf(sign)` gives negative infinity for a negative sign and positive infinity otherwise; `IsInf(x, 0)` accepts either. `Min` and `Max` return NaN if either argument is NaN, and treat `-0` as smaller than `+0`. `Copysign(magnitude, sign)` returns `magnitude` with the sign of `sign`.\n\nThe functions other than the bit conversions work on `float`. Convert other float types with `->`, and use `math/cmplx` for complex numbers.\n\nThe results are close approximations, not always correctly rounded. Trigonometric functions lose accuracy for very large angles, so keep angles within a few turns of zero.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "math/cmplx",
            "href": "/docs/library/math/cmplx/"
          },
          {
            "label": "math/rand",
            "href": "/docs/library/math/rand/"
          }
        ]
      }
    ]
  },
  {
    "slug": "library/math/cmplx",
    "group": "Standard library",
    "title": "math/cmplx",
    "description": "Absolute values, phases, square roots, exponentials, logarithms, powers, and trigonometry for complex128 numbers.",
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "text": "The `math/cmplx` package provides mathematical functions for `complex128` values, the language's built-in complex numbers with `float` parts. Like `math`, it is written in Ocean and doesn't call the C library. Building, splitting, and doing arithmetic on complex numbers is part of the language itself: `complex(re, im)`, `real(z)`, `imag(z)`, and the usual operators.",
        "code": "package main;\n\nimport \"io\";\nimport \"math\";\nimport \"math/cmplx\";\n\nfunc main() {\n    io.Println(cmplx.Abs(complex(3.0, 4.0)), \" \", cmplx.Sqrt(complex(-4.0, 0.0)));\n    r, theta := cmplx.Polar(complex(0.0, 2.0));\n    io.Println(r, \" \", theta);\n    io.Println(cmplx.Exp(complex(0.0, math.Pi)));     // Euler: e^(iπ) = -1\n}",
        "note": "",
        "table": {
          "headers": [
            "Group",
            "Functions"
          ],
          "rows": [
            [
              "Parts and forms",
              "`Abs(z)`, `Phase(z)`, `Polar(z)` (returns `r, theta`), `Rect(r, theta)`, `Conj(z)`"
            ],
            [
              "Special values",
              "`Inf()`, `NaN()`, `IsInf(z)`, `IsNaN(z)`"
            ],
            [
              "Powers and logarithms",
              "`Exp`, `Log` (natural), `Log10`, `Sqrt`, `Pow(x, y)`"
            ],
            [
              "Trigonometry",
              "`Sin`, `Cos`, `Tan`"
            ]
          ]
        },
        "links": [
          {
            "label": "Complex numbers in the language",
            "href": "/docs/language/variables/#section-complex"
          }
        ]
      },
      {
        "id": "branches",
        "title": "Branch cuts and special values",
        "text": "The functions return principal values, and angles are in radians, with `Phase` in the range from -π to π. `Log`, `Sqrt`, and `Pow` have their branch cut along the negative real axis, and the sign of a zero imaginary part picks the side: `Sqrt(complex(-4.0, 0.0))` is `(0+2i)`, while `Sqrt(complex(-4.0, -0.0))` is `(0-2i)`.\n\n`IsInf` is true when either part is infinite, and `IsNaN` when either part is NaN and neither is infinite, so a value with one infinite part counts as infinite. `Inf()` is `complex(+Inf, +Inf)`. `Pow(0, y)` is 1 when `y` is 0, 0 when `real(y) > 0`, and `Inf()` otherwise. `Abs` doesn't overflow when the parts are large. The functions are as accurate as the `math` functions they are built on.\n\nFor other complex types, convert with `->`: `cmplx.Sqrt(z -> complex128)`.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/math/rand",
    "group": "Standard library",
    "title": "math/rand",
    "description": "Pseudo-random 64-bit and 128-bit integers, floats, distributions, permutations, PCG, ChaCha8, and Zipf generators.",
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "text": "The `math/rand` package provides pseudo-random number generation modeled on Go's `math/rand/v2`, adapted to Ocean's 64-bit (`int`, `uint`, `float`) and 128-bit (`varint(128)`, `varuint(128)`, `f128`) numeric types. Top-level functions draw from an auto-seeded global generator that is mutex-protected on native targets and usable single-threaded on WebAssembly.",
        "code": "package main;\n\nimport \"io\";\nimport \"math/rand\";\n\nfunc main() {\n    r := rand.New(rand.NewPCG(1, 2));\n    io.Println(r.Uint());\n}",
        "note": "",
        "table": {
          "headers": [
            "Group",
            "Functions & types"
          ],
          "rows": [
            [
              "Integers",
              "`Int()`, `IntN(n)`, `Int128()`, `Int128N(n)`, `Uint()`, `UintN(n)`, `Uint128()`, `Uint128N(n)`"
            ],
            [
              "Floats & distributions",
              "`Float()`, `Float128()`, `NormFloat()`, `ExpFloat()`"
            ],
            [
              "Permutations",
              "`Perm(n)`, `Shuffle(n, swap)`"
            ],
            [
              "Generators & sources",
              "`Source`, `Rand`, `New(src)`, `PCG`, `NewPCG(s1, s2)`, `ChaCha8`, `NewChaCha8(seed)`, `Zipf`, `NewZipf(r, s, v, imax)`"
            ]
          ]
        }
      },
      {
        "id": "details",
        "title": "Ranges, precision, and generators",
        "text": "`Int()` and `Int128()` return values across the full signed ranges `[-2^63, 2^63 - 1]` and `[-2^127, 2^127 - 1]`. `IntN(n)`, `Int128N(n)`, `UintN(n)`, and `Uint128N(n)` return unbiased values in `[0, n)` and panic if `n <= 0` (or `n == 0` for unsigned). `Float()` returns a binary64 value in `[0.0, 1.0)` with 53-bit significand precision; `Float128()` returns a binary128 value in `[0.0, 1.0)` with 113-bit precision.\n\n`PCG` implements PCG-DXSM matching Go's `math/rand/v2.PCG`. `ChaCha8` provides a ChaCha8-based stream with 32-block rekeying and `Read(*[]u8) Result<int>`. `NewZipf(r, s, v, imax)` returns `Optional<*Zipf>` (`none` for invalid or numerically degenerate parameters). Because Ocean closures capture by value, capture a pointer (`p := &items;`) when swapping elements of a dynamic array in `Shuffle`.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/time",
    "group": "Standard library",
    "title": "time",
    "description": "Pause execution, measure elapsed time, read the wall clock, and express durations in nanoseconds.",
    "sections": [
      {
        "id": "durations",
        "title": "Durations",
        "text": "Durations in Ocean are `int` values counting nanoseconds. The package exports units to make them readable: `time.Nanosecond`, `time.Microsecond`, `time.Millisecond`, and `time.Second`, which are `const int` globals. Multiply to build a duration, such as `250 * time.Millisecond`.",
        "code": "",
        "note": ""
      },
      {
        "id": "sleep-measure",
        "title": "Sleeping and measuring",
        "text": "`time.Sleep(duration)` pauses the calling thread for at least about that long; zero and negative durations return immediately. `time.Monotonic()` returns a reading from a clock that only moves forward, in nanoseconds. Its starting point is arbitrary, so it is only useful for measuring the time between two readings in the same program.",
        "code": "package main;\n\nimport \"io\";\nimport \"time\";\n\nfunc main() {\n    start := time.Monotonic();\n    time.Sleep(20 * time.Millisecond);\n    elapsed := time.Monotonic() - start;\n    io.Println(elapsed >= 20 * time.Millisecond);\n}",
        "note": "",
        "after": "On Windows the monotonic clock has millisecond precision."
      },
      {
        "id": "now",
        "title": "The wall clock",
        "text": "`time.Now()` returns the current date and time as nanoseconds since the start of 1970 in UTC (Unix time), the same scale as `os.FileInfo.ModTime`. Unlike `Monotonic`, it can jump forward or backward when the system clock is adjusted, so use it to timestamp events and `Monotonic` to measure durations.",
        "code": "package main;\n\nimport \"io\";\nimport \"time\";\n\nfunc main() {\n    seconds := time.Now() / time.Second;\n    io.Println(seconds > 1700000000);   // some time after November 2023\n}",
        "note": "",
        "after": "There is no calendar support yet: converting to a date, a time zone, or a formatted string is up to you."
      }
    ]
  },
  {
    "slug": "library/threads",
    "group": "Standard library",
    "title": "threads",
    "description": "Run functions concurrently on native operating-system threads.",
    "sections": [
      {
        "id": "spawn",
        "title": "Starting and waiting for threads",
        "text": "`threads.Spawn(job)` starts a function or closure on a new operating-system thread and returns a thread ID. `threads.Await(id)` waits until that thread has finished, and `threads.IsDone(id)` checks without waiting. Repeated and concurrent `Await` calls on the same worker succeed: the runtime joins the native thread once, and `IsDone` continues to report completion for that ID until process shutdown. `threads.CurrentID()` returns the calling thread's ID; the main thread is 0. IDs are never reused, and passing an unknown ID to any function panics.",
        "code": "package main;\n\nimport \"io\";\nimport \"threads\";\nimport \"sync\";\n\nfunc main() {\n    total := 0;\n    lock: sync.Mutex;\n    totalp := &total;\n    lockp := &lock;\n    ids := make([]int);\n    for (i := 0; i < 4; i++) {\n        ids.append(threads.Spawn(func() {\n            lockp.Lock();\n            defer lockp.Unlock();\n            *totalp += 1;\n        }));\n    }\n    for (_, id := range ids) {\n        threads.Await(id);\n    }\n    io.Println(total);\n}",
        "note": "",
        "after": "`threads.Spawn` gives the new thread its own copy of the closure, including copies of the variables it captured, and releases them when the thread finishes. To share a variable between threads, capture a pointer to it, as `totalp` and `lockp` do here. The variable must outlive the threads that use it, so await them before it goes out of scope. Threads that modify the same variable must also coordinate, here with a `sync.Mutex`. When `main` returns, the program waits for every thread still running before it exits."
      },
      {
        "id": "control",
        "title": "Pausing, stopping, and killing",
        "text": "",
        "code": "",
        "note": "",
        "after": "Killing is cooperative: the target stops the next time it starts a function call, begins a loop iteration, or waits in `Yield`, `Await`, or a `sync` wait, and its deferred calls run. A thread blocked inside a long native call or assembly block stops only once that returns. `Return` and `Kill` are not panics and cannot be recovered. If a deferred call panics while the thread is ending, a deferred `recover` can still catch that panic, but the thread goes on ending afterwards: code after the interrupted call never runs. An unrecovered panic in any thread ends the whole program.",
        "table": {
          "headers": [
            "Function",
            "Effect"
          ],
          "rows": [
            [
              "`threads.Yield()`",
              "Pause the calling thread until another thread wakes it"
            ],
            [
              "`threads.Wake(id)`",
              "Resume a thread that is paused in `Yield` (no effect otherwise)"
            ],
            [
              "`threads.Return()`",
              "End the calling thread from any depth, running its deferred calls"
            ],
            [
              "`threads.Kill(id)`",
              "Ask a thread to stop; follow with `Await` to wait for it"
            ]
          ]
        }
      },
      {
        "id": "platforms",
        "title": "Platforms",
        "text": "Threads use pthreads on Linux and macOS and the Win32 API on Windows. Importing `threads` (or `sync`) when compiling for WebAssembly is an error.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/sync",
    "group": "Standard library",
    "title": "sync",
    "description": "Coordinate threads with mutexes and wait groups.",
    "sections": [
      {
        "id": "mutex",
        "title": "Mutex",
        "text": "A `sync.Mutex` ensures only one thread at a time runs a section of code. `Lock()` waits until the mutex is free and takes it, `Unlock()` releases it, and `TryLock()` takes it only if it is free, returning whether it succeeded. Register the unlock with `defer` immediately after locking, so the mutex is released even if the thread returns early or is killed.\n\nMutexes are not reentrant, so a thread must not lock a mutex it already holds. Unlocking a mutex that isn't locked panics.",
        "code": "",
        "note": ""
      },
      {
        "id": "waitgroup",
        "title": "WaitGroup",
        "text": "A `sync.WaitGroup` waits for a set of tasks to finish. Call `Add(n)` before starting `n` tasks, have each task call `Done()` when it finishes (with `defer`), and call `Wait()` to block until all are done.",
        "code": "package main;\n\nimport \"io\";\nimport \"threads\";\nimport \"sync\";\n\nfunc main() {\n    group: sync.WaitGroup;\n    lock: sync.Mutex;\n    finished := 0;\n    groupp := &group;\n    lockp := &lock;\n    finishedp := &finished;\n    for (i := 0; i < 3; i++) {\n        group.Add(1);\n        threads.Spawn(func() {\n            defer groupp.Done();\n            lockp.Lock();\n            defer lockp.Unlock();\n            *finishedp += 1;\n        });\n    }\n    group.Wait();\n    io.Println(\"done \", finished);\n}",
        "note": ""
      },
      {
        "id": "rules",
        "title": "Using them correctly",
        "text": "Both types work as soon as they are declared; no initialization is needed. Their methods use pointer receivers, and they must stay at a fixed location: never copy a mutex or wait group after you start using it, and pass it to functions as a pointer. A closure given to `threads.Spawn` copies what it captures, so capture a pointer to the mutex or wait group rather than the object itself. A wait group can be reused only after every earlier `Wait` call has returned.\n\nBoth `Mutex` and `WaitGroup` provide `Destroy()` and `Close()` to release their native resources explicitly once all threads have finished using the object. Calling `Destroy()` or `Close()` more than once, or calling any other method on a closed object, panics with `synchronization object is closed`. Closing an object also wakes any thread still blocked in its `Lock` or `Wait`, and that call raises the same panic. The panic is recoverable. Process shutdown cleans up any objects that are still open.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/mem",
    "group": "Standard library",
    "title": "mem",
    "description": "Copy raw bytes between memory regions.",
    "sections": [
      {
        "id": "copy",
        "title": "mem.Copy",
        "text": "`mem.Copy(source, destination, byteCount)` copies exactly `byteCount` bytes from one address to another. The regions may overlap. Both pointers are `*void`, so any typed pointer can be passed. Both regions must be valid for the full count; a count of zero touches neither, and a negative count panics.",
        "code": "package main;\n\nimport \"io\";\nimport \"mem\";\n\nfunc main() {\n    data: [4]u8 = {1, 2, 3, 4};\n    mem.Copy(&data[0], &data[1], 3);   // shift the first three bytes right\n    io.Println(data);\n}",
        "note": "",
        "after": "`mem.Copy` moves bytes only. It does not copy the strings or arrays a value owns, so use ordinary assignment for anything other than plain numeric data."
      }
    ]
  },
  {
    "slug": "library/reflect",
    "group": "Standard library",
    "title": "reflect",
    "description": "Inspect struct fields, enum variants, and integers of any width at runtime.",
    "sections": [
      {
        "id": "fields",
        "title": "Struct fields",
        "text": "`reflect.Fields(value)` returns an array of `reflect.Field` values, one for each field of a struct, in declaration order. Each `Field` has a `Name` string, a `Value` of type `any`, and an `Exported` bool (`false` for fields marked `@private`). Private fields are still included in the returned array. The values are independent copies: changing them does not affect the original. For anything that isn't a struct or enum, the array is empty, and pointers are not followed (pass `*pointer` to inspect what it points to).",
        "code": "package main;\n\nimport \"io\";\nimport \"reflect\";\n\nstruct Person { name string; age int; }\n\nfunc main() {\n    for (_, field := range reflect.Fields(Person{\"Ada\", 36})) {\n        io.Println(field.Name, \" = \", field.Value);\n    }\n}",
        "note": ""
      },
      {
        "id": "enums",
        "title": "Enums",
        "text": "`reflect.IsStruct(value)` and `reflect.IsEnum(value)` report what kind of value you have. `reflect.EnumVariant(value)` returns the variant's qualified name, such as `Event.Key`, or an empty string for a non-enum. For an enum, `Fields` returns the active variant's data: record fields with their names, tuple values with empty names.\n\n`io.Println` uses this package to print structs, enums, and integers of any width.",
        "code": "",
        "note": ""
      },
      {
        "id": "variable-width-integers",
        "title": "Integers of any width",
        "text": "`reflect.VarIntegerDecimal(value)` takes an `any` and returns the exact decimal text of a `varint(n)` or `varuint(n)`, with a leading `-` for negative values. Values of a defined type such as `type Nibble varuint(4);` work too. For anything else, including ordinary integers like `int` and pointers, it returns an empty string.",
        "code": "package main;\n\nimport \"io\";\nimport \"reflect\";\n\nfunc main() {\n    value: varint(65) = -18446744073709551616;\n    io.Println(reflect.VarIntegerDecimal(value));\n    io.Println(len(reflect.VarIntegerDecimal(42)));    // an int: empty string\n}",
        "note": "",
        "after": "You don't need it to print these integers, since the `io` functions call it for you. It is useful when you have an `any` and need to know whether it holds an integer of any width: a type switch can only test one width at a time, but a non-empty result here covers them all."
      }
    ]
  },
  {
    "slug": "library/strings",
    "group": "Standard library",
    "title": "strings",
    "description": "Search, split, join, trim, and replace text, and build strings efficiently with a Builder.",
    "sections": [
      {
        "id": "overview",
        "title": "Working with text",
        "text": "The `strings` package has the everyday text functions. Strings are sequences of bytes, usually UTF-8, so every index and length here counts bytes, and a search returns the byte offset of the match, or -1 when there is none.",
        "code": "package main;\n\nimport \"io\";\nimport \"strings\";\n\nfunc main() {\n    text := \"ocean,sea,wave\";\n    parts := strings.Split(text, \",\");\n    io.Println(strings.HasPrefix(text, \"ocean\"), \" \", strings.Index(text, \"sea\"), \" \", parts);\n    io.Println(strings.Join(parts, \", \"));\n    key, value, found := strings.Cut(\"key=value\", \"=\");\n    io.Println(key, \" \", value, \" \", found);\n}",
        "note": ""
      },
      {
        "id": "reference",
        "title": "Functions",
        "text": "",
        "code": "",
        "note": "",
        "after": "`Split` with an empty separator splits the text into UTF-8 characters, and splitting an empty string gives one empty string. `SplitN` returns at most `limit` pieces, the last holding the rest of the text. `Fields` drops empty pieces, and `Lines` removes a `\\r` before each newline and doesn't produce a trailing empty line. `Cut` returns the text before and after the first separator and whether it was found.\n\n`Replace` replaces at most `limit` matches, or all of them when `limit` is negative. `Repeat(text, count)` panics if `count` is negative or the result would be too long to represent. `ToLower`, `ToUpper`, `EqualFold`, `TrimSpace`, and `Fields` only understand ASCII; use the `unicode` package for other characters.",
        "table": {
          "headers": [
            "Group",
            "Functions"
          ],
          "rows": [
            [
              "Searching",
              "`Contains`, `ContainsAny(text, chars)`, `ContainsByte`, `HasPrefix`, `HasSuffix`, `Index`, `LastIndex`, `IndexByte`, `LastIndexByte`, `IndexAny`, `Count`"
            ],
            [
              "Splitting and joining",
              "`Split(text, sep)`, `SplitN(text, sep, limit)`, `Fields` (split on whitespace), `Lines`, `Cut(text, sep)`, `CutPrefix(text, prefix)`, `CutSuffix(text, suffix)`, `Join(parts, sep)`"
            ],
            [
              "Trimming",
              "`TrimSpace`, `Trim(text, cutset)`, `TrimLeft`, `TrimRight`, `TrimPrefix`, `TrimSuffix`"
            ],
            [
              "Changing",
              "`Replace(text, old, new, limit)`, `ReplaceAll`, `Repeat`, `ToLower`, `ToUpper`"
            ],
            [
              "Comparing",
              "`EqualFold` (ignoring ASCII case), `Compare` (returns -1, 0, or 1), `IsSpace(byte)`"
            ]
          ]
        }
      },
      {
        "id": "builder",
        "title": "Building strings",
        "text": "Strings can't be changed, so adding to one in a loop copies it every time. A `strings.Builder` collects text in a growable buffer instead, and `String()` returns the result. The zero value is ready to use.",
        "code": "package main;\n\nimport \"io\";\nimport \"strings\";\n\nfunc main() {\n    builder: strings.Builder;\n    for (i := 0; i < 4; i++) {\n        if (i > 0) builder.WriteString(\", \");\n        builder.WriteString(io.Sprint(i * i));\n    }\n    io.Println(builder.String(), \" (\", builder.Len(), \" bytes)\");\n}",
        "note": "",
        "after": "`WriteString`, `WriteByte`, `WriteRune(codePoint)`, and `WriteLine` (which adds a newline) append to the builder; `Len`, `Reset`, and `Truncate(n)` inspect or shorten it. Pass a builder to other functions as a pointer."
      }
    ]
  },
  {
    "slug": "library/strconv",
    "group": "Standard library",
    "title": "strconv",
    "description": "Convert integers to and from text in any base, parse booleans, and quote strings.",
    "sections": [
      {
        "id": "integers",
        "title": "Integers and text",
        "text": "`strconv.Itoa(n)` formats an integer in base 10 and `strconv.Atoi(text)` parses one. `FormatInt(n, base)` and `FormatUint(n, base)` format in any base from 2 to 36, and `ParseInt(text, base)` and `ParseUint(text, base)` parse them. Parsing returns an error `Result` for text that is invalid in that base or represents a number outside the 64-bit range.",
        "code": "package main;\n\nimport \"io\";\nimport \"strconv\";\n\nfunc main() {\n    io.Println(strconv.FormatInt(255, 16), \" \", strconv.FormatInt(255, 2), \" \", strconv.ParseInt(\"FF\", 16).unwrap());\n    io.Println(strconv.Atoi(\"12 apples\").error());\n}",
        "note": "",
        "after": "Parsing accepts an optional `+` or `-` (not for `ParseUint`) followed by digits; letters above 9 can be either case. Prefixes such as `0x`, digit separators, and spaces are rejected. Both formatting and parsing panic if the supplied base is outside 2–36. `ParseBool` accepts `true` and `false`, and `FormatBool` produces them."
      },
      {
        "id": "quoting",
        "title": "Quoting",
        "text": "`strconv.Quote(text)` returns the text as a double-quoted Ocean string literal, with quotes, backslashes, and control characters escaped, which is handy for showing text with invisible characters. `strconv.Unquote(literal)` reverses it and accepts every escape Ocean string literals allow, including `\\u` and `\\U` escapes.",
        "code": "package main;\n\nimport \"io\";\nimport \"strconv\";\n\nfunc main() {\n    io.Println(strconv.Quote(\"tab\\there\\n\"));\n}",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/sort",
    "group": "Standard library",
    "title": "sort",
    "description": "Sort dynamic arrays of numbers, strings, or any type, stably or in place, and search sorted data.",
    "sections": [
      {
        "id": "sorting",
        "title": "Sorting",
        "text": "`sort.Ints`, `sort.Floats`, and `sort.Strings` sort a dynamic array in place, so pass a pointer to it. For any other element type, or a different order, `sort.Slice` takes a function that reports whether its first argument belongs before its second. Generic functions need their type argument written out, as in `sort.Slice<Person>`.",
        "code": "package main;\n\nimport \"io\";\nimport \"sort\";\n\nstruct Person { name string; age int; }\n\nfunc main() {\n    numbers := []int{3, 1, 5, 2};\n    sort.Ints(&numbers);\n    io.Println(numbers);\n\n    people := []Person{{\"Ada\", 36}, {\"Lin\", 28}};\n    sort.Slice<Person>(&people, func(a Person, b Person) bool { return a.age < b.age; });\n    for (_, person := range people) io.Println(person.name, \" \", person.age);\n}",
        "note": "",
        "after": "The sort is stable: elements that compare equal keep their original order, so you can sort by one key and then by another. It takes O(n log n) time and uses a temporary copy of the array. `sort.Unstable<T>(&items, less)` sorts in place without that copy, also in O(n log n) time, but equal elements may change order. Strings sort by byte value, so upper-case letters come before lower-case ones. `sort.Floats` puts NaN values first, before every other number. `sort.IsSorted<T>(items, less)` checks an order, and `sort.Reverse<T>(&items)` reverses an array in place."
      },
      {
        "id": "searching",
        "title": "Searching",
        "text": "`sort.SearchInts(items, value)`, `sort.SearchFloats(items, value)`, and `sort.SearchStrings(items, value)` find a value in a sorted array by binary search. They return its index, or the index where it would be inserted to keep the array sorted. `sort.SearchSlice<T>(items, value, less)` does the same for any element type, using the `less` function the array was sorted with. For other searches, `sort.Search(n, found)` returns the first index from 0 to `n` for which `found(index)` is true, assuming it is false up to some point and true after it. For data that isn't sorted, `sort.LinearSearch(n, found)` checks each index from 0 in turn and returns the first one for which `found(index)` is true, or -1 if there is none.",
        "code": "package main;\n\nimport \"io\";\nimport \"sort\";\n\nfunc main() {\n    items := []int{10, 20, 30, 40};\n    io.Println(sort.SearchInts(items, 30), \" \", sort.SearchInts(items, 99));\n\n    unsorted := []int{7, 3, 9};\n    io.Println(sort.LinearSearch(len(unsorted), func(i int) bool { return unsorted[i] == 3; }), \" \",\n        sort.LinearSearch(len(unsorted), func(i int) bool { return unsorted[i] == 5; }));\n}",
        "note": ""
      }
    ]
  },
  {
    "slug": "library/unicode",
    "group": "Standard library",
    "title": "unicode and unicode/utf8",
    "description": "Classify Unicode characters, change their case, and encode and decode UTF-8.",
    "sections": [
      {
        "id": "properties",
        "title": "Character properties",
        "text": "The `unicode` package answers questions about a single character, given as its code point in an `int`. A character literal such as `'é'` is already a code point. The tables follow Unicode 16.0.",
        "code": "",
        "note": "",
        "after": "`unicode.ToUpper(c)` and `unicode.ToLower(c)` change the case of one character, using one-to-one mappings: a character such as `ß`, whose upper-case form is two letters, is returned unchanged. The `const` globals `unicode.MaxRune` and `unicode.ReplacementChar` hold the largest code point, U+10FFFF, and U+FFFD.",
        "table": {
          "headers": [
            "Function",
            "True for"
          ],
          "rows": [
            [
              "`IsLetter`",
              "Letters in any script"
            ],
            [
              "`IsUpper`, `IsLower`, `IsTitle`",
              "Upper-, lower-, and title-case letters"
            ],
            [
              "`IsDigit`",
              "Decimal digits in any script"
            ],
            [
              "`IsNumber`",
              "Digits and other numbers, such as `½` and Roman numerals"
            ],
            [
              "`IsSpace`",
              "White space, including tabs, newlines, and the non-breaking space"
            ],
            [
              "`IsPunct`, `IsSymbol`, `IsMark`, `IsControl`",
              "Punctuation, symbols such as `+` and `€`, combining marks, and control characters"
            ],
            [
              "`IsPrint`",
              "Characters that print visibly, and the ASCII space"
            ],
            [
              "`IsIdentStart`, `IsIdentContinue`",
              "Characters that can begin or continue an Ocean identifier"
            ]
          ]
        }
      },
      {
        "id": "utf8",
        "title": "UTF-8",
        "text": "The `unicode/utf8` package converts between strings and code points. `utf8.Decode(text, offset)` reads the character starting at a byte offset and returns the code point and its length in bytes. Invalid bytes decode as `utf8.RuneError` (U+FFFD) with length 1, so a loop always makes progress.",
        "code": "package main;\n\nimport \"io\";\nimport \"unicode/utf8\";\n\nfunc main() {\n    text := \"aé日😀\";\n    io.Println(utf8.Count(text), \" characters in \", len(text), \" bytes\");\n    for (i := 0; i < len(text);) {\n        code, width := utf8.Decode(text, i);\n        io.Println(utf8.Encode(code), \" \", width);\n        i += width;\n    }\n}",
        "note": "",
        "after": "`utf8.Encode(code)` returns a character's UTF-8 bytes as a string, and `utf8.Len(code)` the number of bytes it needs. `utf8.UTFMax` is the longest encoding, 4 bytes, and `utf8.MaxRune` the largest code point. `Valid(text)` checks that a whole string is well-formed UTF-8, `Count` counts its characters, `DecodeLast` reads the last character, and `Runes` and `FromRunes` convert between a string and an array of code points. Like every Ocean call, `Decode` copies the string you pass it, so for long text prefer `Runes`, `Count`, or `Valid`, which walk the string in a single call."
      }
    ]
  },
  {
    "slug": "library/path",
    "group": "Standard library",
    "title": "path",
    "description": "Join, split, clean, and compare file paths without touching the file system.",
    "sections": [
      {
        "id": "functions",
        "title": "Manipulating paths",
        "text": "The `path` package works on file paths as text. It never looks at the file system, so the paths don't need to exist. Results always use `/` as the separator; on Windows, `\\` is accepted as well, and drive letters (`C:/`) and network shares (`//server/share`) are understood.",
        "code": "package main;\n\nimport \"io\";\nimport \"path\";\n\nfunc main() {\n    file := path.Join(\"notes\", \"2024\", \"./drafts/../today.txt\");\n    io.Println(file);\n    io.Println(path.Base(file), \" \", path.Dir(file), \" \", path.Ext(file));\n    io.Println(path.Rel(\"project/docs\", \"project/src/main.oc\").unwrap());\n}",
        "note": ""
      },
      {
        "id": "reference",
        "title": "Functions",
        "text": "",
        "code": "",
        "note": "",
        "after": "`Rel` needs both paths to be absolute, or both relative, and on the same drive; otherwise it returns an error. `Abs` and `Rel` don't resolve symbolic links; use `os.Realpath` to follow them.",
        "table": {
          "headers": [
            "Function",
            "Result"
          ],
          "rows": [
            [
              "`Join(parts...)`",
              "The parts joined with `/` and cleaned; empty parts are skipped"
            ],
            [
              "`Clean(path)`",
              "The shortest equivalent path: repeated separators, `.` and resolvable `..` removed"
            ],
            [
              "`Base(path)`, `Dir(path)`",
              "The last element, and everything before it"
            ],
            [
              "`Ext(path)`",
              "The extension of the last element, from its final dot, such as `.gz`"
            ],
            [
              "`Split(path)`",
              "The directory part, including its final `/`, and the file name"
            ],
            [
              "`IsAbs(path)`",
              "Whether the path is absolute"
            ],
            [
              "`Abs(path)`",
              "`Result<string>`: the path made absolute using the current directory"
            ],
            [
              "`Rel(base, target)`",
              "`Result<string>`: a relative path that leads from `base` to `target`"
            ],
            [
              "`ToSlash(path)`, `FromSlash(path)`",
              "Convert between `/` and the native separator (only different on Windows)"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "library/os/signal",
    "group": "Standard library",
    "title": "os/signal",
    "description": "Handle Ctrl+C and termination requests at a time of your program's choosing.",
    "sections": [
      {
        "id": "blocking",
        "title": "Collecting signals",
        "text": "Normally, pressing Ctrl+C (`SIGINT`) or a termination request (`SIGTERM` or `SIGHUP`) ends a program immediately. After `signal.Block()`, those signals are held back instead, and the program collects them when it is ready: `signal.Pending()` returns the number of one that has arrived, or 0, and `signal.Wait(nanoseconds)` waits up to that long for one.",
        "code": "package main;\n\nimport \"io\";\nimport \"os/signal\";\nimport \"time\";\n\nfunc main() {\n    signal.Block().unwrap();\n    io.Println(\"working; press Ctrl+C to stop\");\n    for (signal.Pending() == 0) {\n        time.Sleep(100 * time.Millisecond); // one step of work\n    }\n    io.Println(\"saving and exiting\");\n}",
        "note": "",
        "after": "The `const` globals `signal.Interrupt`, `signal.Terminate`, and `signal.Hangup` hold the three signal numbers, and `signal.Name(number)` returns names such as `SIGINT`. `signal.Unblock()` restores normal delivery; a signal still waiting then takes effect."
      },
      {
        "id": "threads",
        "title": "Threads and platforms",
        "text": "Signals are blocked per thread, and threads you start afterwards inherit the setting. Call `Block` at the start of `main`, before starting any threads, so that no thread receives the signals directly. Signals sent to the process are then collected by whichever thread calls `Pending` or `Wait`.\n\n`os/signal` works on Linux and macOS. On Windows and WebAssembly there are no such signals: `Block` returns an error, and `Pending` and `Wait` return 0.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "source",
    "group": "Contribute",
    "title": "Source code",
    "description": "Where the compiler, standard library, and this website are developed.",
    "sections": [
      {
        "id": "repositories",
        "title": "The three repositories",
        "text": "Ocean is developed in the open on GitHub, in three repositories under the `ocean-foundation` organization.\n\n`ocean` holds the compiler, written in Ocean, together with the language server, the installer, the release scripts, the editor support files, and the compiler's test suite. See `ocean-c` for the legacy compiler written in C.\n\n`ocean-src` holds the standard library, written in Ocean. A compiler release and the library tag with the same name belong together.\n\n`oceanlang-website` holds this website and its documentation.",
        "code": "",
        "note": "",
        "links": [
          {
            "label": "ocean-foundation/ocean",
            "href": "https://github.com/ocean-foundation/ocean"
          },
          {
            "label": "ocean-foundation/ocean-src",
            "href": "https://github.com/ocean-foundation/ocean-src"
          },
          {
            "label": "ocean-foundation/oceanlang-website",
            "href": "https://github.com/ocean-foundation/oceanlang-website"
          },
          {
            "label": "ocean-foundation/ocean-c (legacy C compiler)",
            "href": "https://github.com/ocean-foundation/ocean-c"
          }
        ]
      },
      {
        "id": "contributing",
        "title": "Making a contribution",
        "text": "Contributions are made as pull requests against each repository's `main` branch. Describe what you changed and which tests you ran. A language change usually touches more than one repository: the compiler, the standard library if it uses the change, and these docs. The compiler repository's agent skill file, `skills/ocean/SKILL.md`, is kept in step with the language and should be updated in the same change.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "contribute/compiler",
    "group": "Contribute",
    "title": "Working on the compiler",
    "description": "Build the compiler, run it against a library checkout, find your way around the pipeline, and run its tests.",
    "sections": [
      {
        "id": "build",
        "title": "Build a development compiler",
        "text": "Follow the source build on the getting-started page: clone `ocean` and `ocean-src` side by side and build with `make`. Building requires an installed bootstrap `ocean` compiler (with a matching standard library), Clang, libffi development headers, `pkg-config`, Git, and GNU Make. The build produces `build/ocean`, and `make selfhost` compiles the compiler with itself to produce `build/ocean-stage2`. Rebuild with `make` after changing source files.",
        "code": "make\nmake selfhost",
        "note": "",
        "lang": "Terminal",
        "after": "Override the bootstrap compiler or version with `make OCEAN=/path/to/ocean VERSION=1.2.3` (defaults to `ocean` on `PATH` and `dev`). If you edit any of the C runtime files in `compiler/runtime/`, run `make runtime` (or `make`, which runs it automatically) to regenerate `compiler/runtime/source.oc`. `make clean` removes the `build/` directory."
      },
      {
        "id": "run",
        "title": "Run it against your library checkout",
        "text": "A compiler in the build directory has no installed library next to it, so point `OCEAN_SRC` at your `ocean-src` checkout. Setting `OCEAN_BUILD_CACHE=off` makes sure every run really exercises the compiler you just built, rather than reusing cached objects.",
        "code": "export OCEAN_SRC=\"$PWD/../ocean-src\"\nOCEAN_BUILD_CACHE=off build/ocean check /path/to/example",
        "note": "",
        "lang": "Terminal"
      },
      {
        "id": "pipeline",
        "title": "How the compiler is organized",
        "text": "The compiler is written in Ocean, with its entry point in `main.oc` and packages under `compiler/`. A build passes through these stages:",
        "code": "",
        "note": "",
        "after": "The backend writes LLVM IR as text, and `compiler/driver/link.oc` runs Clang to compile and link it. Small Ocean build helpers in `tools/` (`embedruntime` and `embedlogo`) regenerate the embedded runtime and ASCII logo sources during `make`.",
        "table": {
          "headers": [
            "Stage",
            "Main packages"
          ],
          "rows": [
            [
              "CLI, build driver, linking, cache, test runner, `fetch`, and targets",
              "`main.oc`, `compiler/driver/` (`cli.oc`, `build.oc`, `link.oc`, `cache.oc`, `test.oc`, `fetch.oc`, `target.oc`)"
            ],
            [
              "Module and package loading, `ocean.mod`, and `ocean.sum` verification",
              "`compiler/loader/` (`loader.oc`, `sum.oc`)"
            ],
            [
              "Scanning source text into tokens",
              "`compiler/scanner/` (`scanner.oc`, `float.oc`, `unicode.oc`)"
            ],
            [
              "Parsing tokens into an abstract syntax tree",
              "`compiler/parser/`, `compiler/ast/`"
            ],
            [
              "Name resolution, type checking, generics, and layout",
              "`compiler/check/` (`checker.oc`, `resolve.oc`, `expr.oc`, `stmt.oc`, `generic.oc`, `layout.oc`)"
            ],
            [
              "Generating LLVM IR",
              "`compiler/backend/` (`gen.oc`, `module.oc`, `func.oc`, `stmt.oc`, `expr.oc`, `expr2.oc`, `call.oc`, `ops.oc`, `desc.oc`)"
            ],
            [
              "Runtime support embedded in programs",
              "`compiler/runtime/` (`core.c`, `ffi.c`, `process.c`, `threads.c`, `wasm.c`, generated `source.oc`)"
            ],
            [
              "Language server, `ocean fix`, `ocean migrate`, diagnostics, and shared utilities",
              "`compiler/lsp/`, `compiler/fix/`, `compiler/migrate/`, `compiler/diag/`, `compiler/util/`"
            ]
          ]
        }
      },
      {
        "id": "tests",
        "title": "Tests",
        "text": "`make test` builds `build/ocean` and runs the Ocean unit test suite across every package in the repository (`build/ocean test ./... --notty`). Tests live next to the code they exercise in `*_test.oc` files under `compiler/scanner`, `compiler/parser`, `compiler/check`, `compiler/loader`, `compiler/runtime`, and `compiler/util`. You can also run a single package's tests while working, or verify self-hosting and cross-target IR assembly:",
        "code": "make test\nOCEAN_SRC=\"$PWD/../ocean-src\" build/ocean test compiler/check --notty\nmake selfhost\nmake crosscheck",
        "note": "",
        "lang": "Terminal",
        "after": "When fixing a bug, add a `_test.oc` test in the relevant package that fails without the fix. For changes that affect code generation or runtime behavior, also run `make selfhost` and test against `ocean-src` (`ocean test ./... --notty`) to verify the compiler end to end."
      }
    ]
  },
  {
    "slug": "contribute/stdlib",
    "group": "Contribute",
    "title": "Working on the standard library",
    "description": "How the standard library is laid out, how to test changes, and the conventions packages follow.",
    "sections": [
      {
        "id": "layout",
        "title": "Layout",
        "text": "Each directory in `ocean-src` is a package, imported by its path from the repository root: the `term/tui` directory is imported as `\"term/tui\"`. There is no build step: the compiler reads the library's source whenever a program imports it, so you edit `.oc` files and use them immediately.\n\nPackages whose implementation differs between native targets and WebAssembly annotate their `package` declarations with `@target(native)` and `@target(wasm)`. Differences between operating systems and CPUs are handled with `@target(...)` and inline assembly blocks selected by architecture and platform, which is how `io`, `os`, `time`, and `term` make system calls. Code that needs to know the target at run time calls `os.OS()` and `os.Arch()`.\n\nCalls into the C library and Win32, such as `stat` or `GetFileAttributesW`, go through `internal/native`, a private package of small assembly bridges for every target. Its `native.oc` is generated: add a function to the table in `internal/native/generate.py` and run `python3 internal/native/generate.py`. A bridge takes at most three arguments, and on targets that lack the function it returns -1. Likewise, `unicode/tables.oc` is generated by `unicode/generate_tables.py`.",
        "code": "",
        "note": ""
      },
      {
        "id": "testing",
        "title": "Testing a change",
        "text": "Point a matching compiler at your checkout with `OCEAN_SRC`, then run the Ocean unit tests from the repository root. Tests live next to the code in `_test.oc` files.",
        "code": "export OCEAN_SRC=\"$PWD\"\nocean test ./... --notty\nocean test encoding/json io",
        "note": "",
        "lang": "Terminal",
        "after": "The HTTP tests need permission to open local sockets; they don't contact outside servers. A few packages also have Python harnesses for behavior that needs a real terminal or several processes, in `term/tests`, `term/tui/tests`, `threads/tests`, `time/tests`, `os/signal/tests`, and similar directories. Set `OCEAN` to the compiler to use when running them."
      },
      {
        "id": "conventions",
        "title": "Conventions",
        "text": "Exported names start with an uppercase letter and the rest stay private. Recoverable failures are returned as `Result<T>`; panics are reserved for misuse, such as invalid arguments. Each package directory has a `README.md` describing its API and behavior; keep it up to date along with these website pages.\n\nThe `reflect` package is special: it can call compiler primitives that no other package may use, and only when it lives in the configured standard-library directory.",
        "code": "",
        "note": ""
      }
    ]
  },
  {
    "slug": "contribute/website",
    "group": "Contribute",
    "title": "Working on the website",
    "description": "Run this website locally, edit documentation pages, and verify their examples.",
    "sections": [
      {
        "id": "setup",
        "title": "Run the site locally",
        "text": "The website is built with SvelteKit and Svelte 5 and deployed to Cloudflare Workers. Install Node.js and npm, then install the locked dependencies, generate the Cloudflare types, and start the development server.",
        "code": "npm ci\nnpm run gen\nnpm run dev",
        "note": "",
        "lang": "Terminal"
      },
      {
        "id": "content",
        "title": "Where the documentation lives",
        "text": "Each documentation page is written in a plain-text file in `content/docs/`. Pages appear in the order of the files, sorted by name, and in their order within each file. The script `scripts/build_docs.py` turns these files into `src/lib/docs.ts`, which the site reads to build every page, the sidebar, search, and the previous and next links. Don't edit `docs.ts` by hand; edit the text files and run `npm run docs`.",
        "code": "",
        "note": ""
      },
      {
        "id": "format",
        "title": "The page format",
        "text": "A page starts with `===` and its URL slug, followed by its group, title, and description. Each section starts with `---`, an identifier, and a title. Plain lines are the section's text; a blank line starts a new paragraph, and backticks mark inline code. A section may contain one code block, written between a line starting with three backticks and the word `code` and a closing line of three backticks, optionally labeled after `code`. After the code block, `@after` begins text shown below the example, `@note` a highlighted callout, `@table` a table (first row is the header, cells separated by `|`, written as `\\|` inside a cell), and `@links` a list of `Label -> URL` lines.",
        "code": "=== language/example\ngroup: Language guide\ntitle: Example page\ndesc: One sentence describing the page.\n\n--- intro | Introduction\nText with `inline code`.\n\nA second paragraph.\n@note\nA callout.",
        "note": "",
        "lang": "Page source",
        "after": "Groups must be one of the groups listed in the script. Markdown other than inline code is shown literally, so use `@links` rather than Markdown link syntax."
      },
      {
        "id": "examples",
        "title": "Verify the examples",
        "text": "`scripts/check_docs.py` compiles every complete Ocean example (any example containing a `package` declaration) with `ocean check`. It uses the `ocean` on your `PATH`, or the compiler named by the `OCEAN` environment variable, and the usual `OCEAN_SRC` setting to choose the library. The checker runs the compiler from a temporary directory, so give both as absolute paths. Lines that control the checker are removed from the published page: `// check: run` runs the example instead of only checking it, each `// expect: TEXT` line gives one expected line of output, `// check: skip` excludes an example that needs input or a network, and `// file: path` splits an example into several files.",
        "code": "python3 scripts/check_docs.py content/docs\nOCEAN=\"$PWD/../ocean/build/ocean\" OCEAN_SRC=\"$PWD/../ocean-src\" \\\n  python3 scripts/check_docs.py content/docs language/functions",
        "note": "",
        "lang": "Terminal"
      },
      {
        "id": "validate",
        "title": "Check and build",
        "text": "Run the type checks and a production build before submitting a change, and look over the changed pages in `npm run preview` at both desktop and phone widths.",
        "code": "npm run docs\nnpm run check\nnpm run build",
        "note": "",
        "lang": "Terminal"
      }
    ]
  }
];
export const groups = ["Start here", "Language guide", "C interop", "Tutorials", "Tooling", "Standard library", "Contribute"];
