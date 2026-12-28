---
id: ocs.1-2-software-and-software-develo.stages-of-compilation
title: Stages of compilation
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Name the four stages of compilation in the OCR H446 specification (lexical analysis, syntax analysis, code generation and optimisation) and give the input, the process and the output of each.
- Carry out lexical analysis by hand: split source code into tokens, remove whitespace and comments, and build the symbol table.
- Describe syntax analysis: checking the token stream against the grammar of the language, reporting syntax errors, and building an abstract syntax tree (AST); include the semantic checks done at this stage.
- Draw the abstract syntax tree of an expression or statement and explain how it records precedence and associativity.
- Describe code generation, and generate Little Man Computer (LMC) code from a simple AST.
- Describe and apply common optimisations (constant folding, constant propagation, algebraic simplification, strength reduction, dead code elimination, peephole optimisation, moving loop-invariant code) and explain their costs.
- Identify which stage of compilation detects a given error.

# Prerequisites
- The previous lesson, on translators: what a compiler does as a whole, and how it differs from an interpreter and an assembler.
- The LMC instruction set and two-pass assembly.
- Operator precedence in arithmetic (multiplication before addition) and the idea of a tree.

# Why the stages matter
A compiler has one job: take source code and produce equivalent machine code. Doing that in one leap would be hopelessly complicated, so every compiler splits the job into a **pipeline** of stages, each taking the output of the stage before. Each stage does one clear task, can be designed and tested on its own, and hands a cleaner, more structured representation of the program to the next.

The OCR H446 specification, section 1.2.2(e), names four stages:

1. **Lexical analysis**: the characters of the source code are grouped into **tokens**; whitespace and comments are removed; identifiers are entered in a **symbol table**.
2. **Syntax analysis**: the tokens are checked against the **grammar** of the language; errors are reported; an **abstract syntax tree** is built.
3. **Code generation**: the abstract syntax tree is turned into **object code** (machine code, or an intermediate code).
4. **Optimisation**: the code is changed to run faster or use less memory, without changing what it does.

::: viz svg | The compiler pipeline. Read it left to right and name what passes along each arrow: characters, tokens, a tree, then code. Notice that every stage reads and updates the symbol table, and that errors can be reported by the first two stages, which is why a program with a syntax error never reaches code generation.
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="5" y="40" width="95" height="54" rx="8" fill="none" stroke="currentColor"/><text x="52" y="63" fill="currentColor" text-anchor="middle">Source</text><text x="52" y="80" fill="currentColor" text-anchor="middle">code</text>
<line x1="100" y1="67" x2="118" y2="67" stroke="currentColor" stroke-width="2"/><polygon points="118,61 118,73 127,67" fill="currentColor"/>
<rect x="128" y="40" width="110" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="183" y="63" fill="currentColor" text-anchor="middle" font-weight="600">Lexical</text><text x="183" y="80" fill="currentColor" text-anchor="middle" font-weight="600">analysis</text>
<text x="252" y="58" fill="currentColor" text-anchor="middle" font-size="11">tokens</text>
<line x1="238" y1="67" x2="257" y2="67" stroke="currentColor" stroke-width="2"/><polygon points="257,61 257,73 266,67" fill="currentColor"/>
<rect x="267" y="40" width="110" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="322" y="63" fill="currentColor" text-anchor="middle" font-weight="600">Syntax</text><text x="322" y="80" fill="currentColor" text-anchor="middle" font-weight="600">analysis</text>
<text x="391" y="58" fill="currentColor" text-anchor="middle" font-size="11">AST</text>
<line x1="377" y1="67" x2="396" y2="67" stroke="currentColor" stroke-width="2"/><polygon points="396,61 396,73 405,67" fill="currentColor"/>
<rect x="406" y="40" width="110" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="461" y="63" fill="currentColor" text-anchor="middle" font-weight="600">Code</text><text x="461" y="80" fill="currentColor" text-anchor="middle" font-weight="600">generation</text>
<text x="530" y="58" fill="currentColor" text-anchor="middle" font-size="11">code</text>
<line x1="516" y1="67" x2="535" y2="67" stroke="currentColor" stroke-width="2"/><polygon points="535,61 535,73 544,67" fill="currentColor"/>
<rect x="545" y="40" width="125" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="607" y="63" fill="currentColor" text-anchor="middle" font-weight="600">Optimisation</text><text x="607" y="80" fill="currentColor" text-anchor="middle" font-size="11">then object code</text>
<rect x="200" y="160" width="300" height="44" rx="8" fill="none" stroke="currentColor" stroke-dasharray="6 4"/><text x="350" y="187" fill="currentColor" text-anchor="middle" font-weight="600">Symbol table</text>
<line x1="183" y1="94" x2="260" y2="158" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="322" y1="94" x2="330" y2="158" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="461" y1="94" x2="420" y2="158" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="607" y1="94" x2="480" y2="158" stroke="currentColor" stroke-dasharray="4 3"/>
<text x="130" y="128" fill="currentColor" font-size="11">lexical errors</text>
<text x="275" y="128" fill="currentColor" font-size="11">syntax and semantic errors</text>
<text x="10" y="245" fill="currentColor" font-size="12">Front end (depends on the source language): lexical and syntax analysis.</text>
<text x="10" y="262" fill="currentColor" font-size="12">Back end (depends on the target processor): code generation and optimisation.</text>
</svg>
:::

There are two reasons to learn these stages carefully. The first is the exam: questions on them appear regularly in Component 01, often as "describe what happens during lexical analysis" for 3 or 4 marks, or "state the stage of compilation at which this error would be detected". The second is that the stages are one of the great ideas of computer science. Every compiler, from the C compiler that built your operating system to the one inside your web browser that compiles JavaScript, has this shape. So do many programs that are not compilers at all: a spreadsheet reading a formula, a calculator app, a search engine reading a query, a game reading a level file. Once you have seen lexing and parsing, you will see them everywhere.

A useful split, used by every textbook, is between the **front end** of a compiler (lexical and syntax analysis, which depend on the *source language* but not the target machine) and the **back end** (code generation and optimisation, which depend on the *target machine* but not much on the source language). Splitting a compiler this way means one front end can be paired with several back ends (one C front end producing code for x86, ARM and RISC-V), and several front ends can share one back end. Modern compiler toolkits such as LLVM are built on exactly this idea, with an **intermediate representation** between the two halves.

Real compilers often do optimisation on the intermediate representation *before* final code generation, and again on the machine code afterwards. OCR lists optimisation as the fourth stage, and exam answers should follow OCR's order, but it does no harm to show you know that optimisation can happen at more than one point.

Pause and predict: before reading on, decide which stage you think would notice each of these: (a) the character `£` in the middle of an expression; (b) `x = (3 + 4` with a missing bracket; (c) adding a string to an integer in a language like Java. The section on errors confirms the answers.

# Lexical analysis
**Lexical analysis** (also called **lexing**, **scanning** or **tokenising**) is the first stage. Its input is the source code as a long string of characters. Its output is a sequence of **tokens**.

## Tokens and lexemes
A **token** is the smallest meaningful unit of a program, like a word in a sentence. Each token has a **type** (what kind of thing it is) and usually a **value**, the actual characters that formed it, called the **lexeme**. Typical token types are:

- **keywords**: words reserved by the language, such as `if`, `then`, `while`, `print`;
- **identifiers**: names chosen by the programmer for variables, constants, subroutines;
- **literals**: values written directly, such as the number `25` or the string `"hello"`;
- **operators**: `+`, `-`, `*`, `/`, `=`, `==`, `<`, `>=`;
- **punctuation** (separators): brackets, commas, semicolons, colons.

Take the line

```
total = price * 3 + 25  // add delivery
```

The lexical analyser reads it character by character and produces seven tokens:

| Token type | Lexeme |
|---|---|
| identifier | total |
| assignment operator | = |
| identifier | price |
| arithmetic operator | * |
| number | 3 |
| arithmetic operator | + |
| number | 25 |

The spaces and the comment `// add delivery` are gone. **Whitespace and comments are removed during lexical analysis**, because they are there for human readers and mean nothing to the processor. (In a few languages whitespace does matter: in Python, the indentation at the start of a line is turned into special `INDENT` and `DEDENT` tokens, because it marks the blocks of the program. The lexer keeps the meaning and throws the spaces away.)

::: viz steps | Lexical analysis of `total = price * 3 + 25  // add delivery`. At each step, before revealing it, say where the scanner is, what the longest valid lexeme starting there is, and which token type it belongs to. Notice that spaces and the comment produce no tokens at all.
**Start of the line.** The scanner is at `t`. A letter starts an identifier or keyword, so it keeps reading letters and digits: `total`. The next character, a space, cannot continue a name, so the lexeme is `total`. It is not a keyword, so it is an **identifier**; `total` is added to the symbol table. Tokens: identifier(total).
--- step
**Space, then `=`.** The space is whitespace: skipped, no token. `=` is followed by a space, not another `=`, so it is the **assignment operator**, not the comparison `==`. Tokens: identifier, assign.
--- step
**`price`.** Another identifier, also entered in the symbol table. Tokens: identifier, assign, identifier(price).
--- step
**`*` and `3`.** `*` is an **arithmetic operator**. A digit starts a number; the scanner reads digits until a non-digit: `3`, a **number literal**. Tokens so far: 5.
--- step
**`+` and `25`.** `+` is an operator. `2` starts a number, the scanner continues to `5`, then meets a space: the lexeme is `25`, one token, not two. Tokens so far: 7.
--- step
**`// add delivery`.** Two slashes start a comment, which runs to the end of the line. The whole comment is **discarded**. The line ends. Final output: 7 tokens: identifier, assign, identifier, operator, number, operator, number. Symbol table: total, price.
:::

## The longest match rule
How does the lexer decide where one token ends? Almost every lexer uses the **longest match** rule (often called **maximal munch**): at each point, take the longest sequence of characters that forms a valid token. That is why:

- `==` is one comparison token, not two assignment tokens;
- `25` is one number, not the numbers 2 and 5;
- `ifx` is one identifier, not the keyword `if` followed by `x`; only the exact word `if` is the keyword;
- `<=` is one operator, not `<` then `=`.

Keywords are recognised by first reading the whole word as if it were an identifier, then checking it against a list of reserved words. This is why you cannot normally name a variable `if` or `while`: the lexer would turn it into a keyword token.

## Lexical errors
A **lexical error** occurs when the lexer meets characters that cannot begin any token of the language: a `£` or `#` in a language that does not use them, an unterminated string (`"hello` with no closing quote, which runs off the end of the line), or an identifier beginning with a character that is not allowed. Lexical errors are rare in practice, because the lexer accepts almost any sequence of reasonable characters; most mistakes that programmers make pass lexical analysis and are caught by syntax analysis.

## A lexer you can run
Here is a complete lexical analyser for a small language in the style of OCR pseudocode. Each token rule is a **regular expression** (a pattern describing a set of strings). The rules are combined into one pattern and tried at each position; the order matters, because the first rule that matches wins, so `==` is listed before `=`.

```python
import re

KEYWORDS = {"if", "then", "else", "endif", "while", "endwhile", "print", "input"}
TOKEN_RULES = [                      # order matters: earlier rules are tried first
    ("COMMENT",    r"//[^\n]*"),
    ("WHITESPACE", r"[ \t\n]+"),
    ("NUMBER",     r"\d+"),
    ("NAME",       r"[A-Za-z_]\w*"),
    ("RELOP",      r"==|!=|<=|>=|<|>"),
    ("ASSIGN",     r"="),
    ("ARITHOP",    r"[+\-*/]"),
    ("LPAREN",     r"\("),
    ("RPAREN",     r"\)"),
]
PATTERN = re.compile("|".join(f"(?P<{name}>{rule})" for name, rule in TOKEN_RULES))

def tokenise(source):
    tokens, symbols, line, pos = [], {}, 1, 0
    while pos < len(source):
        match = PATTERN.match(source, pos)
        if not match:
            raise SyntaxError(f"line {line}: unexpected character {source[pos]!r}")
        kind, lexeme = match.lastgroup, match.group()
        if kind == "NAME" and lexeme in KEYWORDS:
            kind = "KEYWORD"
        if kind == "NAME":
            symbols.setdefault(lexeme, {"first line": line})   # symbol table entry
        if kind not in ("COMMENT", "WHITESPACE"):              # discarded here
            tokens.append((kind, lexeme, line))
        line += lexeme.count("\n")
        pos = match.end()
    return tokens, symbols

tokens, symbols = tokenise("total = price * 3 + 25  // add delivery")
print(tokens)
print(symbols)
```

The output is the seven tokens `('NAME', 'total', 1)`, `('ASSIGN', '=', 1)`, `('NAME', 'price', 1)`, `('ARITHOP', '*', 1)`, `('NUMBER', '3', 1)`, `('ARITHOP', '+', 1)`, `('NUMBER', '25', 1)`, and the symbol table `{'total': {'first line': 1}, 'price': {'first line': 1}}`. Each token carries its line number, so that later stages can report errors at the right line. Feeding it `x = 5 # 2` raises `line 1: unexpected character '#'`, a lexical error, and `ifx = 2` gives a `NAME` token `ifx`, by the longest match rule. (Each `NUMBER` and `NAME` alternative in a regular expression is greedy, so it consumes as many characters as it can; that is longest match in action.)

Python's own lexer is in the standard library as the `tokenize` module. Try `python3 -m tokenize` on any of your programs to see its tokens. One surprise: it keeps comments as `COMMENT` tokens (so that tools such as code formatters can use them), and they are discarded just before parsing. The principle, that comments never reach the parser, holds.

# The symbol table
The **symbol table** is a data structure, built during lexical analysis and filled in by later stages, that records every **identifier** in the program together with information about it. It is used throughout compilation: whenever any stage meets an identifier, it consults the table.

A typical entry might hold:

| Field | Example | Added by |
|---|---|---|
| Name (the lexeme) | `total` | lexical analysis |
| Kind | variable, constant, subroutine, parameter | lexical or syntax analysis |
| Data type | integer, real, string, Boolean | syntax (semantic) analysis, from declarations or use |
| Scope | global, or local to subroutine `calculate` | syntax analysis |
| Where it is declared and used | line 2; used on lines 3, 5 | lexical and syntax analysis |
| Memory address or offset | location 15, or 8 bytes from the start of the stack frame | code generation |

The **lexical analyser** adds the name the first time it meets each identifier, and in a simple compiler replaces each later occurrence with a reference to the table entry (a compact token such as "identifier number 2" rather than the whole name). This is why some textbooks say identifiers are "replaced by tokens": the token points into the symbol table.

**Syntax analysis** adds information that only becomes clear once the structure is known: whether a name is a variable or a subroutine, its data type (from a declaration such as `int count` or, in a dynamically typed language, from use), and its **scope**, the part of the program in which it can be used. A local variable `i` inside one function is a different symbol from a local `i` inside another, so real symbol tables are often a stack of tables, one per scope; looking up a name searches the innermost scope first.

**Code generation** uses the table to decide where each variable lives: in a register, at a fixed address, or at an offset in a subroutine's stack frame. In the LMC, every variable becomes a labelled `DAT` location, and the label is exactly the symbol table entry.

Symbol tables are usually implemented as **hash tables**, because the compiler looks names up constantly, and a hash table gives (on average) constant-time insertion and lookup. You will meet hash tables in section 1.4.2 on data structures.

Pause and predict: in the line `count = count + 1`, how many entries does `count` create in the symbol table? How many tokens contain it?

# Syntax analysis
**Syntax analysis** (also called **parsing**) is the second stage. Its input is the sequence of tokens from lexical analysis. It does two things:

- it **checks** that the tokens form valid statements according to the **grammar** (the syntax rules) of the language, and reports **syntax errors** if they do not;
- it **builds** a data structure showing the structure of the program, the **abstract syntax tree** (AST), and adds further information to the symbol table.

Lexical analysis asks "are these valid words?". Syntax analysis asks "do these words form valid sentences?". The tokens `= 3 x +` are four valid tokens, but not a valid statement.

## Grammars
The grammar of a programming language is a set of precise rules saying how statements and expressions are built from tokens. One way to write them is **Backus-Naur form** (BNF), which you will meet properly in section 4.2 of the specification. Here is a grammar for arithmetic expressions, in a common extended form where `*` after brackets means "zero or more times" and `|` means "or":

```
expr   ::= term   (("+" | "-") term)*
term   ::= factor (("*" | "/") factor)*
factor ::= NUMBER | NAME | "(" expr ")"
```

Read it aloud: an expression is a term, followed by any number of plus-or-minus-then-term. A term is a factor, followed by any number of times-or-divide-then-factor. A factor is a number, a name, or a whole expression in brackets. The three levels encode **precedence**: because a term is built from factors joined by `*` and `/`, multiplication and division bind more tightly than addition and subtraction, which join whole terms. Brackets go back to the top (`expr`) inside a factor, which is how brackets override precedence.

## Parse trees and abstract syntax trees
A **parse tree** shows every rule used to match the input, including every bracket and every intermediate rule. An **abstract syntax tree** keeps only what matters for meaning: operators at the internal nodes, operands at the leaves. Brackets disappear because the shape of the tree already records the grouping.

For `a + b * c`, the AST has `+` at the root, with `a` as its left child and a `*` node (with children `b` and `c`) as its right child. Multiplication is lower in the tree, so it is evaluated first: to work out a node you must first work out its children. For `(a + b) * c`, the tree is different: `*` at the root, with the `+` node on its left. The brackets have gone, but their effect is in the shape.

The tree also records **associativity**. Subtraction is **left-associative**: `20 - 6 - 4` means `(20 - 6) - 4 = 10`, not `20 - (6 - 4) = 18`. The grammar rule `expr ::= term (("-") term)*`, applied left to right, builds the tree with the first subtraction lower down on the left, exactly as required.

::: viz steps | Parsing `a + b * c` by recursive descent, building the AST. At each step, say which grammar rule is active and what the next token is. Notice that `*` is handled inside `term`, before control returns to `expr` to deal with `+`, which is why the multiplication ends up lower in the tree and is evaluated first.
**Call `expr`.** An expression starts with a term, so `expr` calls `term`, which calls `factor`. The next token is the name `a`, so `factor` returns the leaf **a**. Back in `term`, the next token is `+`, not `*` or `/`, so `term` returns **a** to `expr`.
--- step
**`expr` sees `+`.** `expr` consumes the `+` and calls `term` again for the right-hand side.
--- step
**Inside the second `term`.** `factor` returns the leaf **b**. Now `term` sees `*`, consumes it, and calls `factor`, which returns **c**. `term` builds the node $(*,\ b,\ c)$. The next token is the end of the input, so `term` returns this node.
--- step
**Back in `expr`.** It builds $(+,\ a,\ (*,\ b,\ c))$. With no more `+` or `-`, it returns. The AST:

$$+\big(a,\ *(b,\ c)\big)$$

`+` is at the root; the `*` node is its right child. To evaluate the root, the computer must first evaluate the `*` node: $b \times c$ first, then add $a$.
--- step
**Compare `(a + b) * c`.** Now `factor` meets `(`, calls `expr` for the inside, gets $(+,\ a,\ b)$, and matches `)`. That whole node is the left operand of `*`. The AST is $*\big(+(a,\ b),\ c\big)$: the brackets have left the tree, but the grouping is recorded in its shape.
:::

## A parser you can run
The grammar above turns almost line for line into a **recursive descent parser**: one function per rule, each function calling the functions for the rules it mentions. Because `factor` can contain a whole `expr`, the functions are mutually recursive, which is what lets the parser handle brackets nested to any depth. It works on the tokens produced by `tokenise`.

```python
def parse_expression(tokens):
    """Recursive descent parser: one function per grammar rule."""
    position = 0

    def peek():
        return tokens[position][1] if position < len(tokens) else None

    def advance():
        nonlocal position
        position += 1
        return tokens[position - 1]

    def expr():                      # expr := term (("+" | "-") term)*
        node = term()
        while peek() in ("+", "-"):
            op = advance()[1]
            node = (op, node, term())
        return node

    def term():                      # term := factor (("*" | "/") factor)*
        node = factor()
        while peek() in ("*", "/"):
            op = advance()[1]
            node = (op, node, factor())
        return node

    def factor():                    # factor := NUMBER | NAME | "(" expr ")"
        if position >= len(tokens):
            raise SyntaxError("expression ended too soon")
        kind, lexeme, line = advance()
        if kind == "NUMBER":
            return int(lexeme)
        if kind == "NAME":
            return lexeme
        if lexeme == "(":
            node = expr()
            if peek() != ")":
                raise SyntaxError(f"line {line}: missing )")
            advance()
            return node
        raise SyntaxError(f"line {line}: unexpected {lexeme!r}")

    tree = expr()
    if position != len(tokens):
        raise SyntaxError(f"unexpected {peek()!r} after the expression")
    return tree

for text in ["a + b * c", "(a + b) * c", "20 - 6 - 4", "price * 3 + 25"]:
    print(text, "->", parse_expression(tokenise(text)[0]))
```

It prints the trees as nested tuples, operator first:

- `a + b * c -> ('+', 'a', ('*', 'b', 'c'))`
- `(a + b) * c -> ('*', ('+', 'a', 'b'), 'c')`
- `20 - 6 - 4 -> ('-', ('-', 20, 6), 4)`
- `price * 3 + 25 -> ('+', ('*', 'price', 3), 25)`

And it reports syntax errors: `3 + * 4` gives "unexpected '*'" (an operator where an operand should be), `(a + b` gives "missing )", `(a +` gives "expression ended too soon", and `a b` gives "unexpected 'b' after the expression". Python's own parser is in the standard library too: `import ast; print(ast.dump(ast.parse("x = a + b * c")))` shows a `BinOp` with `op=Add()` whose right operand is another `BinOp` with `op=Mult()`, the same tree.

Statements are parsed the same way. A rule such as

```
statement ::= NAME "=" expr | "print" "(" expr ")" | "if" expr RELOP expr "then" statement* ["else" statement*] "endif"
```

becomes a function that looks at the first token to decide which kind of statement it is, then matches the rest. An `if` statement becomes a tree node with three children: the condition, the list of statements in the `then` part, and the list in the `else` part. The whole program becomes one tree, with the list of statements at the top.

# Semantic analysis
A program can obey the grammar perfectly and still be meaningless. `total = "cat" * true` is a grammatically valid assignment in many languages, but multiplying a string by a Boolean makes no sense. Checking that a grammatically correct program also makes sense is called **semantic analysis**.

OCR's specification lists four stages, and **semantic checks are treated as part of syntax analysis**. Mark schemes and OCR-based notes describe syntax analysis as including checks such as undeclared identifiers and incompatible types. Many university textbooks list semantic analysis as a separate stage between syntax analysis and code generation. Either way, the checks are done by walking the AST and consulting the symbol table. Typical semantic checks are:

- **declaration before use**: every variable used has been declared (or, in a language without declarations, has been given a value before it is read);
- **no duplicate declarations** in the same scope;
- **type checking**: operands of each operator have compatible types (you cannot subtract a string from an integer in Java); the value assigned to a variable matches its declared type; a condition in an `if` is a Boolean;
- **subroutine calls** have the right number and types of arguments;
- **scope rules**: a local variable is not used outside the subroutine that declares it.

When a check passes, semantic analysis often adds information to the tree and the symbol table: the type of each expression, or a note that an integer must be converted to a real before an addition.

Here is a small semantic check on statement trees: it reports any variable that is read before it has been given a value, by walking the statements in order and keeping a set of the names already assigned.

```python
def uses(e):
    """The set of variable names an expression tree reads."""
    if isinstance(e, str):
        return {e}
    if isinstance(e, int):
        return set()
    return uses(e[1]) | uses(e[2])

def check_assignments(statements):
    assigned, errors = set(), []
    for target, expression in statements:     # each statement: (name, expression tree)
        for name in sorted(uses(expression) - assigned):
            errors.append(f"{name} used before it has a value")
        assigned.add(target)
    return errors

program = [("a", 1), ("b", ("+", "a", "c")), ("d", ("*", "b", 2))]
print(check_assignments(program))
```

It prints `['c used before it has a value']`: `a` is assigned before it is used, and `b` is assigned on the second statement before the third reads it, but `c` is never assigned. Static checks like this are a big advantage of compiling: the error is found before the program ever runs. In a dynamically typed, interpreted language such as Python, the equivalent mistake is only found when the line is executed (as a `NameError`).

Pause and predict: is `x = x + 1` as the very first line of a program a lexical, a syntax or a semantic error?

# Code generation
**Code generation** is the third stage. Its input is the abstract syntax tree (checked, and annotated with types), together with the symbol table. Its output is **object code**: machine code for the target processor, or in some compilers an intermediate code such as bytecode or assembly language that is then assembled.

The code generator walks the tree and, for each kind of node, emits a fixed pattern of instructions. It also decides where every variable will be stored (fixed memory locations, registers or stack offsets), recording the decision in the symbol table, and reserves space for constants.

## Generating LMC code from a tree
The LMC has one working register, the accumulator, so the simplest pattern is:

- for a leaf (a variable or a constant): `LDA` its location;
- for `left + right` where `right` is a leaf: generate code for `left` (leaving its value in the accumulator), then `ADD right`; similarly `SUB` for `-`;
- for an operator whose right side is itself a tree: generate code for the right side first, `STA` it in a **temporary** location, then generate the left side and `ADD` or `SUB` the temporary;
- for an assignment `x = e`: generate code for `e`, then `STA X`.

The temporary is needed because the accumulator can hold only one value at a time: while the left side is being worked out, the right side's value has to wait somewhere. Processors with many registers use spare registers instead, and choosing which values to keep in registers (**register allocation**) is one of the most important jobs of a real code generator.

```python
def generate(target, tree):
    code, data, temps = [], {}, [0]

    def place(x):                         # a memory location for a variable or constant
        label = x.upper() if isinstance(x, str) else f"C{x}"
        data[label] = 0 if isinstance(x, str) else x
        return label

    def gen(e):                           # leave the value of e in the accumulator
        if not isinstance(e, tuple):
            code.append(f"LDA {place(e)}")
            return
        op, left, right = e
        mnemonic = {"+": "ADD", "-": "SUB"}[op]
        if isinstance(right, tuple):      # right side first, saved in a temporary
            gen(right)
            temps[0] += 1
            temp = place(f"t{temps[0]}")
            code.append(f"STA {temp}")
            gen(left)
            code.append(f"{mnemonic} {temp}")
        else:
            gen(left)
            code.append(f"{mnemonic} {place(right)}")

    gen(tree)
    code.append(f"STA {place(target)}")
    code.append("HLT")
    return code + [f"{label} DAT {value}" for label, value in data.items()]

print("\n".join(generate("x", parse_expression(tokenise("a - (b + c)")[0]))))
```

For `x = a - (b + c)` it produces

```
LDA B
ADD C
STA T1
LDA A
SUB T1
STA X
HLT
B DAT 0
C DAT 0
T1 DAT 0
A DAT 0
X DAT 0
```

Six instructions for the statement (plus `HLT`): $b + c$ is worked out first and parked in `T1`, then $a$ is loaded and `T1` subtracted. Notice that the symbol table has turned into the `DAT` lines: every variable and temporary has a labelled location, and the assembler from the previous lesson will turn the labels into addresses. Put the values 20, 6 and 4 into `A`, `B` and `C`, assemble and run it, and `X` ends up holding $20 - (6 + 4) = 10$.

::: viz steps | Code generation for `x = a - (b + c)`, walking the AST. At each step, say which node the generator is visiting and what is in the accumulator afterwards. Notice that the right subtree is generated first and parked in a temporary, because the accumulator can only hold one value.
**Visit the root `=`.** The assignment needs the value of $a - (b + c)$ in the accumulator, then `STA X`. So the generator visits the `-` node.
--- step
**Visit `-`.** Its right child $(b + c)$ is a tree, not a leaf. The generator must evaluate it first and keep its value safe, because evaluating the left child will overwrite the accumulator.
--- step
**Visit `+` (b, c).** Its right child `c` is a leaf: emit `LDA B`, then `ADD C`. Accumulator: $b + c$. Emit `STA T1`, a new temporary. Accumulator still $b + c$; `T1` holds it too.
--- step
**Back at `-`.** Now generate the left child, the leaf `a`: emit `LDA A`. Then emit `SUB T1`. Accumulator: $a - (b + c)$.
--- step
**Back at `=`.** Emit `STA X`. With $a = 20$, $b = 6$, $c = 4$, the accumulator goes 6, 10, 10, 20, 10, and `X` holds **10**. Code: LDA B, ADD C, STA T1, LDA A, SUB T1, STA X.
:::

## Statements and control flow
Other kinds of node have their own patterns. `print(e)` becomes the code for `e` followed by `OUT`. `x = input()` becomes `INP` then `STA X`. An `if` statement becomes code that works out the condition, then a **conditional branch** that jumps past the `then` part when the condition is false. In the LMC, $t > 100$ is false exactly when $100 - t \ge 0$, so `if total > 100 then print(total) endif` becomes:

```
        LDA C100
        SUB TOTAL
        BRP L1
        LDA TOTAL
        OUT
L1      ...
```

The generator invents the label `L1` for the instruction after the `if`, which is exactly why assemblers need to handle forward references. A `while` loop becomes a label at the top, a test, a conditional branch out of the loop, the body, and a `BRA` back to the top.

## Code generation is where machine dependence begins
Everything up to the AST is about the source language. From code generation onwards, everything is about the target processor: its instruction set, its registers, its addressing modes. The same AST becomes LMC code, x86 code or ARM code depending on which code generator is used. This is why a compiled executable is specific to one platform, and why a cross-compiler is just a compiler with a different back end.

# Optimisation
**Optimisation** is the fourth stage in OCR's list. Its aim is to make the object code **run faster**, or **use less memory**, or both, **without changing what the program does**. That last condition is everything: an optimisation that changes the output of any valid program is a bug.

The word is a slight overstatement. A compiler cannot find the best possible program (that problem is, in general, undecidable), so "optimisation" really means "improvement". Here are the standard techniques, each with an example.

## Constant folding
Work out expressions whose operands are all constants at compile time, once, instead of at run time, every time.

`seconds = 60 * 60 * 24` becomes `seconds = 86400`. Python does this itself: `dis.dis(compile("seconds = 60 * 60 * 24", "<s>", "exec"))` shows `LOAD_CONST 0 (86400)`; the multiplications never happen at run time.

## Constant propagation
If a variable is known to hold a constant at some point, replace uses of it with the constant, which often creates more chances for folding.

`base = 4` followed by `bonus = base * 5 - 20` becomes `bonus = 4 * 5 - 20`, which folds to `bonus = 0`.

## Algebraic simplification
Use identities to remove pointless work: $x + 0 = x$, $x - 0 = x$, $x \times 1 = x$, $x \times 0 = 0$. After propagation, `pay = hours * 4 + bonus` with `bonus` known to be 0 becomes `pay = hours * 4`.

(Care is needed with real numbers and with expressions that have side effects: $x \times 0$ is not 0 if $x$ is "not a number" in floating point, and `f() * 0` must still call `f` if `f` prints something. Compilers apply such rules only when they are safe.)

## Strength reduction
Replace an expensive operation with a cheaper equivalent: $x \times 2$ by $x + x$ or a left shift by one place; $x \times 8$ by a left shift of three places; $x / 4$ for an unsigned integer by a right shift of two places. Multiplication and division take several clock cycles on many processors, while additions and shifts take one. (The LMC has no multiply instruction at all, so an LMC code generator must turn $x \times 4$ into repeated addition: `LDA HOURS`, then `ADD HOURS` three times.)

## Dead code elimination
Remove code that can never run, or whose results are never used.

```
if base > 10 then
    print(0)
endif
```

With `base` known to be 4, the condition is the constant `4 > 10`, which is false, so the whole statement can be deleted. Code after an unconditional `return`, or a variable that is assigned but never read (a **dead store**), can be removed too.

## Peephole optimisation
Look at the generated instructions through a small sliding window (a "peephole" of two or three instructions) and replace wasteful patterns. The classic LMC case is

```
STA PRICE
LDA PRICE
```

The `LDA` is pointless, because the accumulator already holds the value just stored, so it is deleted. Other patterns include a branch to the very next instruction, or a branch to another branch.

## Moving loop-invariant code
A calculation inside a loop whose value does not change from one iteration to the next is **loop-invariant**, and can be moved to just before the loop, so it is done once instead of every time round.

```
for i = 0 to n - 1
    area = width * height
    total = total + area * prices[i]
next i
```

`width * height` is the same on every iteration, so the compiler moves `area = width * height` above the `for`. If the loop body takes $k$ instructions plus $m$ instructions for the invariant part, then $n$ iterations cost $n(k + m)$ instructions before the change and $m + nk$ after, a saving of $(n - 1)m$. For $n = 10$, $k = 5$, $m = 3$: 80 instructions become 53.

::: viz plot x=0:30 y=0:300 | Instructions executed against the number of loop iterations n (along the x-axis), before and after moving the invariant code out of the loop. With the starting values, read off n = 10: 80 before and 53 after. Drag m (the invariant part) upwards and watch the gap widen; drag it to 0 and see the lines meet, because there is nothing to move. Notice that the saving, (n - 1)m, grows with every iteration, which is why compilers concentrate their effort on loops.
before = (k + m)*x
after = m + k*x
param k = 5 [1, 10]
param m = 3 [0, 10]
:::

## The whole effect on a program
Here is a short program, its LMC code without optimisation, and its LMC code after constant propagation, folding, simplification, dead code elimination and the peephole rule.

```
base = 4
hours = input()
bonus = base * 5 - 20
pay = hours * 4 + bonus
if base > 10 then
    print(0)
endif
print(pay)
```

After the optimisations on the tree, the program is equivalent to `base = 4`, `hours = input()`, `bonus = 0`, `pay = hours * 4`, `print(pay)`. The unoptimised LMC program is 33 lines (25 instructions and 8 data locations); the optimised one is 19 lines (13 instructions and 6 data locations). Running both on the inputs 7, 0 and 12 gives the same outputs, 28, 0 and 48, but the original executes 23 instructions per run and the optimised version 13. (The stretch problem squeezes it further.)

Here is the tree optimiser that did the expression work: it propagates known constants, folds, and simplifies.

```python
def fold(e, known):
    """Constant propagation, constant folding and algebraic simplification."""
    if isinstance(e, str):
        return known.get(e, e)               # a variable with a known constant value
    if isinstance(e, int):
        return e
    op, left, right = e[0], fold(e[1], known), fold(e[2], known)
    if isinstance(left, int) and isinstance(right, int) and op != "/":
        return {"+": left + right, "-": left - right, "*": left * right}[op]
    if op == "+" and left == 0: return right
    if op in "+-" and right == 0: return left
    if op == "*" and 1 in (left, right): return right if left == 1 else left
    if op == "*" and 0 in (left, right): return 0
    return (op, left, right)

known = {"base": 4}
bonus = fold(parse_expression(tokenise("base * 5 - 20")[0]), known)
known["bonus"] = bonus
print(bonus, fold(parse_expression(tokenise("hours * 4 + bonus")[0]), known))
```

It prints `0 ('*', 'hours', 4)`. (Division is left alone, so that the optimiser never has to decide what dividing by zero should do: that is the program's business at run time.)

## The costs of optimisation
Optimisation is not free, and OCR expects you to know its drawbacks.

- **Compilation takes longer**, sometimes much longer, because the compiler must analyse the program in depth. Compilers usually let you choose: for example, GCC's `-O0` (no optimisation, fastest compile, used while developing) up to `-O3` (aggressive optimisation, used for release).
- **Debugging is harder.** The optimised code no longer matches the source line by line: variables may have been removed or kept only in registers, and statements reordered, so a debugger may show surprising behaviour.
- **Bugs can appear.** An optimiser with a bug, or a program that relies on behaviour the language does not guarantee, can produce optimised code that behaves differently from the unoptimised version.
- **Trade-offs conflict.** Some optimisations make code faster but larger (unrolling a loop, copying a small function's body into every place it is called), which matters on devices with little memory.

# Errors and the stage that finds them
Questions often give a faulty line and ask which stage of compilation would detect the error. The rule is: **the earliest stage that has enough information to notice it**.

| Error | Example | Stage that detects it |
|---|---|---|
| Illegal character | `x = 5 £ 2` | Lexical analysis: `£` cannot start any token |
| Unterminated string | `name = "Holy` | Lexical analysis: the string literal never ends |
| Operator with a missing operand | `x = 3 + * 4` | Syntax analysis: the tokens are valid, the order is not |
| Unbalanced brackets | `y = (a + b` | Syntax analysis |
| Misspelt keyword | `whiel x < 10` | Usually syntax analysis: `whiel` lexes as an identifier, and an identifier followed by another name is not a valid statement |
| Missing `endif` | `if x > 1 then y = 2` with no `endif` | Syntax analysis |
| Variable used before declaration | `print(w)` with no `w` declared | Syntax analysis (semantic checks) |
| Type mismatch | `int n = "seven"` | Syntax analysis (semantic checks) |
| Wrong number of arguments | `area(3)` for `function area(w, h)` | Syntax analysis (semantic checks) |
| Division by zero for some data | `average = total / count` with count 0 | Not found by the compiler: a runtime error |
| Wrong formula | `area = width + height` | Not found by any stage: a logic error |

Two subtle cases. A misspelt keyword is *not* usually a lexical error, because the lexer sees a perfectly good identifier. And a missing operand is *not* a lexical error, because every token is legal on its own. Lexical errors are only about characters that cannot form tokens.

When the compiler finds errors, it reports each with its line number (which is why every token carries one) and, where it can, **recovers** (skips ahead to the next statement) so that it can report further errors in the same run. Code generation and optimisation are never reached while errors remain, so no object code is produced.

# How OCR examines this
The stages of compilation are in Component 01, section 1.2.2(e). Questions are usually short and precise.

- **Describe lexical analysis** (3 to 4 marks). Points that score: whitespace removed; comments removed; source split into tokens / lexemes identified; keywords, identifiers and literals recognised; identifiers added to the symbol table; tokens passed on to syntax analysis; lexical errors (invalid characters) reported.
- **Describe syntax analysis** (3 to 4 marks). Points: tokens checked against the rules (grammar) of the language; syntax errors reported, with line numbers; an abstract syntax tree is produced; more detail (type, scope) added to the symbol table; semantic checks such as undeclared variables or type mismatches.
- **Describe code generation** (2 marks): the AST is converted into object code / machine code; addresses (memory locations) for variables are allocated.
- **Describe optimisation** (2 to 4 marks): the code is made more efficient, to run faster or take less memory, without changing its behaviour; give examples such as removing redundant or unreachable code, folding constant expressions, replacing slow operations with faster equivalents; drawback: compilation takes longer, and debugging can be harder.
- **Identify the stage** at which an error is detected (1 mark each), or **order** the stages.
- **Explain the purpose of the symbol table** (2 marks): records each identifier and its details (type, scope, address), used and updated by every stage.

Method for "describe" questions: say the **input**, the **process** (two or three precise actions), and the **output**. "Lexical analysis takes the source code, removes whitespace and comments, splits the code into tokens and adds identifiers to the symbol table, and passes the tokens to syntax analysis" covers four marking points in one sentence.

Links: the previous lesson (translators) explains why compilers exist; the next (linkers, loaders and libraries) takes the object code from here and makes it runnable. BNF and syntax diagrams appear in section 4.2, trees and tree traversal (which is what code generation is) in section 1.4.2, and regular expressions are used again in the theory of computation if you go on to study computer science at university.

# Worked examples
::: example d1 | Tokenising a line
A program contains the line

```
discount = cost * 15 / 100   // 15 per cent off
```

(a) List the tokens produced by lexical analysis, giving the type of each. (b) State what lexical analysis does with the rest of the line. (c) State which identifiers are added to the symbol table.
--- solution
(a) Seven tokens:

| Token type | Lexeme |
|---|---|
| identifier | discount |
| assignment operator | = |
| identifier | cost |
| arithmetic operator | * |
| number literal | 15 |
| arithmetic operator | / |
| number literal | 100 |

(b) The spaces are whitespace and `// 15 per cent off` is a comment; both are **removed** and produce no tokens. The number inside the comment is not a token, because the comment is discarded as a whole.

(c) The identifiers `discount` and `cost`. Numbers and operators are not identifiers and do not go in the symbol table (although some compilers record constants in a separate constant table).

Checked with the lexer of this lesson: `tokenise` returns exactly these seven tokens and the symbol table `{discount, cost}`.
:::

::: example d2 | Drawing an abstract syntax tree
Draw the abstract syntax tree for the assignment `y = (a + b) * c - d`, and use it to state the order in which the operations are carried out. Then evaluate it for $a = 2$, $b = 3$, $c = 4$, $d = 5$.
--- solution
By precedence, `*` binds more tightly than `-`, and the brackets make `a + b` a single operand of `*`. Subtraction is the last operation, so it is at the root of the expression.

```
        =
       / \
      y   -
         / \
        *   d
       / \
      +   c
     / \
    a   b
```

Order of operations (children before parents, so from the bottom up): $a + b$ first, then multiply by $c$, then subtract $d$, then assign to $y$.

With the values given: $a + b = 5$, $5 \times 4 = 20$, $20 - 5 = 15$, so $y = 15$.

As nested tuples, the parser of this lesson gives `('-', ('*', ('+', 'a', 'b'), 'c'), 'd')` for the expression, the same tree.
:::

::: example d2 | Which stage finds the error?
For each line, state the stage of compilation at which the error is detected, and explain why. (a) `total = price ? 3` in a language with no `?` operator. (b) `total = price * * 3`. (c) `total = prise * 3`, where `prise` has never been declared. (d) `total = price * 3`, where the specification said the price should be multiplied by 4.
--- solution
(a) **Lexical analysis.** `?` is not a valid character in the language, so it cannot begin any token.

(b) **Syntax analysis.** Every token is valid (`*` is an operator), but the grammar requires an operand after `*`, not another operator.

(c) **Syntax analysis, in its semantic checks.** The line is grammatically correct, but the identifier `prise` is not in the symbol table as a declared variable, so the check for undeclared identifiers reports it. (Lexical analysis just sees a valid identifier.)

(d) **None.** The line is valid and meaningful; it just does the wrong calculation. This is a **logic error**, which no stage of compilation can detect; it must be found by testing.
:::

::: example d3 | From source to running LMC code
Compile this program into LMC assembly code, assemble it, and trace it with inputs 30 and 25.

```
price = input()
total = price * 3 + 25
if total > 100 then
    print(total)
endif
```
--- solution
**Lexical analysis** produces 22 tokens (counting `input`, `(`, `)` on line 1) and the symbol table {price, total}.

**Syntax analysis** produces three statements: an input into `price`; an assignment of $(+,\ (*,\ price,\ 3),\ 25)$ to `total`; and an `if` with condition $(>,\ total,\ 100)$ and a `then` part `print(total)`. `price` is assigned before `total` uses it, and `total` before the `if` uses it, so the semantic checks pass.

**Code generation.** The LMC has no multiply instruction, so $price \times 3$ is generated as a load and two additions. The condition $total > 100$ is false exactly when $100 - total \ge 0$, so the code branches past the `print` with `BRP` in that case.

```
        INP
        STA PRICE
        LDA PRICE
        ADD PRICE
        ADD PRICE
        ADD C25
        STA TOTAL
        LDA C100
        SUB TOTAL
        BRP L1
        LDA TOTAL
        OUT
L1      HLT
PRICE   DAT
C25     DAT 25
TOTAL   DAT
C100    DAT 100
```

Assembled (addresses 0 to 16; PRICE = 13, C25 = 14, TOTAL = 15, C100 = 16, L1 = 12) this is 901, 313, 513, 113, 113, 114, 315, 516, 215, 812, 515, 902, 000, 000, 025, 000, 100.

**Trace, input 30.** ACC = 30; PRICE = 30; ACC = 30, 60, 90, then 115 after `ADD C25`; TOTAL = 115. ACC = 100 - 115 = -15, which is negative, so `BRP` does not branch. ACC = 115 and `OUT` outputs **115**. HLT. Thirteen instructions executed.

**Trace, input 25.** TOTAL = 75 + 25 = 100. ACC = 100 - 100 = 0, and BRP branches on zero, so it jumps to L1 and halts with **no output**: correct, because $100 > 100$ is false. Eleven instructions executed.

**Optimisation.** The peephole rule spots `STA PRICE` followed by `LDA PRICE` and deletes the `LDA`, since the accumulator already holds the price. The program shrinks from 17 lines to 16 and each run executes one instruction fewer (12 and 10), with identical outputs.
:::

::: example d3 | Optimising a program
Apply constant propagation, constant folding, algebraic simplification and dead code elimination to this program, naming the technique used at each step, and state the effect on the LMC code.

```
base = 4
hours = input()
bonus = base * 5 - 20
pay = hours * 4 + bonus
if base > 10 then
    print(0)
endif
print(pay)
```
--- solution
1. **Constant propagation**: `base` is 4 from line 1 and is never changed, so `base * 5 - 20` becomes `4 * 5 - 20`.
2. **Constant folding**: $4 \times 5 - 20 = 0$, so `bonus = 0`.
3. **Constant propagation** again: `bonus` is now known to be 0, so `pay = hours * 4 + 0`.
4. **Algebraic simplification**: $x + 0 = x$, so `pay = hours * 4`.
5. **Constant propagation and folding** in the condition: `base > 10` becomes `4 > 10`, which is **false**.
6. **Dead code elimination**: the `then` part can never run, so the whole `if` statement is removed.

The optimised program is `base = 4`, `hours = input()`, `bonus = 0`, `pay = hours * 4`, `print(pay)`. In LMC code, the peephole rule then removes the `LDA PAY` that followed `STA PAY`.

**Effect.** Without optimisation the LMC program has 25 instructions and 8 data locations (33 lines) and executes 23 instructions per run; with optimisation it has 13 instructions and 6 data locations (19 lines) and executes 13 per run. For inputs 7, 0 and 12 both versions output 28, 0 and 48, as they must: optimisation may change the code but never the behaviour.
:::

::: stretch | Dead stores
The optimised program in the last worked example still stores values that nothing ever reads. Its LMC code is

```
        LDA C4
        STA BASE
        INP
        STA HOURS
        LDA C0
        STA BONUS
        LDA HOURS
        ADD HOURS
        ADD HOURS
        ADD HOURS
        STA PAY
        OUT
        HLT
```

(a) State a precise rule for when a `STA X` instruction in straight-line LMC code (no branches) can be removed without changing the program's output. (b) Apply your rule repeatedly, together with the peephole rule, and give the final program. (c) Explain why your rule would be unsafe if the code contained branches, and what extra information a compiler needs.
--- solution
(a) **Rule.** In straight-line code, `STA X` is a **dead store** and can be removed if no later instruction reads location `X` (with `LDA X`, `ADD X` or `SUB X`) before either the program halts or another `STA X` overwrites it. Removing it changes nothing, because the stored value is never used. If, after removal, an `LDA C` whose value is never used also becomes pointless (the accumulator is overwritten before being read), it can be removed too.

(b) Apply it:

- `STA BASE`: nothing reads BASE afterwards, so it is dead; then `LDA C4` loads a value that is never used (the next instruction, `INP`, overwrites the accumulator), so it goes too.
- `STA BONUS`: nothing reads BONUS, so it is dead; `LDA C0` then loads a value overwritten by `LDA HOURS`, so it goes.
- `STA PAY`: `OUT` uses the accumulator, not PAY, and nothing reads PAY before `HLT`, so it is dead.
- `STA HOURS` must stay, because `ADD HOURS` reads it.

That leaves `INP`, `STA HOURS`, `LDA HOURS`, `ADD HOURS` three times, `OUT`, `HLT`. Now `STA HOURS` and `LDA HOURS` are adjacent, so the peephole rule removes `LDA HOURS`:

```
        INP
        STA HOURS
        ADD HOURS
        ADD HOURS
        ADD HOURS
        OUT
        HLT
HOURS   DAT
```

Seven instructions and one data location; assembled, 901, 307, 107, 107, 107, 902, 000, 000. Run on 7, 0 and 12 it outputs 28, 0 and 48, the same as before, executing 7 instructions per run instead of the original 23.

(c) With branches, "later" is no longer a single sequence: a location might be read on one path but not another, or a loop might jump back and read a value stored at the end of the previous iteration. Removing a store that is read on *any* possible path would change the program. A compiler therefore builds a **control flow graph** (the possible orders in which basic blocks of straight-line code can run) and computes, for each point, which variables are **live**: possibly read on some path before being overwritten. A store is dead only if its variable is not live immediately after it. This **liveness analysis** is a standard part of university compiler courses, and it is the same analysis used for register allocation.
:::

# Common mistakes
- Putting the stages in the wrong order, or adding stages OCR does not list as separate (for OCR, semantic analysis is part of syntax analysis). The order is lexical analysis, syntax analysis, code generation, optimisation.
- Saying lexical analysis "checks the syntax". It only groups characters into tokens; checking the order of tokens against the grammar is syntax analysis.
- Saying a misspelt keyword is a lexical error. The lexer reads `whiel` as a valid identifier; the error is noticed by syntax analysis.
- Forgetting the symbol table, or saying it holds every token. It holds identifiers (and their details), not operators or punctuation.
- Saying syntax analysis "produces machine code". It produces an abstract syntax tree; code generation produces the code.
- Describing optimisation as "making the code shorter". The aim is faster execution or less memory; some optimisations make code longer.
- Forgetting the drawback of optimisation: it makes compilation take longer (and debugging harder).
- Saying the compiler can find logic errors. No stage can, because no stage knows what the program is meant to do.

# Exam technique
- For each stage, learn **input, process, output** as a three-part sentence. It maps directly onto the marking points.
- Use the key nouns: **tokens**, **lexemes**, **symbol table**, **grammar**, **abstract syntax tree**, **object code**, **redundant code**. Each is usually a marking point.
- In "which stage" questions, ask yourself: can this be seen from single characters (lexical), from the order of tokens (syntax), from the meaning of names and types (semantic checks, within syntax analysis for OCR), or only by running (runtime) or knowing the intention (logic)?
- When asked for an example of optimisation, give a specific one ("the expression `60 * 60` is replaced by `3600` at compile time") rather than "it makes the code faster".
- If a question gives a code fragment, quote parts of it in your answer: "the comment `// add delivery` would be removed".

# Board notes
- **OCR H446** 1.2.2(e) names four stages: lexical analysis, syntax analysis, code generation and optimisation. OCR-based notes place semantic checks inside syntax analysis.
- **AQA 7517** does not require the stages of compilation in this detail; it covers translators, bytecode and the differences between compilers and interpreters, and covers BNF and syntax diagrams in its theory of computation section.
- **Cambridge International 9618** includes the stages of compilation in its A level content (lexical analysis, syntax analysis, code generation and optimisation), with BNF and syntax diagrams and reverse Polish notation alongside.
- University courses (for example Cambridge Part IB Compiler Construction) add semantic analysis and intermediate code as separate stages and spend most of the time on parsing and on code generation for stack and register machines.

# Connections
- **Translators**: the compiler as a whole, and how it differs from interpreters and assemblers.
- **Linkers, loaders and libraries**: what happens to the object code next.
- **CPU and the LMC**: the target of the code generator in this lesson.
- **Data structures (1.4.2)**: the symbol table as a hash table; the AST as a tree; code generation as a post-order traversal (children before the node).
- **BNF and syntax diagrams (4.2)**: the formal way to write the grammar used by syntax analysis.
- **Reverse Polish notation**: a post-order traversal of an expression tree, and the natural code for a stack machine.
- **At university**: regular expressions and finite automata (the theory behind lexers) and context-free grammars (the theory behind parsers) in courses on formal languages.

# Summary
- **Lexical analysis**: source characters are grouped into tokens by the longest match rule; whitespace and comments are removed; identifiers go into the symbol table; illegal characters are lexical errors.
- **Symbol table**: records every identifier with its kind, type, scope and eventually its address; built by lexical analysis, extended by syntax analysis, used by code generation.
- **Syntax analysis**: tokens are checked against the grammar; syntax errors are reported; an abstract syntax tree is built, whose shape records precedence, brackets and associativity. Semantic checks (declared variables, compatible types) are done here in OCR's model.
- **Code generation**: the tree is walked and each node turned into a fixed pattern of instructions; storage is allocated for variables and temporaries. From here on, the compiler depends on the target processor.
- **Optimisation**: constant folding and propagation, algebraic simplification, strength reduction, dead code elimination, peephole optimisation and moving loop-invariant code make programs faster or smaller without changing their behaviour, at the cost of longer compilation and harder debugging.
- The earliest stage with enough information detects each error; no stage detects logic errors.

# Sources
- OCR, A Level Computer Science H446 specification, section 1.2.2 Applications generation, point (e), stages of compilation.
- Physics and Maths Tutor, OCR A level Computer Science notes, 1.2.2 Applications Generation (advanced notes), section on the stages of compilation.
- withcode.uk, OCR A level Computer Science keyword definitions for 1.2.2(e).
- Robert Nystrom, *Crafting Interpreters* (free online): Chapter 2 "A Map of the Territory" (the pipeline, front and back ends), Chapter 4 "Scanning" (tokens, lexemes, longest match), Chapter 5 "Representing Code" (syntax trees), Chapter 6 "Parsing Expressions" (recursive descent, precedence and associativity).
- Isaac Computer Science (now Ada Computer Science), topic pages on compilers and the stages of compilation.
- Craig 'n' Dave, OCR A level H446 video SLR5 on stages of compilation, and free cheat sheets.
- Python documentation: the `tokenize`, `ast` and `dis` modules; the outputs quoted are from Python 3.13.

# Retrieval
Q: Name the four stages of compilation in the OCR specification, in order.
A: Lexical analysis, syntax analysis, code generation, optimisation.

Q: What is removed during lexical analysis?
A: Whitespace and comments.

Q: What is the difference between a token and a lexeme?
A: A token is a classified unit of the program (its type, such as identifier or operator); the lexeme is the actual characters that formed it, such as `total` or `25`.

Q: What does the longest match rule say, and give an example?
A: Take the longest sequence of characters that forms a valid token: `==` is one comparison token, and `ifx` is one identifier, not `if` then `x`.

Q: What does the symbol table store, and when is it used?
A: Each identifier with its details (kind, data type, scope, address); built in lexical analysis, extended in syntax analysis and used in code generation.

Q: What are the two jobs of syntax analysis?
A: Check the tokens against the grammar and report syntax errors; build an abstract syntax tree (and add details to the symbol table).

Q: How does an abstract syntax tree show that `*` is done before `+` in `a + b * c`?
A: The `*` node is a child of the `+` node, and children are evaluated before their parent.

Q: Name two semantic checks and the stage OCR puts them in.
A: Variables declared before use; types compatible (also: no duplicate declarations, correct arguments). OCR includes them in syntax analysis.

Q: What is the input and output of code generation?
A: Input: the abstract syntax tree (and symbol table); output: object code (machine code or intermediate code), with storage allocated for variables.

Q: Name four optimisation techniques.
A: Constant folding, constant propagation, dead code elimination, strength reduction (also peephole optimisation, algebraic simplification, moving loop-invariant code).

Q: Give two drawbacks of optimisation.
A: Compilation takes longer; debugging is harder because code no longer matches the source (and optimiser bugs can change behaviour).

Q: Which stage detects a misspelt keyword such as `whiel`?
A: Syntax analysis: the lexer reads it as a valid identifier, and the grammar then fails.

# Questions
::: q mcq d1 id=soc-01 sec=1
Which shows the stages of compilation in the order given in the OCR specification?
- [ ] Syntax analysis, lexical analysis, optimisation, code generation
- [x] Lexical analysis, syntax analysis, code generation, optimisation
- [ ] Lexical analysis, code generation, syntax analysis, optimisation
- [ ] Code generation, lexical analysis, syntax analysis, optimisation
--- explanation
Characters become tokens (lexical), tokens are checked and built into a tree (syntax), the tree becomes code (code generation), and the code is improved (optimisation). Syntax analysis needs tokens, so it cannot come first; code generation needs the tree, so it cannot come before syntax analysis.
:::

::: q mcq d2 id=soc-02 sec=1 kind=detail
Which stages make up the "back end" of a compiler, the part that depends on the target processor?
- [ ] Lexical analysis and syntax analysis
- [ ] Lexical analysis and optimisation
- [x] Code generation and optimisation
- [ ] Syntax analysis and code generation
--- explanation
Lexical and syntax analysis depend on the source language (the front end). Code generation and optimisation depend on the target instruction set (the back end), which is why one front end can be paired with several back ends.
:::

::: q mcq d1 id=soc-03 sec=2
Which of these happens during lexical analysis?
- [ ] An abstract syntax tree is built.
- [x] Comments and whitespace are removed and the source code is split into tokens.
- [ ] Memory addresses are allocated to variables.
- [ ] Redundant instructions are removed.
--- explanation
Lexical analysis groups characters into tokens and discards whitespace and comments. The tree is built in syntax analysis, addresses are allocated in code generation, and redundant code is removed in optimisation.
:::

::: q numeric d1 id=soc-04 sec=2 answer=9 tol=0
How many tokens does lexical analysis produce for the line `cost = (a + 12) * rate`?
--- explanation
cost, =, (, a, +, 12, ), *, rate: nine tokens. `12` is a single number token by the longest match rule, and the spaces produce no tokens.
:::

::: q mcq d2 id=soc-05 sec=2 kind=detail
Using the longest match rule, how is `count==10` tokenised?
- [ ] count, =, =, 10
- [x] count, ==, 10
- [ ] count, ==, 1, 0
- [ ] c, o, u, n, t, ==, 10
--- explanation
At each point the lexer takes the longest valid token: `count` is one identifier, `==` is one comparison operator (not two assignments), and `10` is one number.
:::

::: q mcq d2 id=soc-06 sec=2 kind=detail
Which of these is a lexical error?
- [ ] `x = 3 + * 4`
- [ ] `whiel x < 10`
- [x] `x = 5 £ 2`, in a language that has no `£` character
- [ ] `x = y + 1`, where `y` has never been declared
--- explanation
Only the `£` cannot start any token, so only it is caught by lexical analysis. `3 + * 4` and `whiel` are made of valid tokens (syntax errors); the undeclared `y` is a semantic error, found in syntax analysis.
:::

::: q mcq d1 id=soc-07 sec=3
What does the symbol table record?
- [ ] Every token in the program, in order
- [ ] The machine code instructions produced
- [x] Each identifier used in the program, with details such as its type, scope and address
- [ ] The list of syntax errors found
--- explanation
The symbol table holds identifiers and information about them. The token stream is a separate output of lexical analysis; operators and punctuation do not go in the symbol table.
:::

::: q mcq d2 id=soc-08 sec=3 kind=detail
Which stage usually records the memory address (or offset) at which a variable will be stored?
- [ ] Lexical analysis
- [ ] Syntax analysis
- [x] Code generation
- [ ] None: addresses are never stored in the symbol table
--- explanation
Lexical analysis adds the name, syntax analysis adds the type and scope, and code generation decides where each variable lives and records it.
:::

::: q mcq d2 id=soc-09 sec=4
What is the output of syntax analysis?
- [ ] A list of tokens
- [x] An abstract syntax tree (with the symbol table updated), or a list of syntax errors
- [ ] Machine code
- [ ] Optimised machine code
--- explanation
Syntax analysis checks the token stream against the grammar and represents the structure of the program as an abstract syntax tree. Tokens come from lexical analysis; machine code from code generation.
:::

::: q mcq d2 id=soc-10 sec=4 kind=detail
In the abstract syntax tree for `a + b * c`, which node is at the root?
- [x] `+`, with `a` and a `*` node as its children
- [ ] `*`, with a `+` node and `c` as its children
- [ ] `a`
- [ ] `=`
--- explanation
Multiplication binds more tightly, so `b * c` is a subtree, one operand of `+`. The root is the operation done last. A `*` root would represent `(a + b) * c`. There is no `=` because this is an expression, not an assignment.
:::

::: q numeric d2 id=soc-11 sec=4 kind=detail answer=10 tol=0
A parser builds the abstract syntax tree for `20 - 6 - 4` correctly, with subtraction left-associative. What value does the tree evaluate to?
--- explanation
Left-associative means $(20 - 6) - 4 = 10$. Building it the other way, $20 - (6 - 4) = 18$, would be wrong.
:::

::: q mcq d2 id=soc-12 sec=4
How does an abstract syntax tree differ from a parse tree?
- [ ] An AST includes every bracket and grammar rule used; a parse tree does not.
- [x] An AST keeps only the operators and operands that matter for meaning; brackets and intermediate rules are left out because the tree's shape records the grouping.
- [ ] An AST is produced by lexical analysis; a parse tree by code generation.
- [ ] There is no difference.
--- explanation
The parse tree records every step of matching the grammar. The AST is the simplified version used by later stages: brackets disappear, but their effect remains in which nodes are children of which.
:::

::: q mcq d2 id=soc-13 sec=5
Which error is detected by semantic checks rather than by the grammar?
- [ ] `y = (a + b`
- [ ] `x = 3 + * 4`
- [x] Assigning the string "seven" to a variable declared as an integer
- [ ] `if x > 1 then` with no `endif`
--- explanation
A type mismatch is grammatically valid (a name, `=`, a value), so only a check of meaning catches it. The other three break the grammar.
:::

::: q mcq d1 id=soc-14 sec=5 kind=detail
In the OCR model of compilation, during which named stage are semantic checks such as "variable used but never declared" carried out?
- [ ] Lexical analysis
- [x] Syntax analysis
- [ ] Code generation
- [ ] Optimisation
--- explanation
OCR's four stages do not include a separate semantic stage; checks of meaning are treated as part of syntax analysis, using the tree and the symbol table.
:::

::: q numeric d2 id=soc-15 sec=6 answer=6 tol=0
Using the LMC code generator of this lesson, how many instructions (not counting HLT or DAT lines) are generated for the statement `x = a - (b + c)`?
--- explanation
LDA B, ADD C, STA T1, LDA A, SUB T1, STA X: six. The right subtree is evaluated first and stored in the temporary T1.
:::

::: q mcq d2 id=soc-16 sec=6
Why does the LMC code generator use a temporary location for `a - (b + c)`?
- [ ] The LMC cannot subtract.
- [x] The accumulator holds only one value, so b + c must be stored somewhere while a is loaded.
- [ ] Temporary locations make the program run faster.
- [ ] The symbol table is full.
--- explanation
With a single register, one intermediate result must wait in memory while the other is computed. Processors with more registers keep it in a register instead.
:::

::: q numeric d1 id=soc-17 sec=7 answer=86400 tol=0
A compiler applies constant folding to `seconds = 60 * 60 * 24`. What constant is stored in the object code?
--- explanation
$60 \times 60 \times 24 = 86400$, computed once at compile time rather than every time the statement runs.
:::

::: q mcq d2 id=soc-18 sec=7 kind=detail
A compiler replaces `n * 8` with a left shift of `n` by three places. What is this optimisation called?
- [ ] Constant folding
- [ ] Dead code elimination
- [x] Strength reduction
- [ ] Constant propagation
--- explanation
Strength reduction replaces an expensive operation (multiplication) with a cheaper equivalent (a shift). Folding needs all operands constant; dead code elimination removes code; propagation substitutes known values.
:::

::: q mcq d2 id=soc-19 sec=7 kind=detail
`debug = 0` is set at the start of a program and never changed. Later, `if debug > 0 then print("checkpoint") endif` appears. What can an optimising compiler do?
- [ ] Nothing, because the condition is only known at run time.
- [x] Use constant propagation to make the condition `0 > 0`, which is false, then remove the whole `if` statement by dead code elimination.
- [ ] Move the print statement before the `if`.
- [ ] Replace `print` with a faster instruction.
--- explanation
Because `debug` is a known constant, the condition is known at compile time to be false, so the `then` part can never run and is removed.
:::

::: q numeric d3 id=soc-20 sec=7 answer=76 tol=0
A loop runs 20 times. Each iteration executes 6 instructions of essential work and 4 instructions computing a loop-invariant value. How many instructions in total are saved by moving the invariant computation before the loop?
--- explanation
Before: $20 \times (6 + 4) = 200$. After: $4 + 20 \times 6 = 124$. Saving: $200 - 124 = 76$, which is $(n - 1)m = 19 \times 4$.
:::

::: q mcq d3 id=soc-21 sec=7
Which is a genuine disadvantage of turning on aggressive optimisation?
- [ ] The program always produces different output.
- [ ] The object code always becomes larger and slower.
- [x] Compilation takes longer, and the optimised code is harder to debug because it no longer matches the source line by line.
- [ ] Syntax errors are no longer reported.
--- explanation
Correct optimisation never changes output (only a buggy one might). Most optimisations make code faster; some trade size for speed. Error reporting happens before optimisation and is unaffected.
:::

::: q mcq d2 id=soc-22 sec=8
At which stage is the error in `y = (a + b` detected?
- [ ] Lexical analysis
- [x] Syntax analysis
- [ ] Code generation
- [ ] It is a runtime error.
--- explanation
Every token is valid, but the grammar requires a closing bracket to match the opening one. This is a syntax error.
:::

::: q mcq d2 id=soc-23 sec=8 kind=detail
A programmer types `whiel x < 10` instead of `while x < 10`. Which stage detects the error, and why?
- [ ] Lexical analysis, because `whiel` is not a keyword.
- [x] Syntax analysis, because `whiel` is a valid identifier, but an identifier followed by `x` does not match any statement in the grammar.
- [ ] Code generation, because there is no instruction for `whiel`.
- [ ] No stage: it is a logic error.
--- explanation
The lexer happily makes `whiel` an identifier token (it follows the rules for names). The problem is the order of tokens, which only syntax analysis checks.
:::

::: q mcq d1 id=soc-24 sec=9
Which answer to "Describe what happens during code generation" would earn full marks (2)?
- [ ] The code is generated.
- [ ] The tokens are checked against the grammar.
- [x] The abstract syntax tree is converted into object code (machine code), and memory locations are allocated to variables.
- [ ] The code is made to run faster.
--- explanation
The answer must give the input (the AST), the output (object/machine code) and a precise action. "The code is generated" repeats the question; the other two describe syntax analysis and optimisation.
:::

::: q written d2 id=soc-25 sec=2 marks=4
Describe what happens during lexical analysis.
--- markscheme
- Whitespace is removed (B1)
- Comments are removed (B1)
- The source code is split into tokens / lexemes identified as keywords, identifiers, operators, literals (B1)
- Identifiers are added to the symbol table (B1)
- Lexical errors such as invalid characters are reported / the token stream is passed to syntax analysis (B1, max 4)
--- model
Lexical analysis reads the source code character by character. It removes whitespace and comments, which are not needed by the processor. It groups the remaining characters into tokens, classifying each as a keyword, identifier, operator or literal. Each identifier is entered into the symbol table. Any character that cannot form part of a valid token is reported as an error, and the stream of tokens is passed on to syntax analysis.
:::

::: q written d3 id=soc-26 sec=4 marks=4
Describe what happens during syntax analysis, including what is produced.
--- markscheme
- The tokens are checked against the rules / grammar of the language (B1)
- Any syntax errors are reported (with line numbers) (B1)
- An abstract syntax tree is produced (B1)
- Further details (such as data type, scope) are added to the symbol table (B1)
- Semantic checks such as undeclared variables or type mismatches are carried out (B1, max 4)
--- model
Syntax analysis takes the tokens from lexical analysis and checks that they follow the rules of the language's grammar, for example that every opening bracket has a closing bracket and every operator has operands. Any statement that breaks the rules is reported as a syntax error with its line number. The structure of the program is represented as an abstract syntax tree, which is passed to code generation. More information about each identifier, such as its type and scope, is added to the symbol table, and semantic checks are carried out, such as checking that variables are declared before use.
:::

::: q written d3 id=soc-27 sec=7 marks=6
Explain the purpose of the optimisation stage of compilation. Describe two optimisation techniques, with an example of each, and one drawback of optimisation.
--- markscheme
- Purpose: make the object code more efficient / run faster or use less memory (B1)
- ...without changing what the program does / its output (B1)
- First technique named and described correctly, for example constant folding: constant expressions evaluated at compile time (B1), with a specific example such as 60 * 60 replaced by 3600 (B1)
- Second technique named and described correctly, for example dead code elimination: code that can never run, or whose result is never used, is removed (B1), with a specific example such as an if statement whose condition is always false (B1)
- Drawback: compilation takes longer / debugging is harder because code no longer matches the source / optimiser may introduce errors (B1, max 6)
--- model
The purpose of optimisation is to make the object code run faster or use less memory, without changing what the program does. One technique is constant folding: an expression whose operands are all constants is evaluated by the compiler, so `seconds = 60 * 60 * 24` is compiled as `seconds = 86400` and the multiplications never happen at run time. A second is dead code elimination: code that can never be executed is removed, for example an `if debug > 0` block when `debug` is the constant 0. A drawback is that optimisation makes compilation take longer, and the optimised code no longer corresponds line by line with the source, which makes debugging harder.
--- explanation
Examples must be specific. "It removes unnecessary code" without saying what makes it unnecessary earns the description mark at most.
:::
